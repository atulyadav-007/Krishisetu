'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Card, { CardHeader } from '@/components/ui/Card';
import MetricCard from '@/components/dashboard/MetricCard';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import MarketMap from '@/components/market/MarketMap';
import { mockDistrictAnalytics } from '@/data/mockData';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Users,
  Building2,
  ReceiptText,
  Scale,
  TrendingUp,
  AlertCircle,
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck,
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

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8">
      {/* Government Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              Maharashtra Agricultural Market Intelligence
            </h1>
            <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              MSAMB Decision Support
            </Badge>
          </div>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Real-time state agricultural monitoring for Strengthening Market Linkages and Fair Price Discovery.
          </p>
        </div>

        <Link href="/admin/grievances">
          <Button variant="primary" size="md" icon={<AlertCircle className="w-4 h-4" />}>
            Grievance Redressal Portal
          </Button>
        </Link>
      </div>

      {/* Top 5 Government Metrics (Strictly as specified) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <MetricCard
          label="Registered Farmers"
          value="24,520"
          subtext="Aadhaar KYC verified"
          icon={Users}
        />
        <MetricCard
          label="Active FPOs"
          value="340"
          subtext="Covering 4,800+ villages"
          icon={Users}
        />
        <MetricCard
          label="Verified Buyers"
          value="1,280"
          subtext="Food processors & retailers"
          icon={Building2}
          highlight
        />
        <MetricCard
          label="Active Transactions"
          value="4,820"
          subtext="₹18.4 Cr total volume"
          icon={ReceiptText}
        />
        <MetricCard
          label="Total Produce Listed"
          value="8.2 Lakh kg"
          subtext="820 Tonnes this week"
          icon={Scale}
        />
      </div>

      {/* Charts Grid: Price Trends, Regional Supply-Demand, Grievances */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Crop-wise Activity & Daily Volume */}
        <div className="lg:col-span-8">
          <Card>
            <CardHeader
              title="Statewide Crop Arrivals & Realized Modal Prices"
              subtitle="Daily volume (Tonnes) and average price (₹/kg) across Maharashtra APMCs"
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
                title="Citizen & Farmer Grievances"
                subtitle="Overall resolution rate: 74%"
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
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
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
                  Manage Redressal Queue
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>

      {/* District Activity Table (Nashik, Pune, Nagpur, Aurangabad, Kolhapur) */}
      <Card noPadding className="overflow-hidden">
        <div className="p-5 bg-white border-b border-[#E5E7E2]">
          <h3 className="text-base font-bold text-[#17231D]">
            Key Agricultural District Surveillance
          </h3>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Arrival volume, price trends, and localized supply-demand equilibrium.
          </p>
        </div>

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

      {/* Maharashtra Geographic Map */}
      <MarketMap />
    </div>
  );
}
