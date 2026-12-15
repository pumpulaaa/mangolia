import type { SVGProps } from "react";

/** Traditional 7-ray Georgian Borjgali sun symbol */
export function BorjgaliIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  const rays = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="6.5" fill="currentColor" />
      {rays.map((i) => (
        <path
          key={i}
          d="M50 44 C52 29, 63 18, 78 21 C68 25, 61 33, 56 46"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={`rotate(${(i * 360) / 7} 50 50)`}
        />
      ))}
    </svg>
  );
}

/** Decorative Georgian vine-knot divider hairline */
export function GeorgianDivider({ className }: { className?: string }) {
  return (
    <div className={className ?? "flex items-center justify-center gap-4 text-primary/70"}>
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-primary/50 sm:w-24" />
      <BorjgaliIcon className="h-5 w-5 text-primary/80" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-primary/50 sm:w-24" />
    </div>
  );
}