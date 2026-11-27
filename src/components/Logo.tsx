interface LogoProps {
  className?: string;
  iconClassName?: string;
}

/**
 * LiteConvert logo — a rounded blue icon combining an image/frame symbol
 * with fast compression arrows, paired with bold "LiteConvert" typography.
 */
export function LogoIcon({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#2563eb" />
      {/* image frame */}
      <rect x="11" y="13" width="20" height="16" rx="3" fill="#ffffff" />
      <circle cx="17" cy="19" r="2.2" fill="#2563eb" />
      <path
        d="M13 27l5-5 3.5 3.2 4-3.7 5.5 5.5"
        stroke="#2563eb"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* fast compression arrows */}
      <path
        d="M34 17.5h3M34 17.5l2-2M34 17.5l2 2"
        stroke="#bfdbfe"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 24.5h4M34 24.5l2-2M34 24.5l2 2"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ className = '', iconClassName }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoIcon className={iconClassName ?? 'h-9 w-9'} />
      <div className="leading-tight">
        <span className="block text-base font-extrabold tracking-tight text-slate-900">
          Lite<span className="text-brand-600">Convert</span>
        </span>
        <span className="block text-[11px] font-medium text-slate-400">
          Image Converter &amp; Compressor
        </span>
      </div>
    </div>
  );
}
