export function FiverrMark({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label="Fiverr"
      focusable="false"
    >
      <circle cx="20" cy="20" r="20" fill="#1dbf73" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="22"
        fontWeight="800"
        letterSpacing="-2"
        fill="#ffffff"
      >
        fi
      </text>
    </svg>
  );
}
