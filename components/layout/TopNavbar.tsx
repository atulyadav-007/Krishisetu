'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useKrishiStore } from '@/services/mockDataStore';
import { translations } from '@/utils/translations';
import { Language } from '@/types';
import {
  MapPin,
  Bell,
  Languages,
  User,
  ShieldCheck,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';

interface TopNavbarProps {
  onToggleMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onToggleMobileMenu,
  isMobileMenuOpen,
}) => {
  const { currentRole, currentLanguage, setLanguage, alerts } = useKrishiStore();
  const t = translations[currentLanguage];
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadAlerts = alerts.filter((a) => !a.read);

  const roleNameMap: Record<string, string> = {
    farmer: 'Ramesh Kumar',
    buyer: 'Agro Foods Pvt. Ltd.',
    fpo: 'Nashik Collective FPO',
    admin: 'Market Intelligence Officer',
    logistics: 'Mahadev Transport',
    storage: 'Nashik Cold Storage Hub',
  };

  const roleBadgeMap: Record<string, string> = {
    farmer: 'Verified Farmer • Chandwad, Nashik',
    buyer: 'Verified Processor • Ambad MIDC',
    fpo: 'Registered FPO • 125 Members',
    admin: 'Govt. Administrator • MSAMB',
    logistics: 'Licensed Carrier • MH Fleet',
    storage: 'Registered Cold Store • APMC Hub',
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#E5E7E2] px-4 sm:px-6 py-3 flex items-center justify-between">
      {/* Left: Mobile hamburger & location */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 rounded-lg text-[#17231D] hover:bg-[#F7F5EF] border border-[#E5E7E2]"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Location badge */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#17231D] bg-[#F7F5EF] border border-[#E5E7E2] px-3 py-1.5 rounded-lg font-medium">
          <MapPin className="w-3.5 h-3.5 text-[#1F6B45]" />
          <span>Nashik District, Maharashtra</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#1F6B45]" />
          <span className="text-[#6B746D]">Live Mandi Data</span>
        </div>
      </div>

      {/* Right: Language, Notifications, User */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Live sync badge */}
        <div className="hidden md:flex items-center gap-1.5 text-xs text-[#5A665E] bg-[#FAFAF7] border border-[#E5E7E2] px-2.5 py-1.5 rounded-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1F6B45]" />
          <span className="text-[11px] font-medium">MSP & APMC Live Feed</span>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-[#17231D] hover:bg-[#F7F5EF] border border-[#E5E7E2] transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 text-[#17231D]" />
            {unreadAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#B94A48] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadAlerts.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#E5E7E2] rounded-xl shadow-lg p-4 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2] mb-3">
                <span className="font-bold text-sm text-[#17231D]">Notifications & Alerts</span>
                <Link
                  href="/farmer/alerts"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-[#1F6B45] hover:underline font-semibold"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {alerts.slice(0, 3).map((a) => (
                  <Link
                    key={a.id}
                    href={a.actionUrl || '/farmer/alerts'}
                    onClick={() => setShowNotifications(false)}
                    className="block p-2.5 rounded-lg hover:bg-[#FAFAF7] border border-[#E5E7E2]/70 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span
                        className={`font-semibold uppercase tracking-wider ${
                          a.priority === 'action_required'
                            ? 'text-[#B94A48]'
                            : a.priority === 'important'
                            ? 'text-[#C78A24]'
                            : 'text-[#1F6B45]'
                        }`}
                      >
                        {a.priority.replace('_', ' ')}
                      </span>
                      <span className="text-[#6B746D]">{a.timestamp}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#17231D] leading-snug">{a.title}</p>
                    <p className="text-[11px] text-[#6B746D] line-clamp-1 mt-0.5">{a.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Pill */}
        <Link
          href={`/${currentRole}/profile`}
          className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-[#F7F5EF] border border-[#E5E7E2] transition-colors"
        >
          <div className="w-7 h-7 rounded-md bg-[#E8F2EC] text-[#164A32] flex items-center justify-center font-bold text-xs border border-[#1F6B45]/20">
            {roleNameMap[currentRole]?.charAt(0) || 'U'}
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-bold text-[#17231D] leading-tight flex items-center gap-1">
              {roleNameMap[currentRole]}
              <ShieldCheck className="w-3.5 h-3.5 text-[#1F6B45]" />
            </span>
            <span className="text-[10px] text-[#6B746D] leading-tight">
              {roleBadgeMap[currentRole]}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default TopNavbar;
