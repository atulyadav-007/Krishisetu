import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'outline';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  icon,
  className = '',
}) => {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
  };

  // Strictly solid colors — NO gradients
  const variantStyles = {
    success: 'bg-[#E8F2EC] text-[#164A32] border border-[#1F6B45]/20',
    warning: 'bg-[#FDF6E2] text-[#976008] border border-[#C78A24]/30',
    danger: 'bg-[#FBEBEB] text-[#9A3837] border border-[#B94A48]/30',
    info: 'bg-[#EBF2F7] text-[#1B4B66] border border-[#2B7A9F]/25',
    neutral: 'bg-[#F7F5EF] text-[#4A534D] border border-[#E5E7E2]',
    outline: 'bg-transparent text-[#17231D] border border-[#E5E7E2]',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md shrink-0 leading-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
