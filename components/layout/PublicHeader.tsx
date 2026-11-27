'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/brand/Logo';
import Button from '@/components/ui/Button';
import { ArrowRight, Menu, X } from 'lucide-react';

interface PublicHeaderProps {
  activeRoute?: string;
}

const navLinks = [
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Price vs Profit', href: '/price-vs-profit' },
  { label: 'Market Intelligence', href: '/market-intelligence' },
  { label: 'Stakeholders', href: '/stakeholders' },
  { label: 'Govt. Analytics', href: '/govt-analytics' },
];

export const PublicHeader: React.FC<PublicHeaderProps> = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#E5E7E2] px-4 sm:px-8 py-3.5 flex items-center justify-between">
      {/* Brand Logo (English only) */}
      <Logo size="md" href="/" />

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#4A534D]">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors py-1 relative ${
                isActive
                  ? 'text-[#1F6B45] font-bold'
                  : 'hover:text-[#1F6B45]'
              }`}
            >
              {link.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1F6B45] rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Right CTAs */}
      <div className="hidden sm:flex items-center gap-3">
        <Link href="/login">
          <Button variant="secondary" size="sm">
            Sign In
          </Button>
        </Link>
        <Link href="/farmer/dashboard">
          <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
            Explore Demo
          </Button>
        </Link>
      </div>

      {/* Mobile Hamburger Toggle */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden p-2 rounded-lg text-[#17231D] hover:bg-[#F7F5EF] border border-[#E5E7E2]"
        aria-label="Toggle navigation menu"
      >
        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Slide-out Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[57px] z-50 lg:hidden bg-black/40 flex flex-col justify-start">
          <div className="bg-white border-b border-[#E5E7E2] p-5 space-y-4 shadow-xl">
            <nav className="flex flex-col space-y-3 text-sm font-semibold">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`py-2 px-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#E8F2EC] text-[#164A32] font-bold'
                        : 'text-[#4A534D] hover:bg-[#F7F5EF]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#E5E7E2] flex flex-col gap-2">
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="secondary" size="md" className="w-full">
                  Sign In
                </Button>
              </Link>
              <Link href="/farmer/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="primary" size="md" className="w-full" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                  Explore Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicHeader;
