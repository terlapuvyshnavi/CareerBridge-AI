import React from 'react';
import { clsx } from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'lavender' | 'blue' | 'mint' | 'peach' | 'pink' | 'yellow';
  hoverEffect?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  hoverEffect = true,
  className,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-white border-slate-100/80 shadow-pastel-sm',
    lavender: 'bg-gradient-to-br from-purple-50/80 to-indigo-50/50 border-purple-100 shadow-pastel-sm',
    blue: 'bg-gradient-to-br from-sky-50/80 to-blue-50/50 border-sky-100 shadow-pastel-sm',
    mint: 'bg-gradient-to-br from-emerald-50/80 to-teal-50/50 border-emerald-100 shadow-pastel-sm',
    peach: 'bg-gradient-to-br from-orange-50/80 to-amber-50/50 border-amber-100 shadow-pastel-sm',
    pink: 'bg-gradient-to-br from-pink-50/80 to-rose-50/50 border-pink-100 shadow-pastel-sm',
    yellow: 'bg-gradient-to-br from-yellow-50/80 to-amber-50/30 border-yellow-100 shadow-pastel-sm',
  };

  return (
    <div
      className={clsx(
        'rounded-2xl border p-6 transition-all duration-200',
        variantStyles[variant],
        hoverEffect && 'hover:-translate-y-0.5 hover:shadow-pastel-md',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
