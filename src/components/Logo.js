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
        <defs>
          <linearGradient id="vp-moss-grad-inline" x1="0" y1="44" x2="0" y2="19" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3A4D2C" />
            <stop offset="42%" stopColor="#556B2F" />
            <stop offset="76%" stopColor="#7A944A" />
            <stop offset="100%" stopColor="#A8BE78" />
          </linearGradient>
        </defs>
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
        <rect x="36" y="34" width="4.5" height="10" rx="2" fill="url(#vp-moss-grad-inline)" />
        <rect x="43" y="27" width="4.5" height="17" rx="2" fill="url(#vp-moss-grad-inline)" />
        <rect x="50" y="19" width="4.5" height="25" rx="2" fill="url(#vp-moss-grad-inline)" />
      </svg>
      {!compact && <span className="vp-brand-text">Vinicios Pereira</span>}
    </span>
  );
}
