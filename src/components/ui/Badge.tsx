import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'lavender' | 'blue' | 'mint' | 'peach' | 'pink' | 'yellow' | 'slate' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'lavender',
  size = 'md',
  className,
  icon
}) => {
  const variantStyles = {
    lavender: 'bg-purple-100/80 text-purple-700 border-purple-200/60',
    blue: 'bg-sky-100/80 text-sky-700 border-sky-200/60',
    mint: 'bg-emerald-100/80 text-emerald-800 border-emerald-200/60',
    peach: 'bg-amber-100/80 text-amber-800 border-amber-200/60',
    pink: 'bg-pink-100/80 text-pink-700 border-pink-200/60',
    yellow: 'bg-yellow-100/90 text-amber-900 border-yellow-200/70',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
    outline: 'bg-white/80 text-slate-700 border-slate-200 shadow-sm'
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs font-medium rounded-lg gap-1',
    md: 'px-2.5 py-1 text-xs font-semibold rounded-xl gap-1.5',
    lg: 'px-3.5 py-1.5 text-sm font-semibold rounded-xl gap-2'
  };

  return (
    <span className={clsx(
      'inline-flex items-center border transition-colors',
      variantStyles[variant],
      sizeStyles[size],
      className
    )}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
