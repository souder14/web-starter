# Video & scroll media pipeline

## Pipeline

1. **Concept** the camera move (orbit, dolly, reveal) — must read at small size  
2. **Generate video** (Higgsfield video tools / other) → save under `source-media/` (gitignored)  
3. **Extract frames** at ~24–30fps WebP:

```bash
python extract_video_frames.py source-media/hero.mp4 -o assets/hero-frames --fps 30 --format webp --overwrite
```

4. **Count frames** and set `DESKTOP_FRAME_COUNT`  
5. **Enable** `FRAME_SEQUENCE_ENABLED`  
6. **Budget** mobile sampling + deferred loading  

## Rules

- Keep source MP4 out of `assets/` deploy path when possible  
- Prefer WebP frames over JPEG for quality/size  
- Poster = first frame or dedicated still  
- Re-extract if crop/subject framing is wrong — don’t only CSS-fix bad framing
