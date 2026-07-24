import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'hero-primary' | 'hero-secondary';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant, children, ...props }, ref) => {
    // Determine base class based on variant if provided, else rely on className
    let baseClass = '';
    if (variant === 'primary') baseClass = 'btn-primary';
    else if (variant === 'secondary') baseClass = 'btn-secondary';
    else if (variant === 'ghost') baseClass = 'btn-ghost';
    else if (variant === 'outline') baseClass = 'btn-outline';
    else if (variant === 'hero-primary') baseClass = 'btn-hero-primary';
    else if (variant === 'hero-secondary') baseClass = 'btn-hero-secondary';

    const finalClassName = `${baseClass} ${className}`.trim();

    return (
      <button ref={ref} className={finalClassName} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
