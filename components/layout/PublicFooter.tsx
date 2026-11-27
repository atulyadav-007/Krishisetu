'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import { ShieldCheck, Phone, Mail, ExternalLink } from 'lucide-react';

export const PublicFooter: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#E5E7E2] text-xs text-[#6B746D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#E5E7E2]">
          {/* Col 1: Platform Authority */}
          <div className="space-y-3 md:col-span-1">
            <Logo size="sm" showSubtext={true} />
            <p className="text-xs text-[#5A665E] leading-relaxed mt-2">
              Strengthening agricultural market linkages, eliminating unfair deductions, and empowering Maharashtra farmers with true net price discovery.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[#1F6B45] font-semibold pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Government of Maharashtra Initiative</span>
            </div>
          </div>

          {/* Col 2: Platform Links */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-[#17231D] text-xs uppercase tracking-wider">
              Platform Features
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/how-it-works" className="hover:text-[#1F6B45] transition-colors">
                  7-Stage Workflow
                </Link>
              </li>
              <li>
                <Link href="/price-vs-profit" className="hover:text-[#1F6B45] transition-colors">
                  Net Realization vs Price
                </Link>
              </li>
              <li>
                <Link href="/market-intelligence" className="hover:text-[#1F6B45] transition-colors">
                  APMC Mandi Intelligence
                </Link>
              </li>
              <li>
                <Link href="/stakeholders" className="hover:text-[#1F6B45] transition-colors">
                  Multi-Stakeholder Portals
                </Link>
              </li>
              <li>
                <Link href="/govt-analytics" className="hover:text-[#1F6B45] transition-colors">
                  State Policy Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Stakeholder Gateways */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-[#17231D] text-xs uppercase tracking-wider">
              Stakeholder Portals
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/farmer/dashboard" className="hover:text-[#1F6B45] transition-colors">
                  Farmer Portal
                </Link>
              </li>
              <li>
                <Link href="/buyer/dashboard" className="hover:text-[#1F6B45] transition-colors">
                  Buyer Terminal
                </Link>
              </li>
              <li>
                <Link href="/fpo/dashboard" className="hover:text-[#1F6B45] transition-colors">
                  FPO Collective Hub
                </Link>
              </li>
              <li>
                <Link href="/logistics/dashboard" className="hover:text-[#1F6B45] transition-colors">
                  Logistics Network
                </Link>
              </li>
              <li>
                <Link href="/storage/dashboard" className="hover:text-[#1F6B45] transition-colors">
                  Cold Storage Network
                </Link>
              </li>
              <li>
                <Link href="/admin/dashboard" className="hover:text-[#1F6B45] transition-colors">
                  MSAMB Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Helpline & Redressal */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-[#17231D] text-xs uppercase tracking-wider">
              Support & Redressal
            </h4>
            <div className="p-3 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#17231D] font-bold">
                <Phone className="w-3.5 h-3.5 text-[#1F6B45]" />
                <span>Kisan Call Center: 1800-180-1551</span>
              </div>
              <p className="text-[11px] text-[#5A665E]">
                Toll-free 24x7 state farmer advisory and dispute resolution desk.
              </p>
            </div>
            <div className="pt-1 text-[11px] text-[#5A665E]">
              <span>MSAMB Headquarters, Market Yard, Gultekdi, Pune, Maharashtra 411037</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#5A665E]">
          <p>
            © 2026 KrishiSetu • Maharashtra State Agricultural Marketing Board (MSAMB) • Government of Maharashtra. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin/grievances" className="hover:text-[#1F6B45]">
              Statutory Redressal (Sec 12-A)
            </Link>
            <Link href="/login" className="hover:text-[#1F6B45]">
              Official Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
