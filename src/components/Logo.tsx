export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={(size * 38) / 36} height={size} viewBox="0 0 38 36" aria-hidden="true">
      <rect x="1" y="13" width="3.6" height="10" rx="1.8" fill="#4D8DFF" />
      <rect x="6" y="9" width="3.6" height="18" rx="1.8" fill="#4D8DFF" />
      <rect x="11" y="5" width="3.6" height="26" rx="1.8" fill="#4D8DFF" />
      <rect x="17" y="1" width="3.6" height="34" rx="1.8" fill="#FF7A45" />
      <rect x="22" y="7" width="3.6" height="22" rx="1.8" fill="#4D8DFF" />
      <rect x="28" y="11" width="3.6" height="14" rx="1.8" fill="#4D8DFF" />
      <rect x="33" y="14" width="3.6" height="8" rx="1.8" fill="#4D8DFF" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[23px] font-bold text-ink">SicherNetz</span>
    </span>
  );
}

/** Animierte Schallwelle, wie im Logo. */
export function Wave({ bars = 11, height = 44 }: { bars?: number; height?: number }) {
  const delays = [0, 0.15, 0.3, 0.45, 0.1, 0.6, 0.25, 0.4, 0.05, 0.55, 0.2];
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-[5px]" style={{ height: height + 20 }}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="wave-bar"
          style={{
            height,
            animationDelay: `${delays[i % delays.length]}s`,
            background: i === Math.floor(bars / 2) ? "#FF7A45" : i % 3 === 2 ? "#8DB4FF" : "#4D8DFF",
          }}
        />
      ))}
    </div>
  );
}
