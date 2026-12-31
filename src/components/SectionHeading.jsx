import ScrollReveal from '../animations/ScrollReveal';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <ScrollReveal className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-[#36B9E9] uppercase">
          <span className="h-[2px] w-6 rounded-full bg-[#36B9E9]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-[1.85rem] font-bold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[2.55rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-[62ch] text-sm leading-relaxed text-[#B8B8B8] sm:text-base sm:leading-7">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
