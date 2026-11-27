'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PublicHeader from '@/components/layout/PublicHeader';
import PublicFooter from '@/components/layout/PublicFooter';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import PriceForecastChart from '@/components/market/PriceForecastChart';
import NearbyMarketComparison from '@/components/dashboard/NearbyMarketComparison';
import MarketMap from '@/components/market/MarketMap';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { formatRate, formatDistance } from '@/utils/formatters';

const allMandisData = [
  { name: 'Pimpalgaon Baswant APMC', dist: 'Nashik', crop: 'Tomato', modal: 28.0, minRate: 24.5, maxRate: 29.5, arrivals: '210 T', trend: 'Rising', distance: 32 },
  { name: 'Lasalgaon APMC', dist: 'Nashik', crop: 'Onion', modal: 21.5, minRate: 18.0, maxRate: 23.0, arrivals: '1,450 T', trend: 'Rising', distance: 38 },
  { name: 'Nashik City APMC', dist: 'Nashik', crop: 'Tomato', modal: 25.0, minRate: 22.0, maxRate: 26.5, arrivals: '140 T', trend: 'Stable', distance: 12 },
  { name: 'Pune Gultekdi Market Yard', dist: 'Pune', crop: 'Tomato', modal: 30.0, minRate: 26.0, maxRate: 32.0, arrivals: '320 T', trend: 'Rising', distance: 70 },
  { name: 'Vashi Terminal Market', dist: 'Navi Mumbai', crop: 'Tomato', modal: 31.5, minRate: 27.0, maxRate: 33.0, arrivals: '480 T', trend: 'Stable', distance: 185 },
  { name: 'Sangli APMC', dist: 'Sangli', crop: 'Soybean', modal: 44.0, minRate: 41.0, maxRate: 46.5, arrivals: '620 T', trend: 'Rising', distance: 380 },
  { name: 'Nagpur Kalamna APMC', dist: 'Nagpur', crop: 'Orange', modal: 42.0, minRate: 38.0, maxRate: 45.0, arrivals: '290 T', trend: 'Stable', distance: 620 },
  { name: 'Solapur APMC', dist: 'Solapur', crop: 'Pomegranate', modal: 82.0, minRate: 75.0, maxRate: 90.0, arrivals: '110 T', trend: 'Rising', distance: 290 },
  { name: 'Aurangabad Jadhavwadi APMC', dist: 'Chhatrapati Sambhajinagar', crop: 'Cotton', modal: 68.0, minRate: 64.0, maxRate: 71.0, arrivals: '340 T', trend: 'Falling', distance: 190 },
  { name: 'Kolhapur Shahu Market Yard', dist: 'Kolhapur', crop: 'Soybean', modal: 43.5, minRate: 40.0, maxRate: 45.5, arrivals: '210 T', trend: 'Stable', distance: 395 },
  { name: 'Amravati APMC', dist: 'Amravati', crop: 'Soybean', modal: 44.5, minRate: 42.0, maxRate: 47.0, arrivals: '450 T', trend: 'Rising', distance: 540 },
  { name: 'Yeola APMC', dist: 'Nashik', crop: 'Onion', modal: 20.8, minRate: 17.5, maxRate: 22.0, arrivals: '820 T', trend: 'Rising', distance: 52 },
];

export default function MarketIntelligencePage() {
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = allMandisData.filter((m) => {
    const matchesCrop = selectedCrop === 'All' || m.crop === selectedCrop;
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.dist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCrop && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17231D] flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
      {/* Public Header */}
      <PublicHeader />

      {/* Clean Page Title Bar */}
      <div className="px-4 sm:px-8 pt-8 pb-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              Maharashtra APMC Market Intelligence
            </h1>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-0.5">
              Live electronic modal rates, daily arrivals volume, and 7-day predictive price trajectories from MSAMB network.
            </p>
          </div>
          <Link href="/farmer/recommendations">
            <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
              Find Selling Opportunities
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 State Telemetry Summary Cards */}
      <section className="px-4 sm:px-8 pb-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Mandis Monitored</span>
            <span className="text-2xl font-extrabold text-[#17231D] mt-1 block">14 APMCs</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-0.5 block">Statewide Coverage</span>
          </div>

          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Daily Arrivals</span>
            <span className="text-2xl font-extrabold text-[#17231D] mt-1 block">5,040 Tonnes</span>
            <span className="text-[11px] text-[#164A32] font-semibold mt-0.5 block">+12% vs last week</span>
          </div>

          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Active Buyers</span>
            <span className="text-2xl font-extrabold text-[#17231D] mt-1 block">1,280 Verified</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-0.5 block">Direct e-Procurement</span>
          </div>

          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Price Volatility Index</span>
            <span className="text-2xl font-extrabold text-[#C78A24] mt-1 block">Moderate (4.2%)</span>
            <span className="text-[11px] text-[#5A665E] font-semibold mt-0.5 block">Seasonal post-monsoon</span>
          </div>
        </div>
      </section>

      {/* Live Mandi Boards Table Section */}
      <section id="mandi-boards" className="px-4 sm:px-8 py-10 max-w-7xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#17231D]">
              Statewide Electronic Mandi Rate Board
            </h2>
            <p className="text-xs text-[#6B746D] mt-0.5">
              Live modal price benchmarks, daily arrivals tonnage, and 7-day direction trends.
            </p>
          </div>

          {/* Search & Crop Filter Controls */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#6B746D]" />
              <input
                type="text"
                placeholder="Search APMC or District..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-2 bg-white border border-[#E5E7E2] rounded-lg text-xs text-[#17231D] focus:outline-none focus:border-[#1F6B45]"
              />
            </div>

            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="p-2 bg-white border border-[#E5E7E2] rounded-lg font-bold text-[#17231D]"
            >
              <option value="All">All Commodities</option>
              <option value="Tomato">Tomato</option>
              <option value="Onion">Onion</option>
              <option value="Soybean">Soybean</option>
              <option value="Cotton">Cotton</option>
              <option value="Orange">Orange</option>
              <option value="Pomegranate">Pomegranate</option>
            </select>
          </div>
        </div>

        {/* Mandi Table */}
        <Card noPadding className="overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold tracking-wider border-b border-[#E5E7E2]">
                <tr>
                  <th className="py-3.5 px-4">Mandi APMC</th>
                  <th className="py-3.5 px-4">District</th>
                  <th className="py-3.5 px-4">Commodity</th>
                  <th className="py-3.5 px-4">Distance (Nashik)</th>
                  <th className="py-3.5 px-4">Modal Rate</th>
                  <th className="py-3.5 px-4">Min – Max Spread</th>
                  <th className="py-3.5 px-4">Daily Arrivals</th>
                  <th className="py-3.5 px-4 text-right">7-Day Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7E2]">
                {filtered.map((mandi) => (
                  <tr key={mandi.name} className="hover:bg-[#FAFAF7] transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#17231D]">{mandi.name}</td>
                    <td className="py-3.5 px-4 text-[#4A534D]">{mandi.dist}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#1F6B45]">{mandi.crop}</td>
                    <td className="py-3.5 px-4 text-[#6B746D]">{formatDistance(mandi.distance)}</td>
                    <td className="py-3.5 px-4 font-extrabold text-sm text-[#17231D]">
                      {formatRate(mandi.modal)}
                    </td>
                    <td className="py-3.5 px-4 text-[#6B746D]">
                      ₹{mandi.minRate.toFixed(2)} – ₹{mandi.maxRate.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 text-[#4A534D] font-medium">{mandi.arrivals}</td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 font-bold ${
                          mandi.trend === 'Rising'
                            ? 'text-[#1F6B45]'
                            : mandi.trend === 'Falling'
                            ? 'text-[#B94A48]'
                            : 'text-[#6B746D]'
                        }`}
                      >
                        {mandi.trend === 'Rising' ? (
                          <TrendingUp className="w-3.5 h-3.5" />
                        ) : mandi.trend === 'Falling' ? (
                          <TrendingDown className="w-3.5 h-3.5" />
                        ) : (
                          <Minus className="w-3.5 h-3.5" />
                        )}
                        {mandi.trend}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* 2-Column: Price Forecast + Market Comparison Table */}
      <section className="px-4 sm:px-8 py-10 max-w-7xl mx-auto w-full space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-12">
            <NearbyMarketComparison />
          </div>
          <div className="lg:col-span-12">
            <PriceForecastChart />
          </div>
        </div>
      </section>

      {/* Maharashtra Geographic Spatial Map */}
      <section className="px-4 sm:px-8 py-12 max-w-7xl mx-auto w-full space-y-4">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h3 className="text-2xl font-extrabold text-[#17231D]">
            Geographic Mandi & Buyer Network Map
          </h3>
          <p className="text-xs text-[#6B746D] mt-1">
            Visual cluster mapping of APMC market yards, institutional processing facilities, and district cold hubs.
          </p>
        </div>
        <MarketMap />
      </section>

      {/* Pre-footer Call to Action */}
      <section className="px-4 sm:px-8 py-16 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
          Transform Intelligence into Higher Earnings
        </h3>
        <p className="text-xs sm:text-sm text-[#6B746D]">
          Stop guessing market rates. Use KrishiSetu to discover verified institutional buyers with doorstep pickup and digital escrow settlement.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link href="/farmer/produce/new">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              Register Produce Lot
            </Button>
          </Link>
          <Link href="/price-vs-profit">
            <Button variant="secondary" size="lg">
              Compare Price vs Profit
            </Button>
          </Link>
        </div>
      </section>

      {/* Public Footer */}
      <PublicFooter />
    </div>
  );
}
