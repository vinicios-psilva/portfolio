export default function Logo({ compact = false }) {
  return (
    <span className="vp-brand">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="vp-logo-mark"
      >
        <rect width="64" height="64" rx="16" fill="#18181B" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="14.5"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
        />
        <path
          d="M14 21L24.5 44L32.5 27"
          stroke="#F4F4F5"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="36" y="34" width="4.5" height="10" rx="2" fill="#60A5FA" />
        <rect x="43" y="27" width="4.5" height="17" rx="2" fill="#93C5FD" />
        <rect x="50" y="19" width="4.5" height="25" rx="2" fill="#E5A44C" />
      </svg>
      {!compact && <span className="vp-brand-text">Vinicios Pereira</span>}
    </span>
  );
}
