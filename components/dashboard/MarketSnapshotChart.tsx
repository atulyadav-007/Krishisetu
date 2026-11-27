'use client';

import React, { useState, useEffect } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingUp, Info } from 'lucide-react';
import { getTomatoPriceForecast } from '@/services/priceForecastService';

export const MarketSnapshotChart: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const forecast = getTomatoPriceForecast();
  // Filter historical 7 days + today
  const chartData = forecast.dataPoints.slice(0, 7).map((pt) => ({
    name: pt.dayLabel,
    price: pt.actualPrice,
  }));

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <CardHeader
          title="Tomato prices near you"
          subtitle="Lasalgaon & Nashik APMC 7-day modal auction averages"
          action={
            <Badge variant="success" size="sm" icon={<TrendingUp className="w-3 h-3" />}>
              +16.7% this week
            </Badge>
          }
        />

        {/* Current Metrics Row */}
        <div className="grid grid-cols-3 gap-2.5 mb-4 p-3 bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg text-xs">
          <div>
            <span className="text-[#6B746D] block font-medium">Current Mandi Price</span>
            <span className="text-base font-extrabold text-[#17231D]">₹28.00<span className="text-xs font-normal text-[#6B746D]">/kg</span></span>
          </div>
          <div>
            <span className="text-[#6B746D] block font-medium">7-Day Trend</span>
            <span className="text-base font-extrabold text-[#1F6B45]">Rising</span>
          </div>
          <div>
            <span className="text-[#6B746D] block font-medium">Predicted 3-Day Range</span>
            <span className="text-base font-extrabold text-[#C78A24]">₹27 – ₹29<span className="text-xs font-normal text-[#6B746D]">/kg</span></span>
          </div>
        </div>

        {/* Recharts Solid Line Graph — NO GRADIENTS */}
        <div className="h-56 w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7E2" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#6B746D', fontSize: 11 }}
                  stroke="#E5E7E2"
                  tickLine={false}
                />
                <YAxis
                  domain={[22, 30]}
                  tick={{ fill: '#6B746D', fontSize: 11 }}
                  stroke="#E5E7E2"
                  tickLine={false}
                  tickFormatter={(v) => `₹${v}`}
                />
                <Tooltip
                  formatter={(val: any) => [`₹${Number(val ?? 0).toFixed(2)}/kg`, 'Modal Price']}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E5E7E2',
                    borderRadius: '8px',
                    fontSize: '12px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#1F6B45"
                  strokeWidth={3}
                  dot={{ fill: '#1F6B45', r: 4, strokeWidth: 0 }}
                  activeDot={{ fill: '#164A32', r: 6, stroke: '#FFFFFF', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center bg-[#FAFAF7] rounded-lg text-xs text-[#6B746D]">
              Loading chart...
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E5E7E2] flex items-center gap-1.5 text-[11px] text-[#6B746D]">
        <Info className="w-3.5 h-3.5 shrink-0 text-[#6B746D]" />
        <span>Forecasts are estimates based on available historical arrivals and APMC mandi signals.</span>
      </div>
    </Card>
  );
};

export default MarketSnapshotChart;
