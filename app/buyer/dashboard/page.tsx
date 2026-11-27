'use client';

import React from 'react';
import Link from 'next/link';
import Card, { CardHeader } from '@/components/ui/Card';
import MetricCard from '@/components/dashboard/MetricCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockBuyerUser } from '@/data/mockData';
import {
  FileSpreadsheet,
  Sprout,
  MessageSquare,
  Package,
  Plus,
  ArrowRight,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Truck,
  Send,
} from 'lucide-react';
import { formatWeight, formatINR, formatRate } from '@/utils/formatters';

export default function BuyerDashboard() {
  const buyer = mockBuyerUser;

  const matchedProduce = [
    {
      producer: 'Farmer A (Ramesh Kumar)',
      type: 'Direct Farmer',
      crop: 'Tomato (Hybrid Vaishali)',
      qty: 2000,
      quality: 'Grade A',
      location: 'Chandwad (19 km away)',
      askingRate: '₹28.50/kg',
      pickup: 'Available',
    },
    {
      producer: 'FPO Nashik Farmers Collective',
      type: 'FPO Lot',
      crop: 'Tomato (Processing Hybrid)',
      qty: 4500,
      quality: 'Grade B',
      location: 'Pimpalgaon Hub (32 km)',
      askingRate: '₹27.50/kg',
      pickup: 'Self Transit',
    },
    {
      producer: 'Farmer B (Suresh Dhumal)',
      type: 'Direct Farmer',
      crop: 'Tomato (Local)',
      qty: 1200,
      quality: 'Grade A',
      location: 'Dindori (22 km)',
      askingRate: '₹28.00/kg',
      pickup: 'Available',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              {buyer.companyName}
            </h1>
            <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              GST: {buyer.gstin}
            </Badge>
          </div>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Procurement Portal • Food Processing Unit, Ambad MIDC, Nashik
          </p>
        </div>

        <Link href="/buyer/requirements/new">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
            + Post Procurement Requirement
          </Button>
        </Link>
      </div>

      {/* 4 Buyer Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Active Demands"
          value="4 RFPs"
          subtext="Tomato, Onion, Grapes, Chili"
          icon={FileSpreadsheet}
        />
        <MetricCard
          label="Incoming Matched Produce"
          value="18.2 T"
          subtext="Available within 50 km radius"
          icon={Sprout}
          highlight
        />
        <MetricCard
          label="Active Negotiations"
          value="3 Offers"
          subtext="1 Pending farmer acceptance"
          icon={MessageSquare}
        />
        <MetricCard
          label="Orders in Fulfillment"
          value="2 In-Transit"
          subtext="Total value: ₹1,12,400 in Escrow"
          icon={Package}
        />
      </div>

      {/* Active Requirement Spotlight */}
      <Card variant="highlight" className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E5E7E2]">
          <div className="flex items-center gap-2">
            <Badge variant="warning" size="sm">
              PRIMARY PROCUREMENT DEMAND
            </Badge>
            <h3 className="font-bold text-base text-[#17231D]">Tomato — 5,000 kg Target</h3>
          </div>
          <span className="text-xs font-semibold text-[#1F6B45]">
            Procurement Window: Immediate (Next 48h)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-6">
          <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">Target Quantity</span>
            <span className="font-extrabold text-[#17231D] text-sm">5,000 kg</span>
          </div>
          <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">Preferred Price Range</span>
            <span className="font-extrabold text-[#1F6B45] text-sm">₹27.00 – ₹30.00/kg</span>
          </div>
          <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">Procurement Radius</span>
            <span className="font-bold text-[#17231D] text-sm">Within 50 km</span>
          </div>
          <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">Quality Grade</span>
            <span className="font-bold text-[#164A32] text-sm">Grade A / Grade B</span>
          </div>
        </div>

        {/* Matched Incoming Produce Table (as per prompt) */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B746D]">
            Algorithmic Matched Produce From Farmers & FPOs:
          </h4>

          <div className="space-y-2.5">
            {matchedProduce.map((p) => (
              <div
                key={p.producer}
                className="p-3.5 bg-white border border-[#E5E7E2] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#1F6B45] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-sm font-bold text-[#17231D]">{p.producer}</h5>
                    <Badge variant={p.type === 'FPO Lot' ? 'neutral' : 'success'} size="sm">
                      {p.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#6B746D] mt-0.5">
                    {p.crop} • {p.quality} • {p.location}
                  </p>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="text-right">
                    <span className="text-xs font-extrabold text-[#17231D] block">
                      {formatWeight(p.qty)}
                    </span>
                    <span className="text-[11px] text-[#1F6B45] font-semibold">
                      Asking: {p.askingRate}
                    </span>
                  </div>

                  <Link href="/buyer/offers">
                    <Button variant="primary" size="sm" icon={<Send className="w-3 h-3" />}>
                      Send Offer
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
