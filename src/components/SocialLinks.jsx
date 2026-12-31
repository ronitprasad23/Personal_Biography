import { Linkedin, Github, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function SocialLinks({
  socials,
  includeEmail = true,
  size = 'md',
  className = '',
}) {
  const items = [
    {
      label: 'LinkedIn',
      href: socials.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      href: socials.github,
      icon: Github,
      external: true,
    },
    ...(includeEmail
      ? [
          {
            label: 'Email',
            href: socials.email,
            icon: Mail,
            external: false,
          },
        ]
      : []),
  ];

  const boxSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  const iconSize = size === 'sm' ? 16 : 18;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {items.map(({ label, href, icon: Icon, external }) => (
        <motion.a
          key={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          title={label}
          whileHover={{ y: -2, scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className={`flex ${boxSize} items-center justify-center rounded-xl border border-[#383838] bg-[#202020] text-[#B8B8B8] transition-colors duration-200 hover:border-[#36B9E9]/70 hover:text-[#36B9E9]`}
        >
          <Icon size={iconSize} strokeWidth={1.8} />
        </motion.a>
      ))}
    </div>
  );
}
