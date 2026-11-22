export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
} as const;

export function Card({
  className = '',
  title,
  subtitle,
  action,
  padding = 'md',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-brand-border bg-white shadow-sm ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {(title || action) && (
        <div className="mb-4 flex items-start justify-between">
          <div>
            {title && (
              <h3 className="text-base font-semibold text-brand-text">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-0.5 text-sm text-brand-text-secondary">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="ml-4 flex-shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
