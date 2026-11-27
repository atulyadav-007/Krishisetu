'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import MetricCard from '@/components/dashboard/MetricCard';
import BestOpportunityCard from '@/components/dashboard/BestOpportunityCard';
import MarketSnapshotChart from '@/components/dashboard/MarketSnapshotChart';
import NearbyMarketComparison from '@/components/dashboard/NearbyMarketComparison';
import ActivityTimeline from '@/components/dashboard/ActivityTimeline';
import MarketMap from '@/components/market/MarketMap';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useKrishiStore } from '@/services/mockDataStore';
import { translations } from '@/utils/translations';
import {
  Sprout,
  TrendingUp,
  Wallet,
  MessageSquare,
  Plus,
  ArrowRight,
  ShieldCheck,
  Building2,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

export default function FarmerDashboard() {
  const router = useRouter();
  const { currentLanguage, produceListings } = useKrishiStore();
  const t = translations[currentLanguage];

  const buyerOpportunities = [
    {
      company: 'Agro Foods Pvt. Ltd.',
      price: '₹28.75/kg',
      qty: '2,000 kg',
      dist: '19 km',
      reliability: '4.8/5 (96%)',
      pickup: true,
      tag: 'Best Match',
    },
    {
      company: 'FreshMart Supermarkets',
      price: '₹28.20/kg',
      qty: '1,200 kg',
      dist: '15 km',
      reliability: '4.6/5 (92%)',
      pickup: true,
      tag: 'Partial Lot',
    },
    {
      company: 'Green Foods Processing',
      price: '₹27.90/kg',
      qty: '3,000 kg',
      dist: '24 km',
      reliability: '4.5/5 (90%)',
      pickup: false,
      tag: 'Bulk Buyer',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              {t.goodMorning} 👋
            </h1>
            <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              Kisan KYC Verified
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#6B746D] mt-1">
            {t.greetingSubtitle}
          </p>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="soft"
            size="md"
            icon={<ArrowRight className="w-4 h-4 text-[#1F6B45]" />}
            iconPosition="right"
            onClick={() => router.push('/farmer/recommendations')}
          >
            {t.findBestOppCTA}
          </Button>

          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => router.push('/farmer/produce/new')}
          >
            {t.listProduceCTA}
          </Button>
        </div>
      </div>

      {/* 4 Top Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label={t.activeProduce}
          value="2 lots"
          subtext="2,000 kg Tomato + 3,500 kg Onion"
          icon={Sprout}
        />
        <MetricCard
          label={t.bestCurrentPrice}
          value="₹28.75/kg"
          subtext="Agro Foods Direct Offer (+₹0.75 vs Mandi)"
          icon={TrendingUp}
          trend={{ value: '+16.7%', isPositive: true }}
          highlight
        />
        <MetricCard
          label={t.potentialNetReturn}
          value="₹53,000"
          subtext="Realized to bank after logistics deduction"
          icon={Wallet}
        />
        <MetricCard
          label={t.activeOffers}
          value="4"
          subtext="3 Direct Buyers + 1 FPO pool request"
          icon={MessageSquare}
        />
      </div>

      {/* Crucial High-Prominence Action Highlight */}
      <div className="bg-[#1F6B45] text-white rounded-xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E8F2EC] flex items-center gap-1.5 justify-center sm:justify-start">
            <TrendingUp className="w-4 h-4 text-[#C78A24]" />
            Intelligent Recommendation Engine
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold">
            Ready to monetize your 2,000 kg Tomato harvest?
          </h2>
          <p className="text-xs text-[#E8F2EC]/80 max-w-xl">
            Compare 14 nearby mandis, calculate exact diesel transport deductions, and negotiate directly with verified processors.
          </p>
        </div>

        <Link href="/farmer/recommendations">
          <Button
            variant="secondary"
            size="lg"
            className="whitespace-nowrap font-bold shadow-md"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Find My Best Selling Opportunity
          </Button>
        </Link>
      </div>

      {/* Featured Top Opportunity Showcase */}
      <BestOpportunityCard />

      {/* 2-Column Analytics: Market Snapshot Chart + Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <MarketSnapshotChart />
        </div>
        <div className="lg:col-span-5">
          <ActivityTimeline />
        </div>
      </div>

      {/* Nearby Mandi Comparison Table (Highest Price != Highest Profit) */}
      <NearbyMarketComparison />

      {/* Buyer Opportunities Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#17231D]">
              Verified Buyer Opportunities for Tomato
            </h3>
            <p className="text-xs text-[#6B746D]">
              Ranked by net realization, absorption capacity & payment reliability
            </p>
          </div>
          <Link href="/farmer/buyers" className="text-xs font-bold text-[#1F6B45] hover:underline">
            View All Buyers
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {buyerOpportunities.map((b) => (
            <Card key={b.company} className="flex flex-col justify-between hover:border-[#1F6B45] transition-colors">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant={b.tag === 'Best Match' ? 'success' : 'neutral'} size="sm">
                    {b.tag}
                  </Badge>
                  <span className="text-xs font-semibold text-[#6B746D]">{b.dist}</span>
                </div>
                <h4 className="text-sm font-bold text-[#17231D]">{b.company}</h4>
                <div className="mt-3 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Offered Rate</span>
                    <span className="font-extrabold text-[#1F6B45] text-sm">{b.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Quantity Match</span>
                    <span className="font-semibold text-[#17231D]">{b.qty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Reliability Score</span>
                    <span className="font-semibold text-[#17231D]">{b.reliability}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5E7E2] flex items-center justify-between">
                <span className="text-[11px] text-[#4A534D] flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#1F6B45]" />
                  {b.pickup ? 'Pickup Available' : 'Self Arranged'}
                </span>
                <Link href="/farmer/recommendations">
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Interactive Maharashtra Map View */}
      <MarketMap />
    </div>
  );
}
