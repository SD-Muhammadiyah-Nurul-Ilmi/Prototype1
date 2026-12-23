import { Link } from 'react-router-dom';

const variantClasses = {
  primary:
    'bg-[#14683B] text-white hover:bg-[#0B3D24] focus-visible:ring-[#14683B]/40',
  outline:
    'border-[1.5px] border-[#14683B] text-[#14683B] bg-transparent hover:bg-[#14683B]/8 focus-visible:ring-[#14683B]/30',
  soft: 'bg-[#D9EFC2] text-[#0B3D24] hover:bg-[#c8e7a8] focus-visible:ring-[#2E9E5B]/30',
  accent:
    'bg-[#F2B81F] text-[#1F2A24] hover:bg-[#e0a812] focus-visible:ring-[#F2B81F]/40',
  white:
    'bg-white text-[#14683B] hover:bg-[#F4F9EC] focus-visible:ring-white/40',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-7 py-3 text-sm sm:text-[15px]',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
