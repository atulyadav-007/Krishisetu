import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'subtle' | 'highlight' | 'warning';
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  noPadding = false,
  className = '',
  ...props
}) => {
  const variantStyles = {
    default: 'bg-white border-[#E5E7E2] shadow-xs',
    subtle: 'bg-[#FAFAF7] border-[#E5E7E2]',
    highlight: 'bg-white border-[#1F6B45] ring-1 ring-[#1F6B45]/20 shadow-xs',
    warning: 'bg-[#FCF9F2] border-[#C78A24]/40 shadow-xs',
  };

  return (
    <div
      className={`rounded-xl border transition-colors ${variantStyles[variant]} ${
        noPadding ? '' : 'p-5 sm:p-6'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, action, className = '' }) => (
  <div className={`flex items-start justify-between gap-4 mb-4 ${className}`}>
    <div>
      <h3 className="text-base font-bold text-[#17231D] tracking-tight">{title}</h3>
      {subtitle && <p className="text-xs text-[#6B746D] mt-0.5">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export default Card;
