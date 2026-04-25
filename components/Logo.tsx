import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 group text-cream ${className}`}>
      {/* Stylized 'St. Joris' shield reference */}
      <svg viewBox="0 0 36 40" width="30" height="34" className="text-clay-glow">
        <path
          d="M18 2 C 6 4, 4 8, 4 14 V 22 C 4 32, 18 38, 18 38 C 18 38, 32 32, 32 22 V 14 C 32 8, 30 4, 18 2 Z"
          fill="currentColor"
        />
        <path
          d="M11 18 L18 11 L25 18 M14 18 V 26 H 22 V 18"
          stroke="#1a160f"
          strokeWidth="1.6"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="display-bold text-[1.05rem] tracking-tight leading-none">
        Sint Jorisplein
        <span className="block caps-sm font-normal opacity-60 mt-1 tracking-[0.22em] text-[0.55rem]">
          Amersfoort · sinds 1985
        </span>
      </span>
    </Link>
  );
}
