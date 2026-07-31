#!/usr/bin/env python3
"""Extract a video as numbered 30 FPS images for scroll-driven animation.

Uses FFmpeg when available, with OpenCV as a fallback.
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path


def extract_with_opencv(video: Path, pattern: Path, fps: int, image_format: str, quality: int) -> int:
    """Fallback when FFmpeg is unavailable (requires opencv-python)."""
    try:
        import cv2
    except ImportError:
        print("Neither FFmpeg nor OpenCV is available. Install FFmpeg or run: pip install opencv-python")
        return 1

    capture = cv2.VideoCapture(str(video))
    source_fps = capture.get(cv2.CAP_PROP_FPS)
    if not capture.isOpened() or source_fps <= 0:
        print(f"Could not read video: {video}")
        return 1

    # The source videos used for web animation are usually constant-frame-rate.
    # This maps source timestamps to a 30 FPS output sequence, dropping or
    # duplicating frames as needed.
    next_output_time = 0.0
    source_index = 0
    written = 0
    last_frame = None
    write_params = []
    if image_format == "webp":
        write_params = [cv2.IMWRITE_WEBP_QUALITY, quality]
    elif image_format == "jpg":
        write_params = [cv2.IMWRITE_JPEG_QUALITY, quality]

    while True:
        success, frame = capture.read()
        if not success:
            break
        frame_time = source_index / source_fps
        source_index += 1
        if last_frame is not None:
            while next_output_time < frame_time:
                written += 1
                target = str(pattern).replace("%05d", f"{written:05d}")
                cv2.imwrite(target, last_frame, write_params)
                next_output_time += 1 / fps
        last_frame = frame

    if last_frame is not None:
        written += 1
        target = str(pattern).replace("%05d", f"{written:05d}")
        cv2.imwrite(target, last_frame, write_params)
    capture.release()
    return written


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Convert a video into numbered image frames at a fixed frame rate."
    )
    parser.add_argument("video", type=Path, help="Path to the input video")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        help="Destination directory (default: <video-name>_frames beside the video)",
    )
    parser.add_argument("--fps", type=int, default=30, help="Frames per second (default: 30)")
    parser.add_argument(
        "--format",
        choices=("webp", "jpg", "png"),
        default="webp",
        help="Image format (default: webp)",
    )
    parser.add_argument(
        "--quality",
        type=int,
        default=85,
        help="Output quality for WebP/JPEG, 1-100 (default: 85)",
    )
    parser.add_argument(
        "--overwrite",
        action="store_true",
        help="Replace frames already present in the output directory",
    )
    args = parser.parse_args()

    if not args.video.is_file():
        parser.error(f"Video not found: {args.video}")
    if args.fps <= 0 or not 1 <= args.quality <= 100:
        parser.error("--fps must be positive and --quality must be between 1 and 100")
    output_dir = args.output or args.video.with_name(f"{args.video.stem}_frames")
    output_dir.mkdir(parents=True, exist_ok=True)
    frame_pattern = output_dir / f"frame_%05d.{args.format}"

    existing_frames = list(output_dir.glob(f"frame_*.{args.format}"))
    if existing_frames and not args.overwrite:
        parser.error(
            f"{output_dir} already contains frames. Choose another --output directory or use --overwrite."
        )

    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        print("FFmpeg was not found; using OpenCV fallback.")
        count = extract_with_opencv(args.video, frame_pattern, args.fps, args.format, args.quality)
        if not count:
            return 1
        print(f"Done: {count} frames written. First frame: frame_00001.{args.format}")
        return 0

    command = [
        ffmpeg,
        "-hide_banner",
        "-y" if args.overwrite else "-n",
        "-i",
        str(args.video),
        "-vf",
        f"fps={args.fps}",
        "-start_number",
        "1",
    ]
    if args.format == "webp":
        command += ["-c:v", "libwebp", "-q:v", str(args.quality)]
    elif args.format == "jpg":
        command += ["-q:v", str(max(2, round(31 - (args.quality / 100) * 29)))]
    command.append(str(frame_pattern))

    print(f"Extracting {args.fps} FPS {args.format.upper()} frames to: {output_dir}")
    try:
        subprocess.run(command, check=True)
    except subprocess.CalledProcessError as error:
        return error.returncode

    count = len(list(output_dir.glob(f"frame_*.{args.format}")))
    print(f"Done: {count} frames written. First frame: {frame_pattern.name.replace('%05d', '00001')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
