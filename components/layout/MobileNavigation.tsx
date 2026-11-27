'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useKrishiStore } from '@/services/mockDataStore';
import { LayoutDashboard, Sprout, Award, TrendingUp, MessageSquare } from 'lucide-react';

export const MobileNavigation: React.FC = () => {
  const pathname = usePathname();
  const { currentRole } = useKrishiStore();

  if (currentRole !== 'farmer') return null;

  const tabs = [
    { label: 'Overview', href: '/farmer/dashboard', icon: LayoutDashboard },
    { label: 'My Produce', href: '/farmer/produce', icon: Sprout },
    { label: 'Top Match', href: '/farmer/recommendations', icon: Award },
    { label: 'Mandi Rates', href: '/farmer/markets', icon: TrendingUp },
    { label: 'Negotiate', href: '/farmer/negotiate', icon: MessageSquare },
  ];

  return (
    <nav aria-label="Mobile Navigation" className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E5E7E2] px-2 py-1 flex items-center justify-around shadow-lg">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        const Icon = tab.icon;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded text-[11px] font-medium transition-colors ${
              isActive ? 'text-[#1F6B45] font-bold' : 'text-[#6B746D] hover:text-[#17231D]'
            }`}
          >
            <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-[#1F6B45]' : 'text-[#6B746D]'}`} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default MobileNavigation;
