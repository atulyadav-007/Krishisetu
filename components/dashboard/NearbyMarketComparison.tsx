'use client';

import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { mockNearbyMarkets } from '@/data/mockData';
import { formatINR, formatRate, formatDistance } from '@/utils/formatters';
import { CheckCircle2, TrendingUp, Minus } from 'lucide-react';

export const NearbyMarketComparison: React.FC = () => {
  return (
    <Card noPadding className="overflow-hidden">
      <div className="p-5 border-b border-[#E5E7E2] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[#17231D] tracking-tight">
            Nearby Mandi Comparison
          </h3>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Demonstrating why highest gross price (Market C ₹30/kg) is NOT highest net profit!
          </p>
        </div>
        <Badge variant="warning" size="sm">
          Calculated for 2,000 kg Tomato Lot
        </Badge>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold tracking-wider border-b border-[#E5E7E2]">
            <tr>
              <th className="py-3 px-4">Market / Mandi</th>
              <th className="py-3 px-4">Distance</th>
              <th className="py-3 px-4">Current Price</th>
              <th className="py-3 px-4">Est. Transport</th>
              <th className="py-3 px-4">Net Return</th>
              <th className="py-3 px-4">Trend</th>
              <th className="py-3 px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7E2]">
            {mockNearbyMarkets.map((market) => (
              <tr
                key={market.marketId}
                className={`transition-colors ${
                  market.isRecommended
                    ? 'bg-[#E8F2EC]/40 font-medium'
                    : 'hover:bg-[#FAFAF7]'
                }`}
              >
                <td className="py-3.5 px-4 font-bold text-[#17231D]">
                  <div className="flex items-center gap-1.5">
                    <span>{market.marketName}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#4A534D]">
                  {formatDistance(market.distanceKm)}
                </td>
                <td className="py-3.5 px-4 font-bold text-[#17231D]">
                  {formatRate(market.currentPricePerKg)}
                </td>
                <td className="py-3.5 px-4 text-[#B94A48] font-medium">
                  - {formatINR(market.estimatedTransportCost)}
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`font-extrabold text-sm ${
                      market.isRecommended ? 'text-[#164A32]' : 'text-[#17231D]'
                    }`}
                  >
                    {formatINR(market.estimatedNetReturn)}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="flex items-center gap-1 text-xs">
                    {market.trend === 'Rising' ? (
                      <TrendingUp className="w-3.5 h-3.5 text-[#1F6B45]" />
                    ) : (
                      <Minus className="w-3.5 h-3.5 text-[#6B746D]" />
                    )}
                    <span
                      className={
                        market.trend === 'Rising'
                          ? 'text-[#1F6B45] font-semibold'
                          : 'text-[#6B746D]'
                      }
                    >
                      {market.trend}
                    </span>
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  {market.isRecommended ? (
                    <Badge variant="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                      Recommended
                    </Badge>
                  ) : (
                    <span className="text-[11px] text-[#6B746D]">Alternative</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 bg-[#F7F5EF] border-t border-[#E5E7E2] text-xs text-[#4A534D] flex items-center justify-between">
        <span>
          💡 <strong>Key Takeaway:</strong> Market B yields <strong>+₹1,000 more net profit</strong> than Market C despite Market C having a ₹2/kg higher headline price.
        </span>
      </div>
    </Card>
  );
};

export default NearbyMarketComparison;
