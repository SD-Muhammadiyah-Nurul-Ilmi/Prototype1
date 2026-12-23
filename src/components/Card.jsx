export default function Card({
  children,
  variant = 'white',
  className = '',
  hover = false,
  ...props
}) {
  const variantStyles = {
    white: 'bg-white text-[#1F2A24] soft-shadow border border-[#14683B]/6',
    primary: 'bg-[#14683B] text-white soft-shadow',
    soft: 'bg-[#D9EFC2] text-[#1F2A24]',
    outline: 'bg-white/70 text-[#1F2A24] border border-[#14683B]/15',
  };

  const hoverStyles = hover
    ? 'transition-transform duration-200 hover:-translate-y-1'
    : '';

  return (
    <div
      className={`rounded-[20px] p-6 sm:p-7 ${variantStyles[variant] || variantStyles.white} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
