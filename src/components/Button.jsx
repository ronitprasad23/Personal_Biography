import { motion } from 'motion/react';

const VARIANTS = {
  primary:
    'bg-[#36B9E9] text-[#0E1318] border border-[#36B9E9] hover:bg-[#52c6f0] hover:border-[#52c6f0] shadow-[0_8px_24px_-10px_rgba(54,185,233,0.45)]',
  secondary:
    'bg-[#202020] text-white border border-[#383838] hover:border-[#36B9E9]/70 hover:bg-[#262626]',
  ghost:
    'bg-transparent text-[#B8B8B8] border border-transparent hover:text-white hover:bg-white/5',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm sm:text-[15px]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  type = 'button',
  onClick,
  className = '',
  disabled = false,
  ...rest
}) {
  const baseClasses =
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#36B9E9] focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap';
  const combined = `${baseClasses} ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className={combined}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={combined}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
