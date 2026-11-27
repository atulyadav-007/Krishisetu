import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'soft';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#1F6B45]/40 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
  };

  // Strictly solid colors — NO gradients
  const variantStyles = {
    primary:
      'bg-[#1F6B45] hover:bg-[#164A32] text-white border border-[#1F6B45] shadow-xs active:bg-[#123826]',
    secondary:
      'bg-[#FFFFFF] hover:bg-[#F7F5EF] text-[#17231D] border border-[#E5E7E2] shadow-xs active:bg-[#EAE8E0]',
    outline:
      'bg-transparent hover:bg-[#E8F2EC] text-[#1F6B45] border border-[#1F6B45] active:bg-[#D5E8DD]',
    danger:
      'bg-[#B94A48] hover:bg-[#9E3937] text-white border border-[#B94A48] shadow-xs active:bg-[#86302E]',
    ghost:
      'bg-transparent hover:bg-[#E8F2EC] text-[#1F6B45] border-transparent active:bg-[#D5E8DD]',
    soft:
      'bg-[#E8F2EC] hover:bg-[#D8EADB] text-[#164A32] border border-[#E8F2EC] active:bg-[#C8E0CD]',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-1" />
      ) : (
        icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {!isLoading && icon && iconPosition === 'right' && (
        <span className="shrink-0">{icon}</span>
      )}
    </button>
  );
};

export default Button;
