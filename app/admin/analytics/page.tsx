'use client';

import React, { useState, useEffect } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingUp, BarChart2, ShieldCheck, Scale } from 'lucide-react';

const priceSpreadData = [
  { mandi: 'Nashik APMC', farmgate: 25.0, terminal: 31.0, spread: 6.0 },
  { mandi: 'Pimpalgaon', farmgate: 28.0, terminal: 32.5, spread: 4.5 },
  { mandi: 'Pune Yard', farmgate: 29.5, terminal: 34.0, spread: 4.5 },
  { mandi: 'Vashi Market', farmgate: 30.0, terminal: 38.0, spread: 8.0 },
  { mandi: 'Lasalgaon', farmgate: 21.0, terminal: 27.5, spread: 6.5 },
];

export default function AdminAnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">
          Macro Agricultural Supply-Chain Analytics
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Inter-district price spreads, transport cost incidence, and post-harvest margin realization.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Card>
            <CardHeader
              title="Farmgate vs Terminal Retail Market Price Dispersion (₹/kg)"
              subtitle="Comparison showing intermediary margins captured across trading corridors"
            />
            <div className="h-64 w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={priceSpreadData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7E2" vertical={false} />
                    <XAxis dataKey="mandi" stroke="#E5E7E2" tick={{ fill: '#6B746D', fontSize: 11 }} />
                    <YAxis stroke="#E5E7E2" tick={{ fill: '#6B746D', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E5E7E2',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="farmgate" fill="#1F6B45" name="Farmer Realization (₹/kg)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="terminal" fill="#2B7A9F" name="Terminal Consumer Price (₹/kg)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : null}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader
              title="Key Policy Insights"
              subtitle="Direct Market Linkage Policy Evaluation"
            />
            <div className="space-y-3 text-xs text-[#4A534D]">
              <div className="p-3 bg-[#E8F2EC] rounded-lg border border-[#1F6B45]/20">
                <span className="font-bold text-[#164A32] block">Direct Buyer Efficiency</span>
                <p className="mt-1">
                  Direct matching via KrishiSetu increases farmer realization by <strong>+14.2%</strong> by bypassing multi-tier APMC commissions.
                </p>
              </div>

              <div className="p-3 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
                <span className="font-bold text-[#17231D] block">Logistics Consolidation</span>
                <p className="mt-1">
                  Doorstep rural carriers reduce transit shrinkage from 3.8% to under <strong>1.1%</strong> with same-day delivery schedules.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
