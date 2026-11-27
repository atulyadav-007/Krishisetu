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
  Search,
  Scale,
  Building2,
  MessageSquare,
  Truck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Receipt,
  Users,
  Warehouse,
  ChevronRight,
} from 'lucide-react';

const workflowSteps = [
  {
    step: '01',
    id: 'list',
    title: 'List Harvest & Specifications',
    subtitle: 'Farmer registers crop details in under 2 minutes',
    icon: Sprout,
    description:
      'Farmers or FPO managers enter basic consignment details: crop commodity, variety, harvest timing, estimated volume (e.g., 2,000 kg), and quality grade (Grade A/B/FAQ). Standardized grading prevents subjective quality disputes at delivery docks.',
    metrics: [
      { label: 'Time Required', val: '< 2 mins' },
      { label: 'Quality Verification', val: 'Standardized Specs' },
      { label: 'Farmer Requirement', val: 'No Listing Fee' },
    ],
    sampleSnippet: {
      crop: 'Tomato (Hybrid Vaishali)',
      qty: '2,000 kg',
      grade: 'Grade A (Firm, >55mm)',
      origin: 'Chandwad, Nashik',
    },
  },
  {
    step: '02',
    id: 'scan',
    title: 'Scan Real-Time Market Demand',
    subtitle: 'Simultaneous scanning of Mandis & Direct Buyers',
    icon: Search,
    description:
      'KrishiSetu queries the electronic MSAMB network across 14 APMC mandis (Pimpalgaon, Lasalgaon, Nashik, Pune, Vashi) and continuous institutional requirements posted by verified food processors, modern retailers, and export consortia.',
    metrics: [
      { label: 'Mandis Monitored', val: '14 APMCs' },
      { label: 'Verified Buyers', val: '1,280 Processors' },
      { label: 'Data Latency', val: '< 60 seconds' },
    ],
    sampleSnippet: {
      mandiBenchmark: 'Pimpalgaon: ₹28.00/kg',
      processorBid: 'Agro Foods: ₹28.75/kg',
      distantTerminal: 'Vashi Market: ₹31.50/kg',
    },
  },
  {
    step: '03',
    id: 'rank',
    title: 'Calculate True Net Realization',
    subtitle: 'Highest headline price ≠ highest profit',
    icon: Scale,
    description:
      'Instead of misleading headline prices, our algorithmic engine deducts actual transport freight, highway tolls, APMC market cess, crate handling, and transit moisture shrinkage. It ranks every selling opportunity by the net cash realized to the farmer’s bank account.',
    metrics: [
      { label: 'Deduction Transparency', val: '100% Itemized' },
      { label: 'Ranking Score', val: '0 - 100 Index' },
      { label: 'Freight Pricing', val: 'Pre-negotiated Rates' },
    ],
    sampleSnippet: {
      headlineVal: '₹57,500 (Gross)',
      transportDeduction: '- ₹2,500 (19 km)',
      netBankRealization: '₹53,000 (Highest Net)',
    },
  },
  {
    step: '04',
    id: 'match',
    title: 'Direct Buyer Match & Verification',
    subtitle: 'Direct institutional trading without unauthorized middleman deductions',
    icon: Building2,
    description:
      'The farmer is presented with verified institutional buyers matching their exact volume and quality profile. Each buyer profile displays historical payment reliability, on-time escrow settlement rates, and past trade reviews from fellow Maharashtra producers.',
    metrics: [
      { label: 'Middlemen Markup', val: 'Eliminated (0%)' },
      { label: 'Buyer Reliability', val: '4.8/5 Verified' },
      { label: 'Procurement Type', val: 'Direct Dock / Farmgate' },
    ],
    sampleSnippet: {
      matchedBuyer: 'Agro Foods Pvt. Ltd.',
      distance: '19 km (Ambad MIDC)',
      fulfillmentType: 'Doorstep Farmgate Pickup',
    },
  },
  {
    step: '05',
    id: 'negotiate',
    title: 'Digital Negotiation & Binding Terms',
    subtitle: 'Transparent counter-offers with legal lock-in',
    icon: MessageSquare,
    description:
      'Both parties negotiate price per kg, minimum absorption thresholds, and delivery deadlines via secure in-app messaging. When terms are mutually agreed upon, a legally binding digital contract is formed under Maharashtra APMC Direct Purchase Rules.',
    metrics: [
      { label: 'Contract Type', val: 'Legally Binding' },
      { label: 'Legal Safeguard', val: 'APMC Direct Purchase' },
      { label: 'Counter-Offer Limit', val: 'Instant Response' },
    ],
    sampleSnippet: {
      initialBid: '₹28.00/kg',
      counterOffer: '₹28.75/kg (Agreed)',
      contractId: 'KS-2026-000182',
    },
  },
  {
    step: '06',
    id: 'logistics',
    title: 'Arranged Logistics & Live GPS Waybills',
    subtitle: 'Book verified rural carriers with fixed freight',
    icon: Truck,
    description:
      'Book verified local transport fleets with one click. Pre-negotiated tonnage rates guarantee no price gouging at the farmgate. Farmers and buyers receive live GPS tracking, driver telephone access, and electronic transit waybills.',
    metrics: [
      { label: 'Carrier Network', val: '38 Local Fleets' },
      { label: 'Transit Waybill', val: 'Electronic e-Waybill' },
      { label: 'Tracking', val: 'Live GPS Telemetry' },
    ],
    sampleSnippet: {
      carrier: 'Mahadev Transport (Tata 407)',
      driver: 'Sanjay Shinde (MH-15-EG-4412)',
      freight: '₹2,100 (Fixed Doorstep Rate)',
    },
  },
  {
    step: '07',
    id: 'settlement',
    title: 'Weighbridge Verification & Instant Escrow',
    subtitle: 'Zero delay, direct bank disbursement via NEFT',
    icon: CheckCircle2,
    description:
      'Upon delivery, certified electronic weighbridges log the gross, tare, and net weights. Digital weighbridge slips eliminate unagreed dock deductions. Buyer-deposited escrow funds are instantly transferred directly to the farmer’s bank account.',
    metrics: [
      { label: 'Settlement Speed', val: 'Instant (< 1 hr)' },
      { label: 'Payment Channel', val: 'Direct NEFT / RTGS' },
      { label: 'Weight Dispute', val: 'Zero Deduction Guarantee' },
    ],
    sampleSnippet: {
      netWeighedQty: '1,980 kg (0.8% moisture shrink)',
      escrowDisbursed: '₹54,900',
      settlementStatus: 'Credited to Bank ✓',
    },
  },
];

export default function HowItWorksPage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = workflowSteps[activeStepIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17231D] flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
      {/* Public Header */}
      <PublicHeader />

      {/* Clean Page Title Bar */}
      <div className="px-4 sm:px-8 pt-8 pb-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              7-Stage Agricultural Commercial Workflow
            </h1>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-0.5">
              End-to-end transparent process from harvest lot registration to certified electronic weighbridge escrow settlement.
            </p>
          </div>
          <Link href="/farmer/produce/new">
            <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
              Start Demo Listing
            </Button>
          </Link>
        </div>
      </div>

      {/* 7-Step Navigation Strip */}
      <section className="px-4 sm:px-8 py-6 bg-white border-y border-[#E5E7E2] sticky top-[57px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            {workflowSteps.map((s, idx) => {
              const isCurrent = idx === activeStepIndex;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                    isCurrent
                      ? 'bg-[#1F6B45] text-white border-[#1F6B45] shadow-xs'
                      : 'bg-[#FAFAF7] text-[#4A534D] border-[#E5E7E2] hover:bg-[#F7F5EF] hover:text-[#17231D]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
                      isCurrent ? 'bg-white/20 text-white' : 'bg-[#E5E7E2] text-[#17231D]'
                    }`}
                  >
                    {s.step}
                  </span>
                  <span>{s.title.split(' ')[0]} {s.title.split(' ')[1]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Step Deep-Dive Showcase */}
      <section className="px-4 sm:px-8 py-12 sm:py-16 max-w-7xl mx-auto w-full">
        <div className="bg-white border border-[#E5E7E2] rounded-2xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Stage Explanation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-[#E8F2EC] text-[#164A32] px-2.5 py-1 rounded-md border border-[#1F6B45]/20">
                  Stage {activeStep.step} of 07
                </span>
                <span className="text-xs font-medium text-[#6B746D]">
                  {activeStep.subtitle}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
                {activeStep.title}
              </h2>
            </div>

            <p className="text-sm text-[#4A534D] leading-relaxed">
              {activeStep.description}
            </p>

            {/* Stage Highlights / KPIs */}
            <div className="grid grid-cols-3 gap-3">
              {activeStep.metrics.map((m) => (
                <div key={m.label} className="p-3 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl">
                  <span className="text-[11px] text-[#6B746D] block font-medium">{m.label}</span>
                  <span className="text-xs sm:text-sm font-bold text-[#17231D] mt-0.5 block">{m.val}</span>
                </div>
              ))}
            </div>

            {/* Quick Navigation Controls */}
            <div className="pt-2 flex items-center gap-3">
              {activeStepIndex > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveStepIndex(activeStepIndex - 1)}
                >
                  ← Previous Stage
                </Button>
              )}
              {activeStepIndex < workflowSteps.length - 1 ? (
                <Button
                  variant="primary"
                  size="sm"
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                  iconPosition="right"
                  onClick={() => setActiveStepIndex(activeStepIndex + 1)}
                >
                  Next: {workflowSteps[activeStepIndex + 1].title.split(' ')[0]} {workflowSteps[activeStepIndex + 1].title.split(' ')[1]}
                </Button>
              ) : (
                <Link href="/farmer/produce/new">
                  <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                    Start Real Listing
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Right Column: Live Data Simulation Card */}
          <div className="lg:col-span-5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center">
                  <ActiveIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#17231D] block">System Simulation</span>
                  <span className="text-[10px] text-[#6B746D]">Live Ramesh Kumar Consignment</span>
                </div>
              </div>
              <Badge variant="success" size="sm">
                Stage Active
              </Badge>
            </div>

            <div className="space-y-2.5 text-xs">
              {Object.entries(activeStep.sampleSnippet).map(([key, val]) => (
                <div key={key} className="p-2.5 bg-white border border-[#E5E7E2] rounded-lg flex items-center justify-between">
                  <span className="text-[#6B746D] capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span className="font-bold text-[#17231D]">{val}</span>
                </div>
              ))}
            </div>

            <div className="p-3 bg-[#E8F2EC] border border-[#1F6B45]/20 rounded-lg text-[11px] text-[#164A32] flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#1F6B45] mt-0.5" />
              <span>
                <strong>Statutory Guarantee:</strong> Protected under Maharashtra APMC Direct Purchase Rules 2026. Unagreed price renegotiations at arrival dock are prohibited.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of All 7 Stages for Fast Reference */}
      <section className="px-4 sm:px-8 py-16 bg-white border-y border-[#E5E7E2]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-extrabold text-[#17231D]">
              Full 7-Stage End-to-End Architecture
            </h3>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-1">
              Every stage has been architected to replace subjective trust with objective data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflowSteps.map((ws, i) => {
              const Icon = ws.icon;
              return (
                <div
                  key={ws.step}
                  onClick={() => setActiveStepIndex(i)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer ${
                    i === activeStepIndex
                      ? 'bg-[#FAFAF7] border-[#1F6B45] ring-1 ring-[#1F6B45]'
                      : 'bg-white border-[#E5E7E2] hover:border-[#1F6B45]/40 hover:bg-[#FAFAF7]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-extrabold text-[#1F6B45]">Stage {ws.step}</span>
                    <div className="w-7 h-7 rounded-md bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <h4 className="text-sm font-bold text-[#17231D] mb-1">{ws.title}</h4>
                  <p className="text-xs text-[#6B746D] line-clamp-2 leading-relaxed">{ws.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pre-footer Call to Action */}
      <section className="px-4 sm:px-8 py-16 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
          Experience Transparent Selling in Action
        </h3>
        <p className="text-xs sm:text-sm text-[#6B746D]">
          Run through a simulated transaction. List a lot, compare nearby APMC Mandis, and see how our recommendation engine identifies the highest true net return.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link href="/farmer/produce/new">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              Start Demo Listing
            </Button>
          </Link>
          <Link href="/price-vs-profit">
            <Button variant="secondary" size="lg">
              Explore Price vs Profit
            </Button>
          </Link>
        </div>
      </section>

      {/* Public Footer */}
      <PublicFooter />
    </div>
  );
}
