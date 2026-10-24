import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'mint' | 'peach' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className,
  disabled,
  ...props
}) => {
  const variantStyles = {
    primary: 'bg-purple-600 hover:bg-purple-700 text-white shadow-pastel-sm hover:shadow-pastel-md border border-purple-600',
    secondary: 'bg-sky-100 hover:bg-sky-200 text-sky-800 border border-sky-200',
    mint: 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-pastel-sm border border-emerald-500',
    peach: 'bg-amber-500 hover:bg-amber-600 text-white shadow-pastel-sm border border-amber-500',
    outline: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-sm',
    ghost: 'bg-transparent hover:bg-purple-50/60 text-purple-700 border border-transparent',
    danger: 'bg-rose-100 hover:bg-rose-200 text-rose-700 border border-rose-200'
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs font-semibold rounded-xl gap-1.5',
    md: 'px-4 py-2 text-sm font-semibold rounded-2xl gap-2',
    lg: 'px-6 py-3 text-base font-bold rounded-2xl gap-2.5'
  };

  return (
    <button
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};
