'use client';

import React from 'react';
import Link from 'next/link';
import Card, { CardHeader } from '@/components/ui/Card';
import MetricCard from '@/components/dashboard/MetricCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockFPOLots, mockFPOUser } from '@/data/mockData';
import {
  Users,
  Package,
  Scale,
  Wallet,
  Plus,
  ArrowRight,
  ShieldCheck,
  Building2,
  TrendingUp,
} from 'lucide-react';
import { formatWeight, formatINR } from '@/utils/formatters';

export default function FPODashboard() {
  const fpo = mockFPOUser;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              {fpo.name}
            </h1>
            <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              Registered FPO ({fpo.registrationNo})
            </Badge>
          </div>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Aggregation hub for {fpo.memberFarmersCount} member farmers across {fpo.coveredVillages} villages in Nashik.
          </p>
        </div>

        <Link href="/fpo/lots">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
            + Create New Aggregated Lot
          </Button>
        </Link>
      </div>

      {/* Top 4 Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Registered Members"
          value="125"
          subtext="18 Gram Panchayats connected"
          icon={Users}
        />
        <MetricCard
          label="Active Pooled Lots"
          value="14"
          subtext="Ready for commercial auction / RFP"
          icon={Package}
        />
        <MetricCard
          label="Total Produce Pooled"
          value="82,500 kg"
          subtext="82.5 Tonnes under collective quality grading"
          icon={Scale}
        />
        <MetricCard
          label="Potential Collective Sales"
          value="₹24.5 Lakh"
          subtext="Estimated net realization across all lots"
          icon={Wallet}
          highlight
        />
      </div>

      {/* Featured FPO Lot: 25 Farmers, Onion 15,000 kg */}
      <Card variant="highlight" className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-[#1F6B45] text-white px-2.5 py-1 rounded">
              FEATURED POOLED LOT #LOT-ONION-FPO-01
            </span>
            <Badge variant="success" size="sm">
              Ready for Bidding
            </Badge>
          </div>
          <span className="text-xs font-bold text-[#164A32]">
            Target Gross: ₹3,30,000
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <h2 className="text-2xl font-bold text-[#17231D]">
              Garwa Red Onion — 15,000 kg (15.0 Tonnes)
            </h2>
            <p className="text-xs text-[#6B746D]">
              Aggregated from <strong>25 smallholder farmers</strong> in Pimpalgaon Baswant & Niphad cluster.
            </p>

            <div className="grid grid-cols-3 gap-3 text-xs pt-1">
              <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
                <span className="text-[#6B746D] block text-[11px]">Contributing Farmers</span>
                <span className="font-extrabold text-[#17231D] text-sm">25 Farmers</span>
              </div>
              <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
                <span className="text-[#6B746D] block text-[11px]">Total Pooled Weight</span>
                <span className="font-extrabold text-[#1F6B45] text-sm">15,000 kg</span>
              </div>
              <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
                <span className="text-[#6B746D] block text-[11px]">Quality Specification</span>
                <span className="font-extrabold text-[#164A32] text-sm">Grade A (55mm+)</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 bg-[#F7F5EF] p-4 rounded-xl border border-[#E5E7E2] space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6B746D] block">
              Top Matched Institutional Buyer
            </span>
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#1F6B45]" />
              <div>
                <h4 className="font-bold text-sm text-[#17231D]">Deccan Agri Exports Hub</h4>
                <p className="text-[11px] text-[#6B746D]">Export Container Consignee</p>
              </div>
            </div>
            <div className="pt-2 border-t border-[#E5E7E2] flex justify-between text-xs">
              <span className="text-[#6B746D]">Offered Bulk Bid:</span>
              <span className="font-extrabold text-[#1F6B45]">₹22.50/kg</span>
            </div>
            <Link href="/fpo/buyers" className="block pt-1">
              <Button variant="primary" size="sm" className="w-full">
                Review Buyer Matches (3 Bids)
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Other Active Lots Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#17231D]">
            All Active Aggregated Lots
          </h3>
          <Link href="/fpo/lots" className="text-xs font-bold text-[#1F6B45] hover:underline">
            Manage All Lots
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockFPOLots.map((lot) => (
            <Card key={lot.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between pb-2 mb-2 border-b border-[#E5E7E2]">
                  <span className="text-[11px] font-mono font-bold text-[#1F6B45]">{lot.id}</span>
                  <Badge variant="neutral" size="sm">{lot.status.replace(/_/g, ' ')}</Badge>
                </div>
                <h4 className="text-base font-bold text-[#17231D]">{lot.crop}</h4>
                <p className="text-xs text-[#6B746D]">{lot.variety}</p>

                <div className="mt-3 p-2.5 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2] text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Quantity:</span>
                    <span className="font-bold text-[#17231D]">{formatWeight(lot.totalQuantityKg)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Members:</span>
                    <span className="font-bold text-[#1F6B45]">{lot.contributingFarmersCount} Farmers</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Target Rate:</span>
                    <span className="font-bold text-[#164A32]">₹{lot.targetPricePerKg}/kg</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5E7E2]">
                <Link href="/fpo/lots">
                  <Button variant="outline" size="sm" className="w-full">
                    View Allocation
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
