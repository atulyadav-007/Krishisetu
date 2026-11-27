'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PublicHeader from '@/components/layout/PublicHeader';
import PublicFooter from '@/components/layout/PublicFooter';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {
  Sprout,
  Building2,
  Users,
  Truck,
  Warehouse,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Receipt,
  FileCheck2,
  Layers,
  Scale,
} from 'lucide-react';

const stakeholderGroups = [
  {
    id: 'farmer',
    label: 'Farmers',
    title: 'Individual & Smallholder Farmers',
    kicker: 'PRODUCER EMPOWERMENT',
    icon: Sprout,
    route: '/farmer/dashboard',
    badge: '14 APMC Mandis Connected',
    tagline: 'Eliminate middleman deductions and discover the highest true net return.',
    benefits: [
      'Calculate exact net realization deducting freight, tolls, and shrinkage before moving a vehicle',
      'Direct selling to verified industrial food processors with farmgate doorstep pickup',
      'Guaranteed escrow disbursement directly to your bank account with zero unagreed dock cuts',
      'Electronic weighbridge receipts providing legal proof of delivery under APMC rules',
      'District cold chain linkage to store produce during sudden post-harvest market gluts',
    ],
    demoProfile: 'Ramesh Kumar (Nashik) • 2,000 kg Tomato Harvest',
    demoCta: 'Enter Farmer Portal',
  },
  {
    id: 'buyer',
    label: 'Institutional Buyers',
    title: 'Food Processors, Modern Retail & Exporters',
    kicker: 'DIRECT COMMERCIAL SOURCING',
    icon: Building2,
    route: '/buyer/dashboard',
    badge: '1,280 Verified Enterprises',
    tagline: 'Source traceable, graded agricultural raw materials directly from verified farms.',
    benefits: [
      'Post commercial procurement requirements with exact grade, volume, and dock delivery schedules',
      'Automated matching against registered harvest lots across Maharashtra districts',
      'Legally binding digital contracts with pre-locked price caps and escrow guarantees',
      'Complete farm-to-dock batch traceability with certified weighbridge records',
      'Structured electronic invoicing compliant with Maharashtra State Marketing Board guidelines',
    ],
    demoProfile: 'Agro Foods Pvt. Ltd. (Ambad MIDC) • 25 Tonne Tomato Puree Requirement',
    demoCta: 'Enter Buyer Terminal',
  },
  {
    id: 'fpo',
    label: 'FPO Collectives',
    title: 'Farmer Producer Organizations (FPOs)',
    kicker: 'VOLUME AGGREGATION',
    icon: Users,
    route: '/fpo/dashboard',
    badge: '340 Registered Collectives',
    tagline: 'Aggregate smallholder lots into high-margin bulk commercial consignments.',
    benefits: [
      'Pool 25+ smallholder farmers into unified 15,000 kg bulk commercial lots',
      'Command 12% to 18% institutional volume premiums from large processors and modern retail chains',
      'Optimize collective vehicle freight, cutting transportation costs by up to 35% per kg',
      'Automated member ledger with transparent, pro-rata bank disbursement upon escrow release',
      'Government subsidy & MSAMB institutional scheme tracking',
    ],
    demoProfile: 'Nashik Farmers Collective FPO • 125 Active Member Producers',
    demoCta: 'Enter FPO Hub',
  },
  {
    id: 'logistics',
    label: 'Logistics Carriers',
    title: 'Rural Transporters & Fleet Operators',
    kicker: 'SMART FLEET DISPATCH',
    icon: Truck,
    route: '/logistics/dashboard',
    badge: 'Verified Rural Fleet Network',
    tagline: 'Reliable rural transport bookings with fixed freight rates and live tracking.',
    benefits: [
      'Direct dispatch notifications from nearby farm clusters with verified payload dimensions',
      'Pre-negotiated tonnage freight rates eliminating farmgate price haggling',
      'Digital transit waybills with GPS driver tracking and live consignee status updates',
      'Route bundling to eliminate empty return trips back to rural talukas',
      'Guaranteed freight disbursement directly from settlement escrow upon weighbridge signoff',
    ],
    demoProfile: 'Mahadev Transport Fleet • 12 Commercial Vehicles (Tata 407 & Ace)',
    demoCta: 'Enter Logistics Portal',
  },
  {
    id: 'storage',
    label: 'Cold Storage',
    title: 'District Cold Chains & Warehouse Hubs',
    kicker: 'POST-HARVEST INFRASTRUCTURE',
    icon: Warehouse,
    route: '/storage/dashboard',
    badge: 'WDRA & FSSAI Registered',
    tagline: 'Prevent distress selling by offering transparent storage slots and e-NWRs.',
    benefits: [
      'Publish real-time chamber temperature, humidity, and available tonnage vacancies',
      'Instant slot booking by farmers and FPOs seeking positive price carry windows',
      'Issuance of WDRA-certified Electronic Negotiable Warehouse Receipts (e-NWR)',
      'Automated refrigeration billing and storage duration tracking',
      'Integrated marketplace visibility enabling buyers to purchase directly from storage docks',
    ],
    demoProfile: 'Nashik District Cold Chain Hub • 2,500 Tonne Controlled Atmosphere Capacity',
    demoCta: 'Enter Storage Terminal',
  },
];

export default function StakeholdersPage() {
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);
  const activeGroup = stakeholderGroups[activeGroupIndex];
  const ActiveIcon = activeGroup.icon;

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17231D] flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
      {/* Public Header */}
      <PublicHeader />

      {/* Clean Page Title Bar */}
      <div className="px-4 sm:px-8 pt-8 pb-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              Agricultural Stakeholder Gateways
            </h1>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-0.5">
              Dedicated interfaces engineered for Farmers, Institutional Buyers, FPOs, Logistics Carriers, and Cold Chains.
            </p>
          </div>
          <Link href="/login">
            <Button variant="secondary" size="sm">
              Stakeholder Sign In
            </Button>
          </Link>
        </div>
      </div>

      {/* Stakeholder Selector Tabs */}
      <section className="px-4 sm:px-8 py-6 bg-white border-y border-[#E5E7E2] sticky top-[57px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            {stakeholderGroups.map((g, idx) => {
              const isCurrent = idx === activeGroupIndex;
              const Icon = g.icon;
              return (
                <button
                  key={g.id}
                  onClick={() => setActiveGroupIndex(idx)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    isCurrent
                      ? 'bg-[#1F6B45] text-white border-[#1F6B45] shadow-xs'
                      : 'bg-[#FAFAF7] text-[#4A534D] border-[#E5E7E2] hover:bg-[#F7F5EF] hover:text-[#17231D]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isCurrent ? 'text-white' : 'text-[#1F6B45]'}`} />
                  <span>{g.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Stakeholder Spotlight Showcase */}
      <section className="px-4 sm:px-8 py-12 max-w-7xl mx-auto w-full">
        <div className="bg-white border border-[#E5E7E2] rounded-2xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-[#E8F2EC] text-[#164A32] px-2.5 py-1 rounded-md border border-[#1F6B45]/20">
                  {activeGroup.kicker}
                </span>
                <span className="text-xs font-semibold text-[#1F6B45]">
                  {activeGroup.badge}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
                {activeGroup.title}
              </h2>
              <p className="text-sm font-semibold text-[#164A32]">
                {activeGroup.tagline}
              </p>
            </div>

            {/* Core Benefits Checklist */}
            <div className="space-y-3">
              {activeGroup.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-[#4A534D]">
                  <CheckCircle2 className="w-4 h-4 text-[#1F6B45] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{b}</span>
                </div>
              ))}
            </div>

            {/* Launch Dedicated Demo CTA */}
            <div className="pt-3 flex items-center gap-3">
              <Link href={activeGroup.route}>
                <Button variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                  {activeGroup.demoCta}
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="secondary" size="md">
                  Stakeholder Sign In
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Interactive Role Persona Box */}
          <div className="lg:col-span-5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#17231D]">{activeGroup.label} Gateway</h3>
                  <span className="text-[11px] text-[#6B746D]">Verified Maharashtra Ecosystem</span>
                </div>
              </div>
              <Badge variant="success" size="sm">
                Module Ready
              </Badge>
            </div>

            <div className="p-3.5 bg-white border border-[#E5E7E2] rounded-lg space-y-2 text-xs">
              <span className="text-[11px] font-bold text-[#6B746D] uppercase block">
                Simulated Persona Environment:
              </span>
              <p className="font-bold text-[#17231D] text-sm leading-snug">
                {activeGroup.demoProfile}
              </p>
              <p className="text-[11px] text-[#5A665E] leading-relaxed">
                Clicking the launch button logs you directly into this stakeholder role with real Nashik district agricultural data.
              </p>
            </div>

            <div className="p-3 bg-[#E8F2EC] border border-[#1F6B45]/20 rounded-lg text-[11px] text-[#164A32] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1F6B45] shrink-0" />
              <span>
                Protected under Maharashtra State Agricultural Marketing Board (MSAMB) regulations.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of All 5 Stakeholders for Direct Access */}
      <section className="px-4 sm:px-8 py-16 bg-white border-y border-[#E5E7E2]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-extrabold text-[#17231D]">
              Select Any Stakeholder Environment
            </h3>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-1">
              Explore specialized interfaces engineered specifically for each stakeholder role.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stakeholderGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.id}
                  className="p-6 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl flex flex-col justify-between hover:border-[#1F6B45] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F6B45] bg-white border border-[#E5E7E2] px-2 py-0.5 rounded">
                        {group.kicker.split(' ')[0]}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[#17231D] mb-1">{group.title}</h4>
                    <p className="text-xs text-[#6B746D] leading-relaxed mb-4">{group.tagline}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7E2] flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#6B746D] truncate max-w-[150px]">
                      {group.badge}
                    </span>
                    <Link href={group.route}>
                      <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                        Open Portal
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pre-footer Call to Action */}
      <section className="px-4 sm:px-8 py-16 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
          Strengthening Maharashtra’s Agricultural Economy
        </h3>
        <p className="text-xs sm:text-sm text-[#6B746D]">
          Whether you are a farmer in Nashik, a food processor in MIDC, or an FPO cooperative in Pune, KrishiSetu provides the digital bridge to profitable, fair transactions.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link href="/farmer/dashboard">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              Explore Platform
            </Button>
          </Link>
          <Link href="/govt-analytics">
            <Button variant="secondary" size="lg">
              View State Analytics
            </Button>
          </Link>
        </div>
      </section>

      {/* Public Footer */}
      <PublicFooter />
    </div>
  );
}
