export default function PaintTitle({ mot = "PORTFOLIO" }: { mot?: string }) {
  return (
    <div className="paint-title" role="img" aria-label={mot}>
      {mot.split("").map((lettre, i) => (
        <span className="paint-letter" key={i} style={{ "--d": `${i * 0.35}s` } as React.CSSProperties} aria-hidden="true">
          <span className="paint-outline">{lettre}</span>
          <span className="paint-fill">{lettre}</span>
          <svg className="paint-brush" viewBox="0 0 24 60">
            <path d="M9 0h6l2 34H7z" fill="#b98552" />
            <path d="M6 34h12v8H6z" fill="#b9b4ae" />
            <path d="M7 42h10c1 8-2 14-5 18-3-4-6-10-5-18z" fill="#6e1f36" />
          </svg>
        </span>
      ))}
    </div>
  );
}
