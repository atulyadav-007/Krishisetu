import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtext?: boolean;
  href?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showSubtext = true,
  href = '/',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const content = (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Leaf + Bridge Symbol SVG */}
      <div
        className={`${iconSizes[size]} bg-[#1F6B45] rounded-lg flex items-center justify-center text-white shrink-0 p-1.5 shadow-sm`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Bridge Arch */}
          <path
            d="M4 25C4 18 10 14 16 14C22 14 28 18 28 25"
            stroke="#E8F2EC"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Pier supports */}
          <path d="M11 16.5V25" stroke="#E8F2EC" strokeWidth="2" strokeLinecap="round" />
          <path d="M21 16.5V25" stroke="#E8F2EC" strokeWidth="2" strokeLinecap="round" />
          {/* Agricultural Sprouting Leaf ascending over the bridge */}
          <path
            d="M16 6C16 6 22 8 22 13C22 16 19 18 16 18C13 18 10 16 10 13C10 8 16 6 16 6Z"
            fill="#F7F5EF"
          />
          <path
            d="M16 7V17"
            stroke="#1F6B45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-bold tracking-tight text-[#17231D] ${titleSizes[size]} leading-none font-sans`}
          >
            KRISHISETU
          </span>
          <span className="text-[10px] font-semibold bg-[#E8F2EC] text-[#164A32] px-1.5 py-0.5 rounded border border-[#1F6B45]/20 uppercase tracking-wide">
            Govt. of MH
          </span>
        </div>
        {showSubtext && (
          <span className="text-[11px] font-medium text-[#6B746D] tracking-normal mt-0.5">
            From Farm to Fair Markets
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex hover:opacity-95 transition-opacity">
        {content}
      </Link>
    );
  }

  return content;
};

export default Logo;
