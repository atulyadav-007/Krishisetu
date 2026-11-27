'use client';

import React, { useState, useEffect } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceArea,
} from 'recharts';
import { AlertCircle, Info, TrendingUp } from 'lucide-react';
import { getTomatoPriceForecast } from '@/services/priceForecastService';

export const PriceForecastChart: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const forecast = getTomatoPriceForecast();

  const chartData = forecast.dataPoints.map((pt) => ({
    name: pt.dayLabel,
    actual: pt.actualPrice,
    forecast: pt.forecastPrice,
    min: pt.predictedMin,
    max: pt.predictedMax,
    isForecast: pt.isForecast,
  }));

  return (
    <Card>
      <CardHeader
        title="3-Day Mandi Price Trajectory & Forecast"
        subtitle="Historical arrivals extrapolated with seasonal supply models"
        action={
          <Badge variant="warning" size="sm" icon={<TrendingUp className="w-3 h-3" />}>
            Confidence: {forecast.confidence}
          </Badge>
        }
      />

      {/* Forecast Highlights Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl mb-4 text-xs">
        <div>
          <span className="text-[#6B746D] block font-medium">Expected 3-Day Range</span>
          <span className="text-lg font-extrabold text-[#1F6B45]">
            ₹{forecast.predictedShortTermRange.min} – ₹{forecast.predictedShortTermRange.max}
            <span className="text-xs font-normal text-[#6B746D]">/kg</span>
          </span>
        </div>
        <div>
          <span className="text-[#6B746D] block font-medium">Predicted Trajectory</span>
          <span className="text-lg font-extrabold text-[#17231D] flex items-center gap-1">
            Upward Drift (+2.8%)
            <TrendingUp className="w-4 h-4 text-[#1F6B45]" />
          </span>
        </div>
        <div>
          <span className="text-[#6B746D] block font-medium">Optimal Selling Window</span>
          <span className="text-lg font-extrabold text-[#C78A24]">Next 48–72 Hours</span>
        </div>
      </div>

      {/* Solid Line and Area Band Chart — NO GRADIENTS */}
      <div className="h-64 w-full">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7E2" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#6B746D', fontSize: 11 }}
                stroke="#E5E7E2"
                tickLine={false}
              />
              <YAxis
                domain={[22, 31]}
                tick={{ fill: '#6B746D', fontSize: 11 }}
                stroke="#E5E7E2"
                tickLine={false}
                tickFormatter={(v) => `₹${v}`}
              />
              <Tooltip
                formatter={(val: any, name: any) => [
                  `₹${Number(val ?? 0).toFixed(2)}/kg`,
                  name === 'actual'
                    ? 'Historical Spot'
                    : name === 'forecast'
                    ? 'Forecast Estimate'
                    : name,
                ]}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E5E7E2',
                  borderRadius: '8px',
                  fontSize: '12px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                }}
              />

              {/* Shaded Forecast Horizon Background (Days +1 to +3) */}
              <ReferenceArea
                x1="Today"
                x2="+3 Days"
                fill="#E8F2EC"
                fillOpacity={0.35}
                stroke="#1F6B45"
                strokeDasharray="3 3"
                strokeWidth={1}
              />

              {/* Solid Actual Price Line */}
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#17231D"
                strokeWidth={2.5}
                dot={{ fill: '#17231D', r: 3.5, strokeWidth: 0 }}
                name="actual"
              />

              {/* Solid Forecast Price Line */}
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#1F6B45"
                strokeWidth={2.5}
                strokeDasharray="4 4"
                dot={{ fill: '#1F6B45', r: 4, strokeWidth: 0 }}
                name="forecast"
              />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center bg-[#FAFAF7] rounded-lg text-xs text-[#6B746D]">
            Loading forecast chart...
          </div>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-[#E5E7E2] flex items-center justify-between text-[11px] text-[#6B746D]">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#C78A24] shrink-0" />
          <span>{forecast.disclaimer}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-3 h-0.5 bg-[#17231D] inline-block" /> Actual
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-0.5 bg-[#1F6B45] border-t border-dashed border-[#1F6B45] inline-block" /> Forecast
          </span>
        </div>
      </div>
    </Card>
  );
};

export default PriceForecastChart;
