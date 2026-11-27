'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import RecommendationScoreBreakdown from '@/components/dashboard/RecommendationScoreBreakdown';
import PriceForecastChart from '@/components/market/PriceForecastChart';
import { useKrishiStore } from '@/services/mockDataStore';
import {
  ShieldCheck,
  CheckCircle2,
  Truck,
  ArrowRight,
  TrendingUp,
  Scale,
  Building2,
  Store,
  Warehouse,
  MessageSquare,
  ChevronDown,
  Info,
} from 'lucide-react';
import { formatINR, formatRate, formatDistance } from '@/utils/formatters';

export default function RecommendationsPage() {
  const router = useRouter();
  const { activeRecommendations, acceptOfferAndCreateDeal } = useKrishiStore();

  const topPick = activeRecommendations[0];

  const handleAcceptTopOffer = () => {
    const deal = acceptOfferAndCreateDeal(topPick.offeredPricePerKg);
    router.push(`/farmer/deal/${deal.id}`);
  };

  return (
    <div className="space-y-8">
      {/* Header with Farmer Input Badge Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              Best opportunities for your Tomato
            </h1>
            <Badge variant="success" size="sm" icon={<CheckCircle2 className="w-3.5 h-3.5" />}>
              Algorithmic Match
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#6B746D] mt-1">
            Optimized across 14 APMC mandis, 1,280 verified buyers, and door-to-door transport rates.
          </p>
        </div>

        {/* Farmer Input Summary Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="bg-white border border-[#E5E7E2] px-3 py-1.5 rounded-lg font-bold text-[#17231D]">
            2,000 kg
          </span>
          <span className="bg-white border border-[#E5E7E2] px-3 py-1.5 rounded-lg font-bold text-[#17231D]">
            Nashik (Chandwad)
          </span>
          <span className="bg-white border border-[#E5E7E2] px-3 py-1.5 rounded-lg font-bold text-[#1F6B45]">
            Grade A
          </span>
          <span className="bg-[#FAFAF7] border border-[#E5E7E2] px-3 py-1.5 rounded-lg text-[#6B746D]">
            Selling within 3 days
          </span>
        </div>
      </div>

      {/* TOP RECOMMENDATION - Agro Foods Pvt. Ltd. (Score 92/100) */}
      <Card
        variant="highlight"
        className="border-2 border-[#1F6B45] bg-white p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider bg-[#1F6B45] text-white px-3 py-1.5 rounded-md flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
              TOP RECOMMENDATION
            </span>
            <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              Verified Processor • Reliability 4.8/5
            </Badge>
          </div>

          <div className="flex items-baseline gap-1 text-right">
            <span className="text-xs text-[#6B746D] font-medium mr-1">Composite Score:</span>
            <span className="text-2xl font-extrabold text-[#1F6B45] font-sans">
              {topPick.overallScore}
            </span>
            <span className="text-xs font-semibold text-[#6B746D]">/100</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left / Buyer Specs */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
                {topPick.name}
              </h2>
              <p className="text-xs text-[#6B746D] mt-1">
                Industrial Food Processor & Puree Manufacturer • Ambad MIDC, Nashik
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-[#FAFAF7] p-3 rounded-xl border border-[#E5E7E2]">
                <span className="text-[#6B746D] block text-[11px]">Distance</span>
                <span className="font-bold text-[#17231D] text-sm">{formatDistance(topPick.distanceKm)}</span>
              </div>
              <div className="bg-[#FAFAF7] p-3 rounded-xl border border-[#E5E7E2]">
                <span className="text-[#6B746D] block text-[11px]">Demand Level</span>
                <span className="font-bold text-[#1F6B45] text-sm">{topPick.demandLevel}</span>
              </div>
              <div className="bg-[#FAFAF7] p-3 rounded-xl border border-[#E5E7E2]">
                <span className="text-[#6B746D] block text-[11px]">Doorstep Pickup</span>
                <span className="font-bold text-[#164A32] text-sm flex items-center gap-1">
                  Available <Truck className="w-3.5 h-3.5 text-[#1F6B45]" />
                </span>
              </div>
              <div className="bg-[#FAFAF7] p-3 rounded-xl border border-[#E5E7E2]">
                <span className="text-[#6B746D] block text-[11px]">Quality Spec</span>
                <span className="font-bold text-[#1F6B45] text-sm">{topPick.qualityRequirement}</span>
              </div>
            </div>

            <p className="text-xs text-[#4A534D] bg-[#FAFAF7] p-3 rounded-lg border border-[#E5E7E2]/70 leading-relaxed">
              💡 <strong>Why this was ranked #1:</strong> {topPick.reason}
            </p>
          </div>

          {/* Right / Financial Net Breakdown */}
          <div className="lg:col-span-5 bg-[#F7F5EF] border border-[#E5E7E2] rounded-xl p-6 space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex items-baseline justify-between">
                <span className="text-[#6B746D] font-semibold">Direct Offered Price</span>
                <span className="text-2xl font-extrabold text-[#1F6B45]">
                  {formatRate(topPick.offeredPricePerKg)}
                </span>
              </div>

              <div className="flex justify-between text-[#6B746D] pt-1">
                <span>Estimated Gross Value (2,000 kg)</span>
                <span className="font-semibold text-[#17231D]">
                  {formatINR(topPick.expectedGross)}
                </span>
              </div>

              <div className="flex justify-between text-[#6B746D]">
                <span>Doorstep Transport (Mahadev Transport, 19 km)</span>
                <span className="font-semibold text-[#B94A48]">
                  - {formatINR(topPick.transportCost)}
                </span>
              </div>

              <div className="pt-2.5 border-t border-[#E5E7E2] flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-bold text-[#17231D] block">
                    Estimated Net Return
                  </span>
                  <span className="text-[10px] text-[#164A32] font-medium">Realized to Bank</span>
                </div>
                <span className="text-3xl font-extrabold text-[#164A32] font-sans">
                  {formatINR(topPick.expectedNet)}
                </span>
              </div>
            </div>

            {/* 3 Main Required CTAs */}
            <div className="pt-3 border-t border-[#E5E7E2] flex flex-col sm:flex-row gap-2">
              <Button
                variant="primary"
                size="md"
                className="flex-1"
                icon={<CheckCircle2 className="w-4 h-4" />}
                onClick={handleAcceptTopOffer}
              >
                Accept Offer
              </Button>

              <Button
                variant="secondary"
                size="md"
                className="flex-1"
                icon={<MessageSquare className="w-4 h-4 text-[#1F6B45]" />}
                onClick={() => router.push('/farmer/negotiate')}
              >
                Negotiate
              </Button>

              <Button
                variant="outline"
                size="md"
                onClick={() => router.push('/farmer/buyers/buyer-agro-foods')}
              >
                View Details
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 2-Column: Score Breakdown + Price Forecast Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5">
          <RecommendationScoreBreakdown
            overallScore={topPick.overallScore}
            breakdown={topPick.scoreBreakdown}
            buyerName={topPick.name}
          />
        </div>

        <div className="lg:col-span-7">
          <PriceForecastChart />
        </div>
      </div>

      {/* Compare Opportunities Table: Mandi vs Direct Buyer vs Institutional */}
      <Card noPadding className="overflow-hidden">
        <div className="p-5 bg-white border-b border-[#E5E7E2]">
          <h3 className="text-base font-bold text-[#17231D]">
            Compare Selling Channels & Opportunities
          </h3>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Side-by-side comparison across Mandi auctions, Direct Processors, and Institutional aggregators.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold tracking-wider border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3 px-4">Opportunity</th>
                <th className="py-3 px-4">Channel Type</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Demand</th>
                <th className="py-3 px-4">Distance</th>
                <th className="py-3 px-4">Transport</th>
                <th className="py-3 px-4">Quality</th>
                <th className="py-3 px-4">Net Return</th>
                <th className="py-3 px-4">Payment Terms</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {activeRecommendations.map((opp) => (
                <tr
                  key={opp.id}
                  className={`transition-colors ${
                    opp.isTopPick ? 'bg-[#E8F2EC]/40 font-medium' : 'hover:bg-[#FAFAF7]'
                  }`}
                >
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">
                    <div className="flex items-center gap-1.5">
                      <span>{opp.name}</span>
                      {opp.isTopPick && (
                        <Badge variant="success" size="sm">
                          Top Pick
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{opp.type}</td>
                  <td className="py-3.5 px-4 font-bold text-[#1F6B45]">
                    {formatRate(opp.offeredPricePerKg)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`font-semibold ${
                        opp.demandLevel === 'High' || opp.demandLevel === 'Very High'
                          ? 'text-[#1F6B45]'
                          : 'text-[#C78A24]'
                      }`}
                    >
                      {opp.demandLevel}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{formatDistance(opp.distanceKm)}</td>
                  <td className="py-3.5 px-4 text-[#B94A48] font-medium">
                    - {formatINR(opp.transportCost)}
                  </td>
                  <td className="py-3.5 px-4 text-[#17231D]">{opp.qualityRequirement}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-extrabold text-sm text-[#164A32]">
                      {formatINR(opp.expectedNet)}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[11px] text-[#6B746D] max-w-xs truncate">
                    {opp.paymentTerms}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link href="/farmer/negotiate">
                      <Button variant={opp.isTopPick ? 'primary' : 'secondary'} size="sm">
                        Select
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
