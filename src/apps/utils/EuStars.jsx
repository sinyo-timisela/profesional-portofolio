export function EUStars() {
  const size = 20;
  const count = 12;
  const YELLOW = "#FFCC00";
  const r = size * 0.35;
  const cx = size / 2,
    cy = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {[...Array(count)].map((_, i) => {
        const a = ((i * (360 / count) - 90) * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={cx + r * Math.cos(a)}
            cy={cy + r * Math.sin(a)}
            r={size * 0.065}
            fill={YELLOW}
          />
        );
      })}
    </svg>
  );
}
