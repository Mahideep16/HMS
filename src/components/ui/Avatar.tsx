const sizeStyles = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
} as const;

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: keyof typeof sizeStyles;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function Avatar({
  name,
  size = 'md',
  className = '',
  ...props
}: AvatarProps) {
  return (
    <div
      className={`inline-flex flex-shrink-0 items-center justify-center rounded-full bg-brand-primary font-medium text-white ${sizeStyles[size]} ${className}`}
      aria-label={name}
      role="img"
      {...props}
    >
      {getInitials(name)}
    </div>
  );
}
