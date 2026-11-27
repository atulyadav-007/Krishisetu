'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PublicHeader from '@/components/layout/PublicHeader';
import PublicFooter from '@/components/layout/PublicFooter';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import NearbyMarketComparison from '@/components/dashboard/NearbyMarketComparison';
import {
  Scale,
  TrendingUp,
  Truck,
  Building2,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Coins,
  ShieldCheck,
} from 'lucide-react';
import { formatINR, formatRate, formatDistance } from '@/utils/formatters';

interface MarketScenario {
  id: string;
  name: string;
  type: string;
  distanceKm: number;
  headlineRate: number;
  freightPerKm: number;
  baseFreight: number;
  mandiCessPercent: number;
  handlingFixed: number;
  shrinkagePercent: number;
  highlight?: boolean;
}

export default function PriceVsProfitPage() {
  const [quantityKg, setQuantityKg] = useState<number>(2000);
  const [selectedCrop, setSelectedCrop] = useState<string>('Tomato');

  const scenarios: MarketScenario[] = [
    {
      id: 'processor',
      name: 'Agro Foods Pvt. Ltd. (MIDC)',
      type: 'Direct Institutional Processor',
      distanceKm: 19,
      headlineRate: 28.75,
      freightPerKm: 35,
      baseFreight: 1800,
      mandiCessPercent: 0, // Direct purchase exemption
      handlingFixed: 500,
      shrinkagePercent: 0.5,
      highlight: true,
    },
    {
      id: 'local_apmc',
      name: 'Pimpalgaon Baswant APMC',
      type: 'Regional Mandi Auction',
      distanceKm: 32,
      headlineRate: 28.00,
      freightPerKm: 38,
      baseFreight: 2200,
      mandiCessPercent: 1.05, // APMC user charge
      handlingFixed: 1200,
      shrinkagePercent: 1.2,
    },
    {
      id: 'distant_terminal',
      name: 'Vashi Terminal (Mumbai)',
      type: 'Distant Metro Terminal',
      distanceKm: 185,
      headlineRate: 31.50, // Headline is highest!
      freightPerKm: 42,
      baseFreight: 7500,
      mandiCessPercent: 1.25,
      handlingFixed: 2200,
      shrinkagePercent: 3.2, // 6+ hours heat transit shrink
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17231D] flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
      {/* Public Header */}
      <PublicHeader />

      {/* Clean Page Title Bar */}
      <div className="px-4 sm:px-8 pt-8 pb-2 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              Headline Price vs. True Net Realization
            </h1>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-0.5">
              Why highest headline price ≠ highest profit. Deducting freight diesel, tolls, market cess, and transit moisture shrinkage.
            </p>
          </div>
          <Link href="/farmer/produce/new">
            <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
              Calculate for My Farm
            </Button>
          </Link>
        </div>
      </div>

      {/* Interactive Economic Simulator */}
      <section className="px-4 sm:px-8 py-10 max-w-7xl mx-auto w-full">
        <div className="bg-white border-2 border-[#1F6B45] rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#17231D]">
                Interactive Net Realization Simulator
              </h2>
              <p className="text-xs text-[#6B746D] mt-0.5">
                Calculate your exact bank realization after mandatory transit and handling deductions.
              </p>
            </div>

            {/* Inputs: Commodity & Volume */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-[#6B746D] mb-1">
                  Commodity:
                </label>
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  className="p-2 bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg font-bold text-[#17231D]"
                >
                  <option value="Tomato">Tomato (Perishable)</option>
                  <option value="Onion">Onion (Semi-perishable)</option>
                  <option value="Soybean">Soybean (Dry grain)</option>
                  <option value="Pomegranate">Pomegranate (Horticulture)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#6B746D] mb-1">
                  Consignment Volume:
                </label>
                <div className="flex items-center gap-1.5">
                  {[1000, 2000, 5000].map((qty) => (
                    <button
                      key={qty}
                      onClick={() => setQuantityKg(qty)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer border ${
                        quantityKg === qty
                          ? 'bg-[#1F6B45] text-white border-[#1F6B45]'
                          : 'bg-[#FAFAF7] text-[#4A534D] border-[#E5E7E2] hover:bg-[#F7F5EF]'
                      }`}
                    >
                      {qty.toLocaleString('en-IN')} kg
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Scenario Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scenarios.map((sc) => {
              const gross = quantityKg * sc.headlineRate;
              const transportFee = sc.baseFreight + sc.distanceKm * sc.freightPerKm;
              const mandiCess = (gross * sc.mandiCessPercent) / 100;
              const shrinkLossKg = (quantityKg * sc.shrinkagePercent) / 100;
              const shrinkDeduction = shrinkLossKg * sc.headlineRate;
              const totalDeductions = transportFee + mandiCess + sc.handlingFixed + shrinkDeduction;
              const netRealization = gross - totalDeductions;
              const effectiveRatePerKg = netRealization / quantityKg;

              return (
                <div
                  key={sc.id}
                  className={`rounded-xl border p-6 flex flex-col justify-between transition-all ${
                    sc.highlight
                      ? 'bg-[#F7F5EF] border-2 border-[#1F6B45] shadow-md ring-1 ring-[#1F6B45]/20'
                      : 'bg-white border-[#E5E7E2]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-[#E5E7E2]">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B746D] block">
                          {sc.type}
                        </span>
                        <h3 className="text-base font-extrabold text-[#17231D] mt-0.5">{sc.name}</h3>
                        <span className="text-xs text-[#6B746D]">{formatDistance(sc.distanceKm)} distance</span>
                      </div>
                      {sc.highlight && (
                        <span className="text-[10px] font-extrabold bg-[#1F6B45] text-white px-2 py-1 rounded">
                          Highest Net Return
                        </span>
                      )}
                    </div>

                    {/* Headline vs True Price */}
                    <div className="space-y-3">
                      <div className="p-3 bg-white rounded-lg border border-[#E5E7E2]">
                        <span className="text-[11px] text-[#6B746D] block">Advertised Headline Price:</span>
                        <span className="text-xl font-extrabold text-[#17231D]">
                          {formatRate(sc.headlineRate)}
                        </span>
                        <span className="text-[10px] text-[#6B746D] block mt-0.5">
                          Gross: {formatINR(gross)}
                        </span>
                      </div>

                      {/* Deductions Breakdown */}
                      <div className="space-y-1.5 text-xs text-[#5A665E] pt-1">
                        <div className="flex justify-between">
                          <span>Freight Transport ({sc.distanceKm} km)</span>
                          <span className="font-semibold text-[#B94A48]">- {formatINR(transportFee)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>APMC Market Cess ({sc.mandiCessPercent}%)</span>
                          <span className="font-semibold text-[#B94A48]">- {formatINR(mandiCess)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Dock Handling & Unloading</span>
                          <span className="font-semibold text-[#B94A48]">- {formatINR(sc.handlingFixed)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Transit Moisture Shrink ({sc.shrinkagePercent}%)</span>
                          <span className="font-semibold text-[#B94A48]">- {formatINR(shrinkDeduction)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-[#17231D] pt-2 border-t border-[#E5E7E2]">
                          <span>Total Deductions:</span>
                          <span className="text-[#B94A48]">- {formatINR(totalDeductions)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Net Realization Footer */}
                  <div className="mt-6 pt-4 border-t border-[#E5E7E2] space-y-2">
                    <span className="text-[11px] text-[#6B746D] block uppercase font-bold tracking-wider">
                      True Bank Realization:
                    </span>
                    <div className="flex items-baseline justify-between">
                      <span className={`text-2xl font-extrabold ${sc.highlight ? 'text-[#164A32]' : 'text-[#17231D]'}`}>
                        {formatINR(netRealization)}
                      </span>
                      <span className="text-xs font-bold text-[#1F6B45]">
                        {formatRate(effectiveRatePerKg)} effective
                      </span>
                    </div>

                    {sc.id === 'distant_terminal' && (
                      <p className="text-[11px] text-[#B94A48] bg-[#FBEBEB] p-2 rounded-lg font-medium mt-2 leading-tight">
                        ⚠️ High headline (₹31.50) is wiped out by ₹12,700+ in long-haul transit costs!
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-[#E8F2EC] rounded-xl border border-[#1F6B45]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#1F6B45] shrink-0" />
              <p className="text-xs text-[#164A32]">
                <strong>Key Takeaway:</strong> Direct selling to <strong>Agro Foods Pvt. Ltd. (19 km away)</strong> yields <strong>+₹6,000+ more net cash in hand</strong> than sending the truck 185 km to Mumbai, despite Mumbai advertising ₹2.75/kg higher headline price.
              </p>
            </div>
            <Link href="/farmer/recommendations">
              <Button variant="primary" size="sm" className="whitespace-nowrap">
                Run for My Crop
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Hidden Cost Breakdown */}
      <section className="px-4 sm:px-8 py-16 bg-white border-y border-[#E5E7E2]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
              Where Farmers Lose Money in Traditional Channels
            </h3>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-2">
              Four systemic friction points that silently erode farmgate margins.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'High-Distance Transit Tolls',
                desc: 'Hiring rural carriers for distant metro terminals incurs exorbitant per-km fuel charges, state border permits, and return-trip empty freight subsidies.',
                icon: Truck,
                stat: 'Up to 22% of crop value',
              },
              {
                title: 'Transit Moisture Shrinkage',
                desc: 'Horticulture crops like Tomato and Pomegranate lose 2% to 4% moisture over 6-8 hours in uncooled transit under hot Maharashtra weather, leading to heavy weighbridge dock cuts.',
                icon: Scale,
                stat: '1.5% – 3.8% loss',
              },
              {
                title: 'Arbitrary Grading Deductions',
                desc: 'Without pre-agreed digital contracts, middlemen at mandi docks unilaterally dock prices citing uneven quality, leaving stranded farmers with zero bargaining power.',
                icon: AlertTriangle,
                stat: '₹2 to ₹5 per kg docked',
              },
              {
                title: 'Delayed Payout Realization',
                desc: 'Traditional commission agents delay payments for 15 to 45 days, forcing smallholders into high-interest local credit cycles just to plant their next harvest.',
                icon: Coins,
                stat: '15 – 45 days lock-in',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-[#17231D]">{item.title}</h4>
                    <p className="text-xs text-[#6B746D] mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#B94A48] mt-4 pt-3 border-t border-[#E5E7E2] block">
                    {item.stat}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Market Comparison Component Embed */}
      <section className="px-4 sm:px-8 py-16 max-w-7xl mx-auto w-full">
        <NearbyMarketComparison />
      </section>

      {/* Pre-footer Call to Action */}
      <section className="px-4 sm:px-8 py-16 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
          Stop Selling Blindly. Discover Your True Net Return.
        </h3>
        <p className="text-xs sm:text-sm text-[#6B746D]">
          List your harvest on KrishiSetu. Our intelligent recommendation algorithm matches your crop with buyers offering the highest net cash realized to your bank.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link href="/farmer/produce/new">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              Calculate for My Farm
            </Button>
          </Link>
          <Link href="/market-intelligence">
            <Button variant="secondary" size="lg">
              Explore Market Intelligence
            </Button>
          </Link>
        </div>
      </section>

      {/* Public Footer */}
      <PublicFooter />
    </div>
  );
}
