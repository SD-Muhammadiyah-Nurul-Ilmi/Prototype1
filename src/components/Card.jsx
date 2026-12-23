export default function Card({
  children,
  variant = 'white',
  className = '',
  hover = false,
  ...props
}) {
  const variantStyles = {
    white: 'bg-white text-[#1F2A24] border border-[#14683B]/15',
    primary: 'bg-[#14683B] text-white border border-[#14683B]',
    soft: 'bg-[#EAF4DE] text-[#1F2A24] border border-[#14683B]/15',
    outline: 'bg-white/75 text-[#1F2A24] border border-[#14683B]/20',
  };

  const hoverStyles = hover
    ? 'transition-colors duration-150 hover:border-[#14683B]/40'
    : '';

  return (
    <div
      className={`rounded-xl p-5 sm:p-6 ${variantStyles[variant] || variantStyles.white} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
