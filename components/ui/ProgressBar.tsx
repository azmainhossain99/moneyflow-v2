"use client";
interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  height?: number;
}

export default function ProgressBar({ value, max, color = "#6c63ff", height = 5 }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  const over = value > max;
  const barColor = over ? "#ff4d6d" : color;

  return (
    <div className="w-full rounded-full overflow-hidden" style={{ height, background: "rgba(255,255,255,0.06)" }}>
      <div className="h-full rounded-full transition-all duration-500"
        style={{
          width: `${pct}%`,
          background: barColor,
          boxShadow: `0 0 8px ${barColor}60`,
        }} />
    </div>
  );
}
