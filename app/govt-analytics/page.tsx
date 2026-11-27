'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import PublicHeader from '@/components/layout/PublicHeader';
import PublicFooter from '@/components/layout/PublicFooter';
import Button from '@/components/ui/Button';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import MarketMap from '@/components/market/MarketMap';
import { mockDistrictAnalytics } from '@/data/mockData';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Landmark,
  Users,
  Building2,
  ReceiptText,
  Scale,
  TrendingUp,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Download,
} from 'lucide-react';
import { formatRate } from '@/utils/formatters';

const cropActivityData = [
  { crop: 'Tomato', volume: 280, price: 28.0 },
  { crop: 'Onion', volume: 420, price: 21.5 },
  { crop: 'Soybean', volume: 310, price: 44.0 },
  { crop: 'Cotton', volume: 190, price: 68.0 },
  { crop: 'Grapes', volume: 140, price: 72.0 },
];

const grievanceStatusData = [
  { name: 'Resolved', value: 74, color: '#1F6B45' },
  { name: 'Under Review', value: 18, color: '#C78A24' },
  { name: 'Open', value: 8, color: '#B94A48' },
];

export default function GovtAnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17231D] flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
      {/* Public Header */}
      <PublicHeader />

      {/* Clean Page Title Bar */}
      <div className="px-4 sm:px-8 pt-8 pb-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              Maharashtra State Agricultural Analytics & Policy Oversight
            </h1>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-0.5">
              Department of Agriculture & Cooperation • MSAMB decision-support monitoring for price stabilization and statutory redressal.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin/dashboard">
              <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                Open Admin Portal
              </Button>
            </Link>
            <Link href="/admin/grievances">
              <Button variant="secondary" size="sm">
                Grievance Queue (Sec 12-A)
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 5 Core State Macro Metrics */}
      <section className="px-4 sm:px-8 pb-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Registered Farmers</span>
            <span className="text-2xl font-extrabold text-[#17231D] mt-1 block">24,520</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-0.5 block">Aadhaar KYC verified</span>
          </div>

          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Active FPOs</span>
            <span className="text-2xl font-extrabold text-[#17231D] mt-1 block">340</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-0.5 block">4,800+ Villages Covered</span>
          </div>

          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Verified Buyers</span>
            <span className="text-2xl font-extrabold text-[#1F6B45] mt-1 block">1,280</span>
            <span className="text-[11px] text-[#5A665E] font-semibold mt-0.5 block">Processors & Retailers</span>
          </div>

          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Transactions</span>
            <span className="text-2xl font-extrabold text-[#17231D] mt-1 block">4,820</span>
            <span className="text-[11px] text-[#164A32] font-semibold mt-0.5 block">₹18.4 Cr total volume</span>
          </div>

          <div className="p-5 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[11px] text-[#6B746D] uppercase font-bold block">Produce Traded</span>
            <span className="text-2xl font-extrabold text-[#C78A24] mt-1 block">8.2 Lakh kg</span>
            <span className="text-[11px] text-[#5A665E] font-semibold mt-0.5 block">820 Tonnes this week</span>
          </div>
        </div>
      </section>

      {/* Analytics Charts Grid: Statewide Crop Arrivals + Grievances */}
      <section className="px-4 sm:px-8 py-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Crop-wise Activity & Daily Volume */}
          <div className="lg:col-span-8">
            <Card>
              <CardHeader
                title="Statewide Crop Arrivals & Realized Modal Rates"
                subtitle="Daily arrivals volume (Tonnes) and average realized price (₹/kg) across Maharashtra APMCs"
              />
              <div className="h-64 w-full">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cropActivityData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7E2" vertical={false} />
                      <XAxis dataKey="crop" stroke="#E5E7E2" tick={{ fill: '#6B746D', fontSize: 11 }} />
                      <YAxis stroke="#E5E7E2" tick={{ fill: '#6B746D', fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          borderColor: '#E5E7E2',
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="volume" fill="#1F6B45" radius={[4, 4, 0, 0]} name="Arrivals (Tonnes)" />
                      <Bar dataKey="price" fill="#C78A24" radius={[4, 4, 0, 0]} name="Modal Rate (₹/kg)" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-[#6B746D]">Loading...</div>
                )}
              </div>
            </Card>
          </div>

          {/* Grievance Resolution Health */}
          <div className="lg:col-span-4">
            <Card className="flex flex-col justify-between">
              <div>
                <CardHeader
                  title="Farmer Grievance Redressal (Sec 12-A)"
                  subtitle="Statutory resolution rate: 74% resolved within 48h"
                />

                <div className="h-44 w-full flex items-center justify-center">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={grievanceStatusData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={65}
                          innerRadius={40}
                          stroke="#FFFFFF"
                          strokeWidth={2}
                        >
                          {grievanceStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : null}
                </div>

                <div className="space-y-1.5 pt-2 text-xs">
                  {grievanceStatusData.map((item) => (
                    <div key={item.name} className="flex justify-between items-center">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
                        {item.name}
                      </span>
                      <span className="font-bold">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E5E7E2] mt-4">
                <Link href="/admin/grievances">
                  <Button variant="outline" size="sm" className="w-full">
                    View Grievance Queue
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* District Agricultural Surveillance Table */}
      <section className="px-4 sm:px-8 py-10 max-w-7xl mx-auto w-full space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#17231D]">
            Key Agricultural District Surveillance
          </h2>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Arrival volume, price stability, and localized supply-demand equilibrium across key Maharashtra producing talukas.
          </p>
        </div>

        <Card noPadding className="overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
                <tr>
                  <th className="py-3.5 px-4">District</th>
                  <th className="py-3.5 px-4">APMC Mandis</th>
                  <th className="py-3.5 px-4">Registered Farmers</th>
                  <th className="py-3.5 px-4">Primary Produce</th>
                  <th className="py-3.5 px-4">Modal Price</th>
                  <th className="py-3.5 px-4">Daily Arrivals</th>
                  <th className="py-3.5 px-4">Price Trend</th>
                  <th className="py-3.5 px-4 text-right">Supply Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7E2]">
                {mockDistrictAnalytics.map((d) => (
                  <tr key={d.district} className="hover:bg-[#FAFAF7]">
                    <td className="py-3.5 px-4 font-bold text-[#17231D]">{d.district}</td>
                    <td className="py-3.5 px-4">{d.activeMandis} Mandis</td>
                    <td className="py-3.5 px-4 font-semibold text-[#1F6B45]">{d.activeFarmers.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4 text-[#4A534D]">{d.primaryProduce}</td>
                    <td className="py-3.5 px-4 font-extrabold text-sm text-[#17231D]">{formatRate(d.modalPrice)}</td>
                    <td className="py-3.5 px-4 font-semibold">{d.dailyArrivalsTonnes} T/day</td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#1F6B45]">{d.priceTrend}</span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Badge
                        variant={d.supplyStatus === 'Surplus' ? 'success' : d.supplyStatus === 'Deficit' ? 'danger' : 'neutral'}
                        size="sm"
                      >
                        {d.supplyStatus}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* Spatial Map Component */}
      <section className="px-4 sm:px-8 py-10 max-w-7xl mx-auto w-full space-y-4">
        <div className="text-center max-w-2xl mx-auto mb-4">
          <h3 className="text-2xl font-extrabold text-[#17231D]">
            Statewide Agricultural Spatial Map
          </h3>
          <p className="text-xs text-[#6B746D] mt-1">
            Real-time visual surveillance of mandi hubs, logistics arteries, and district cold storage centers.
          </p>
        </div>
        <MarketMap />
      </section>

      {/* Pre-footer Call to Action */}
      <section className="px-4 sm:px-8 py-16 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
          Access Official Administrative Portals
        </h3>
        <p className="text-xs sm:text-sm text-[#6B746D]">
          Authorized officers of the Department of Agriculture & Cooperation and MSAMB can log in to manage APMC mandates, monitor MSP defense levels, and handle citizen grievances.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link href="/admin/dashboard">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              Launch Admin Dashboard
            </Button>
          </Link>
          <Link href="/admin/grievances">
            <Button variant="secondary" size="lg">
              Manage Grievance Queue
            </Button>
          </Link>
        </div>
      </section>

      {/* Public Footer */}
      <PublicFooter />
    </div>
  );
}
