'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useKrishiStore } from '@/services/mockDataStore';
import Logo from '@/components/brand/Logo';
import {
  LayoutDashboard,
  Sprout,
  TrendingUp,
  Award,
  Users,
  MessageSquare,
  Truck,
  Warehouse,
  ReceiptText,
  Bell,
  UserCheck,
  HelpCircle,
  FileSpreadsheet,
  AlertCircle,
  Package,
  Building2,
  FileCheck2,
} from 'lucide-react';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onCloseMobile }) => {
  const pathname = usePathname();
  const { currentRole } = useKrishiStore();

  const getNavItems = () => {
    switch (currentRole) {
      case 'buyer':
        return [
          { label: 'Overview', href: '/buyer/dashboard', icon: LayoutDashboard },
          { label: 'Requirements', href: '/buyer/requirements', icon: FileSpreadsheet },
          { label: 'Incoming Produce', href: '/buyer/produce', icon: Sprout },
          { label: 'Offers & Bids', href: '/buyer/offers', icon: MessageSquare },
          { label: 'Active Orders', href: '/buyer/orders', icon: Package },
          { label: 'Company Profile', href: '/buyer/profile', icon: Building2 },
        ];
      case 'fpo':
        return [
          { label: 'Aggregation Dashboard', href: '/fpo/dashboard', icon: LayoutDashboard },
          { label: 'Aggregated Lots', href: '/fpo/lots', icon: Package },
          { label: 'Member Produce', href: '/fpo/produce', icon: Sprout },
          { label: 'Buyer Linkages', href: '/fpo/buyers', icon: Users },
          { label: 'Disbursement Ledger', href: '/fpo/transactions', icon: ReceiptText },
        ];
      case 'logistics':
        return [
          { label: 'Dispatch Center', href: '/logistics/dashboard', icon: LayoutDashboard },
          { label: 'Pickup Requests', href: '/logistics/requests', icon: Truck },
          { label: 'Vehicles & Drivers', href: '/logistics/vehicles', icon: Package },
          { label: 'Carrier Profile', href: '/logistics/profile', icon: Building2 },
        ];
      case 'storage':
        return [
          { label: 'Storage Overview', href: '/storage/dashboard', icon: LayoutDashboard },
          { label: 'Capacity & Rooms', href: '/storage/facilities', icon: Warehouse },
          { label: 'Produce Bookings', href: '/storage/bookings', icon: FileCheck2 },
          { label: 'Facility Profile', href: '/storage/profile', icon: Building2 },
        ];
      case 'admin':
        return [
          { label: 'Govt Intelligence', href: '/admin/dashboard', icon: LayoutDashboard },
          { label: 'APMC Mandis', href: '/admin/markets', icon: TrendingUp },
          { label: 'Grievance Redressal', href: '/admin/grievances', icon: AlertCircle },
          { label: 'Macro Analytics', href: '/admin/analytics', icon: FileSpreadsheet },
        ];
      case 'farmer':
      default:
        return [
          { label: 'Overview', href: '/farmer/dashboard', icon: LayoutDashboard },
          { label: 'My Produce', href: '/farmer/produce', icon: Sprout },
          { label: 'Market Intelligence', href: '/farmer/markets', icon: TrendingUp },
          { label: 'Best Opportunities', href: '/farmer/recommendations', icon: Award },
          { label: 'Buyers Directory', href: '/farmer/buyers', icon: Users },
          { label: 'Live Negotiation', href: '/farmer/negotiate', icon: MessageSquare },
          { label: 'Logistics Booking', href: '/farmer/logistics', icon: Truck },
          { label: 'Cold Storage', href: '/farmer/storage', icon: Warehouse },
          { label: 'Transactions', href: '/farmer/transactions', icon: ReceiptText },
          { label: 'Market Alerts', href: '/farmer/alerts', icon: Bell },
          { label: 'Profile & 7/12', href: '/farmer/profile', icon: UserCheck },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside aria-label="Sidebar Navigation" className="w-[260px] bg-white border-r border-[#E5E7E2] h-full flex flex-col shrink-0 select-none">
      {/* Top Logo */}
      <div className="p-5 border-b border-[#E5E7E2]">
        <Logo size="md" href="/" />
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B746D]">
          {currentRole.toUpperCase()} PORTAL
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/farmer/dashboard' && pathname?.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors duration-150 ${
                isActive
                  ? 'bg-[#1F6B45] text-white shadow-xs'
                  : 'text-[#4A534D] hover:bg-[#F7F5EF] hover:text-[#17231D]'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#6B746D]'}`} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Bottom Help & Government Seal info */}
      <div className="p-4 border-t border-[#E5E7E2] bg-[#FAFAF7] space-y-3">
        <div className="p-3 bg-white border border-[#E5E7E2] rounded-lg">
          <div className="flex items-center gap-2 text-xs font-bold text-[#17231D]">
            <HelpCircle className="w-4 h-4 text-[#1F6B45]" />
            <span>Kisan Call Center</span>
          </div>
          <p className="text-[11px] text-[#6B746D] mt-1">Toll-free advisory support:</p>
          <a
            href="tel:1800-180-1551"
            className="text-xs font-bold text-[#1F6B45] hover:underline block mt-0.5"
          >
            1800-180-1551 (24x7)
          </a>
        </div>

        <div className="text-[10px] text-[#6B746D] leading-tight text-center">
          <p className="font-semibold text-[#17231D]">Maharashtra State Agri Marketing</p>
          <p className="mt-0.5">Government of Maharashtra</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
