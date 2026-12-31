/**
 * Shared personal brand identity component for "RONIT."
 * Renders identically in the header and footer using the shared .brand-logo CSS classes.
 */
export default function BrandLogo({ onClick, animateOnMount = true, className = '' }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className={`${
        animateOnMount ? 'brand-logo' : 'brand-logo-static'
      } group relative inline-flex shrink-0 items-baseline py-1 transition-transform duration-150 ease-out active:scale-[0.97] ${className}`}
      aria-label="RONIT. Home"
    >
      <span className="inline-flex items-center">
        {/* Custom architectural geometric "R" mark */}
        <svg
          width="17"
          height="19"
          viewBox="0 0 18 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mr-[1.5px] h-[16px] w-[14px] shrink-0 -translate-y-[0.5px] overflow-visible sm:mr-[2px] sm:h-[18.5px] sm:w-[16.5px]"
        >
          {/* Primary geometric vertical stem & upper bowl */}
          <path
            d="M1.5 19V1.5H9.6C13.3 1.5 15.8 3.65 15.8 6.95C15.8 9.65 14.05 11.6 11.15 12.15L9.15 12.45H5.2V19H1.5ZM5.2 9.15H9.25C11.1 9.15 12.15 8.28 12.15 6.95C12.15 5.62 11.1 4.8 9.25 4.8H5.2V9.15Z"
            fill="#FFFFFF"
            className="transition-colors duration-250 group-hover:fill-[#F3FBFF]"
          />
          {/* Precision top corner accent tick (subtle data-node motif) */}
          <rect
            x="1.5"
            y="1.5"
            width="3.7"
            height="2.1"
            fill="#36B9E9"
            opacity="0.9"
          />
          {/* Distinct cyan diagonal leg separated cleanly from the stem */}
          <path
            d="M9.65 12.35L13.15 12.35L17.25 19H13.05L9.65 12.35Z"
            fill="#36B9E9"
            className={animateOnMount ? 'brand-r-accent' : 'brand-r-accent-static'}
          />
        </svg>

        <span className="sr-only">R</span>

        {/* Crisp bold Space Grotesk wordmark */}
        <span className="brand-logo-text font-heading text-[1.22rem] font-bold leading-none tracking-[0.07em] sm:text-[1.42rem]">
          ONIT
        </span>

        {/* Precision cyan data-node final dot */}
        <span
          className="relative ml-[3px] inline-flex h-[6px] w-[6px] shrink-0 self-end -translate-y-[2.5px] items-center justify-center sm:ml-[3.5px] sm:h-[6.5px] sm:w-[6.5px] sm:-translate-y-[3px]"
          aria-hidden="true"
        >
          <span className="brand-dot-ring absolute inset-0 rounded-full border border-[#36B9E9]" />
          <span
            className={`${
              animateOnMount ? 'brand-dot' : 'brand-dot-static'
            } inline-block h-full w-full rounded-full bg-gradient-to-br from-[#7BE2FF] to-[#36B9E9]`}
          />
        </span>
      </span>

      {/* Subtle precision underline sweep on hover/focus */}
      <span
        aria-hidden="true"
        className="brand-logo-underline pointer-events-none absolute right-0 -bottom-[1px] left-0 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-[#36B9E9] via-[#7BE2FF]/80 to-transparent"
      />
    </a>
  );
}
