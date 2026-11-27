import Image from "next/image";

type LogoProps = {
  className?: string;
  markClassName?: string;
  showText?: boolean;
  textClassName?: string;
  accent?: "current" | "cyan";
};

export function Logo({
  className = "",
  markClassName = "",
  showText = true,
  textClassName = "",
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-[10px] text-inherit ${className}`}>
      <Image
        src="/assets/sitesbrand-icon-transparent.webp"
        alt=""
        width={44}
        height={54}
        preload
        className={`block h-auto w-9 shrink-0 object-contain ${markClassName}`}
      />
      {showText ? (
        <span
          className={`font-display text-[19px] font-bold leading-none tracking-[-0.01em] ${textClassName}`}
          aria-label="SearchForge Media"
        >
          SearchForge Media
        </span>
      ) : (
        <span className="sr-only">SearchForge Media</span>
      )}
    </span>
  );
}
