'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import {
  Truck,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Scale,
} from 'lucide-react';

export const BestOpportunityCard: React.FC = () => {
  const router = useRouter();

  return (
    <Card
      variant="highlight"
      className="border-2 border-[#1F6B45] bg-[#FFFFFF] shadow-sm relative overflow-hidden"
    >
      {/* Top Banner Tag */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E5E7E2]">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-[#1F6B45] text-white px-2.5 py-1 rounded-md">
            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            BEST SELLING OPPORTUNITY
          </span>
          <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
            Verified Direct Buyer • 4.8★
          </Badge>
        </div>
        <span className="text-xs font-semibold text-[#1F6B45] bg-[#E8F2EC] px-2.5 py-1 rounded-md border border-[#1F6B45]/20">
          Match Score: 92/100
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Buyer & Commodity Info */}
        <div className="md:col-span-7 space-y-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-[#17231D] tracking-tight">
                Agro Foods Pvt. Ltd.
              </h2>
            </div>
            <p className="text-xs text-[#6B746D] mt-1">
              Industrial Food Processor • Ambad MIDC, Nashik (19 km away)
            </p>
          </div>

          {/* Quick Specification Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg p-2.5">
              <span className="text-[11px] font-medium text-[#6B746D] block">Produce</span>
              <span className="text-sm font-bold text-[#17231D]">Tomato</span>
            </div>
            <div className="bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg p-2.5">
              <span className="text-[11px] font-medium text-[#6B746D] block">Quantity</span>
              <span className="text-sm font-bold text-[#17231D]">2,000 kg</span>
            </div>
            <div className="bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg p-2.5">
              <span className="text-[11px] font-medium text-[#6B746D] block">Quality</span>
              <span className="text-sm font-bold text-[#1F6B45] flex items-center gap-1">
                Grade A <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg p-2.5">
              <span className="text-[11px] font-medium text-[#6B746D] block">Doorstep Pickup</span>
              <span className="text-sm font-bold text-[#164A32] flex items-center gap-1">
                Available <Truck className="w-3.5 h-3.5 text-[#1F6B45]" />
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#4A534D]">
            <span className="flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-[#1F6B45]" />
              Demand: <strong className="text-[#17231D]">High (Processing Surge)</strong>
            </span>
            <span>•</span>
            <span>Payment Terms: <strong>Instant NEFT on Weighment</strong></span>
          </div>
        </div>

        {/* Pricing & Realization Panel */}
        <div className="md:col-span-5 bg-[#F7F5EF] border border-[#E5E7E2] rounded-xl p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-[#6B746D]">Offered Price</span>
              <span className="text-2xl font-extrabold text-[#1F6B45]">₹28.75<span className="text-xs font-medium text-[#6B746D]">/kg</span></span>
            </div>
            <div className="flex items-baseline justify-between text-xs text-[#6B746D]">
              <span>Estimated Gross (2,000 kg)</span>
              <span className="font-semibold text-[#17231D]">₹57,500</span>
            </div>
            <div className="flex items-baseline justify-between text-xs text-[#6B746D]">
              <span>Est. Transport (19 km Doorstep)</span>
              <span className="font-semibold text-[#B94A48]">- ₹2,500</span>
            </div>
            <div className="pt-2 border-t border-[#E5E7E2] flex items-baseline justify-between">
              <span className="text-xs font-bold text-[#17231D]">Estimated Net Return</span>
              <span className="text-2xl font-extrabold text-[#164A32]">₹53,000</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-4 pt-3 border-t border-[#E5E7E2] flex flex-col sm:flex-row gap-2">
            <Button
              variant="primary"
              size="md"
              className="flex-1"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              onClick={() => router.push('/farmer/recommendations')}
            >
              View Opportunity
            </Button>
            <Button
              variant="secondary"
              size="md"
              icon={<Scale className="w-4 h-4" />}
              onClick={() => router.push('/farmer/markets')}
            >
              Compare Options
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BestOpportunityCard;
