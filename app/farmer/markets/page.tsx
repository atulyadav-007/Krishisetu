'use client';

import React, { useState } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import PriceForecastChart from '@/components/market/PriceForecastChart';
import NearbyMarketComparison from '@/components/dashboard/NearbyMarketComparison';
import MarketMap from '@/components/market/MarketMap';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { formatRate, formatDistance } from '@/utils/formatters';

const mandisData = [
  { name: 'Pimpalgaon Baswant APMC', dist: 'Nashik', crop: 'Tomato', modal: 28.0, arrivals: '210 T', trend: 'Rising', distance: 32 },
  { name: 'Lasalgaon APMC', dist: 'Nashik', crop: 'Onion', modal: 21.5, arrivals: '1,450 T', trend: 'Rising', distance: 38 },
  { name: 'Nashik City APMC', dist: 'Nashik', crop: 'Tomato', modal: 25.0, arrivals: '140 T', trend: 'Stable', distance: 12 },
  { name: 'Pune Gultekdi Market Yard', dist: 'Pune', crop: 'Tomato', modal: 30.0, arrivals: '320 T', trend: 'Rising', distance: 70 },
  { name: 'Vashi Terminal Market', dist: 'Navi Mumbai', crop: 'Tomato', modal: 31.5, arrivals: '480 T', trend: 'Stable', distance: 185 },
  { name: 'Sangli APMC', dist: 'Sangli', crop: 'Soybean', modal: 44.0, arrivals: '620 T', trend: 'Rising', distance: 380 },
  { name: 'Nagpur Kalamna APMC', dist: 'Nagpur', crop: 'Orange', modal: 42.0, arrivals: '290 T', trend: 'Stable', distance: 620 },
];

export default function MarketsPage() {
  const [selectedCrop, setSelectedCrop] = useState('All');

  const filtered = mandisData.filter(
    (m) => selectedCrop === 'All' || m.crop === selectedCrop
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Maharashtra APMC Market Intelligence
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Real-time daily modal auctions, arrivals volume, and transport net realizations across state mandis.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#6B746D]">Filter Crop:</span>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="p-2 bg-white border border-[#E5E7E2] rounded-lg text-xs font-semibold text-[#17231D]"
          >
            <option value="All">All Commodities</option>
            <option value="Tomato">Tomato</option>
            <option value="Onion">Onion</option>
            <option value="Soybean">Soybean</option>
            <option value="Orange">Orange</option>
          </select>
        </div>
      </div>

      {/* 2-Column: Price Forecast + Market Comparison Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-12">
          <NearbyMarketComparison />
        </div>
        <div className="lg:col-span-12">
          <PriceForecastChart />
        </div>
      </div>

      {/* Statewide Mandi Board Table */}
      <Card noPadding className="overflow-hidden">
        <div className="p-5 bg-white border-b border-[#E5E7E2]">
          <h3 className="text-base font-bold text-[#17231D]">
            Statewide Daily Modal Auction Boards
          </h3>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Updated live from Maharashtra State Agricultural Marketing Board (MSAMB) electronic network.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold tracking-wider border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Mandi APMC</th>
                <th className="py-3.5 px-4">District</th>
                <th className="py-3.5 px-4">Commodity</th>
                <th className="py-3.5 px-4">Distance</th>
                <th className="py-3.5 px-4">Today Modal Rate</th>
                <th className="py-3.5 px-4">Daily Arrivals</th>
                <th className="py-3.5 px-4 text-right">Trend</th>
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
                  <td className="py-3.5 px-4 text-[#4A534D]">{mandi.arrivals}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        mandi.trend === 'Rising' ? 'text-[#1F6B45]' : 'text-[#6B746D]'
                      }`}
                    >
                      {mandi.trend === 'Rising' ? <TrendingUp className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                      {mandi.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Spatial Map */}
      <MarketMap />
    </div>
  );
}
