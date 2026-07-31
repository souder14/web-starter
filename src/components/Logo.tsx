import { Doodle } from "./Doodles";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`logo ${compact ? "logo--compact" : ""}`}>
      <Doodle kind="bolt" className="logo__bolt" color="#ffdf00" />
      <span className="logo__words">
        <span>ERICK</span>
        <span>BUILT IT.</span>
      </span>
    </span>
  );
}
