'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useKrishiStore } from '@/services/mockDataStore';
import { UserRole, Language } from '@/types';
import {
  Sprout,
  Briefcase,
  Users,
  Landmark,
  Truck,
  Warehouse,
  ChevronDown,
  Check,
  RotateCcw,
  Languages,
  Activity,
  ShieldCheck,
} from 'lucide-react';

interface PortalOption {
  role: UserRole;
  label: string;
  name: string;
  badge: string;
  route: string;
  icon: React.ElementType;
}

const portals: PortalOption[] = [
  {
    role: 'farmer',
    label: 'Farmer Portal',
    name: 'Ramesh Kumar (Nashik)',
    badge: 'Direct Mandi & Buyer Selling',
    route: '/farmer/dashboard',
    icon: Sprout,
  },
  {
    role: 'buyer',
    label: 'Buyer Terminal',
    name: 'Agro Foods Pvt. Ltd.',
    badge: 'Procurement & Direct Bids',
    route: '/buyer/dashboard',
    icon: Briefcase,
  },
  {
    role: 'fpo',
    label: 'FPO Collective Hub',
    name: 'Nashik Farmers Collective FPO',
    badge: 'Batch Aggregation & Payouts',
    route: '/fpo/dashboard',
    icon: Users,
  },
  {
    role: 'admin',
    label: 'MSAMB Govt Admin',
    name: 'Govt of Maharashtra',
    badge: 'Price Stabilization & Oversight',
    route: '/admin/dashboard',
    icon: Landmark,
  },
  {
    role: 'logistics',
    label: 'Logistics Network',
    name: 'Mahadev Transport Fleet',
    badge: 'Waybills & Transit Routes',
    route: '/logistics/dashboard',
    icon: Truck,
  },
  {
    role: 'storage',
    label: 'Cold Storage Hub',
    name: 'Nashik Cold Chain Hub',
    badge: 'Capacity Booking & e-NWRs',
    route: '/storage/dashboard',
    icon: Warehouse,
  },
];

export const DemoModeBar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { currentRole, setRole, currentLanguage, setLanguage, resetDemoFlow } = useKrishiStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Automatically sync role with URL route if user navigates to a specific portal
  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith('/admin') && currentRole !== 'admin') setRole('admin');
    else if (pathname.startsWith('/buyer') && currentRole !== 'buyer') setRole('buyer');
    else if (pathname.startsWith('/fpo') && currentRole !== 'fpo') setRole('fpo');
    else if (pathname.startsWith('/logistics') && currentRole !== 'logistics') setRole('logistics');
    else if (pathname.startsWith('/storage') && currentRole !== 'storage') setRole('storage');
    else if (pathname.startsWith('/farmer') && currentRole !== 'farmer') setRole('farmer');
  }, [pathname, currentRole, setRole]);

  // Click outside listener to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePortalSwitch = (option: PortalOption) => {
    setRole(option.role);
    setIsDropdownOpen(false);
    router.push(option.route);
  };

  const handleSessionReset = () => {
    resetDemoFlow();
    setIsDropdownOpen(false);
    router.push('/farmer/dashboard');
  };

  const activePortal = portals.find((p) => p.role === currentRole) || portals[0];
  const ActiveIcon = activePortal.icon;

  return (
    <aside
      aria-label="Official Government of Maharashtra Utility Bar"
      className="w-full bg-white text-[#17231D] border-t-2 border-t-[#1F6B45] border-b border-[#E5E7E2] text-xs h-10 sm:h-11 px-3 sm:px-6 relative z-50 select-none flex items-center justify-between flex-nowrap shadow-xs"
    >
      {/* Left: Official Maharashtra Government & Department (English) */}
      <div className="flex items-center gap-2.5 min-w-0 shrink">
        {/* Government Emblem Insignia */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-5 h-5 rounded-md bg-[#F7F5EF] border border-[#C78A24]/60 flex items-center justify-center text-[#C78A24] font-extrabold text-[9px] tracking-tight shadow-xs">
            MH
          </div>
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-[12px] font-extrabold tracking-tight text-[#17231D] uppercase">
              Government of Maharashtra
            </span>
          </div>
        </div>

        <span className="text-[#E5E7E2] hidden lg:inline">|</span>

        {/* Department Name */}
        <div className="hidden lg:flex items-center gap-1.5 text-[#5A665E] text-[11px] whitespace-nowrap font-medium">
          <span>Department of Agriculture & Marketing</span>
          <span className="text-[#C78A24]">•</span>
          <span className="text-[#17231D] font-semibold">MSAMB</span>
        </div>
      </div>

      {/* Center: Live Telemetry Indicator (Clean Typography, No Pill Badge) */}
      <div className="hidden xl:flex items-center gap-1.5 text-[11px] text-[#5A665E]">
        <span className="font-semibold text-[#164A32]">Central Mandi Network:</span>
        <span className="text-[#1F6B45] font-bold">14 Mandis Active</span>
      </div>

      {/* Right: Language Selector & Portal Switcher */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Modern Language Toggle */}
        <div className="flex items-center bg-[#F7F5EF] border border-[#E5E7E2] rounded-lg p-0.5">
          <Languages className="w-3 h-3 text-[#5A665E] ml-1.5 mr-1 hidden sm:inline" />
          {(['mr', 'en', 'hi'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                currentLanguage === lang
                  ? 'bg-[#1F6B45] text-white shadow-xs'
                  : 'text-[#5A665E] hover:text-[#17231D]'
              }`}
            >
              {lang === 'mr' ? 'मराठी' : lang === 'en' ? 'EN' : 'हिन्दी'}
            </button>
          ))}
        </div>

        {/* Official Portal Switcher Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-white hover:bg-[#F7F5EF] text-[#17231D] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] font-semibold border border-[#E5E7E2] hover:border-[#1F6B45]/40 transition-all cursor-pointer shadow-xs"
            aria-expanded={isDropdownOpen}
            aria-label="Select Stakeholder Portal"
          >
            <div className="w-4 h-4 rounded bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center shrink-0">
              <ActiveIcon className="w-2.5 h-2.5" />
            </div>
            <span className="hidden sm:inline text-[#6B746D] text-[10px] uppercase tracking-wider font-bold">
              Portal:
            </span>
            <span className="font-extrabold text-[#17231D] whitespace-nowrap">
              {activePortal.label}
            </span>
            <ChevronDown
              className={`w-3 h-3 text-[#5A665E] transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180 text-[#1F6B45]' : ''
              }`}
            />
          </button>

          {/* Portal Switcher Dropdown Popover */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-76 sm:w-84 bg-white border border-[#E5E7E2] rounded-xl shadow-2xl p-2.5 z-50 text-left animate-in fade-in-50 slide-in-from-top-1 duration-150">
              <div className="px-2 py-1.5 border-b border-[#E5E7E2] mb-2 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#C78A24] uppercase tracking-wider block">
                    Maharashtra Agricultural Portals
                  </span>
                  <span className="text-[11px] text-[#5A665E] font-medium">
                    Integrated Stakeholder Gateway
                  </span>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#1F6B45] animate-pulse" />
              </div>

              {/* List of Portals */}
              <div className="space-y-1 max-h-[340px] overflow-y-auto pr-0.5">
                {portals.map((item) => {
                  const isCurrent = item.role === currentRole;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.role}
                      onClick={() => handlePortalSwitch(item)}
                      className={`w-full flex items-start gap-2.5 p-2 rounded-lg text-left transition-colors cursor-pointer border ${
                        isCurrent
                          ? 'bg-[#E8F2EC] text-[#164A32] border-[#1F6B45]/30'
                          : 'bg-white text-[#17231D] border-transparent hover:bg-[#F7F5EF] hover:border-[#E5E7E2]'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                          isCurrent
                            ? 'bg-[#1F6B45] text-white'
                            : 'bg-[#F7F5EF] text-[#1F6B45] border border-[#E5E7E2]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold truncate ${isCurrent ? 'text-[#164A32]' : 'text-[#17231D]'}`}>
                            {item.label}
                          </span>
                          {isCurrent && <Check className="w-3.5 h-3.5 text-[#1F6B45] shrink-0 ml-1" />}
                        </div>
                        <span
                          className={`text-[11px] block truncate font-medium ${
                            isCurrent ? 'text-[#1F6B45]' : 'text-[#5A665E]'
                          }`}
                        >
                          {item.name}
                        </span>
                        <span
                          className={`text-[9px] font-bold tracking-wide uppercase mt-0.5 inline-block ${
                            isCurrent ? 'text-[#164A32]' : 'text-[#C78A24]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Discreet Session Reset option */}
              <div className="mt-2 pt-2 border-t border-[#E5E7E2] flex items-center justify-between px-1">
                <span className="text-[10px] text-[#6B746D] font-medium">Session Cache</span>
                <button
                  onClick={handleSessionReset}
                  className="flex items-center gap-1 text-[10px] text-[#5A665E] hover:text-[#17231D] transition-colors cursor-pointer px-1.5 py-0.5 rounded hover:bg-[#F7F5EF]"
                  title="Reset simulated session data back to initial state"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>Reset Session</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default DemoModeBar;
