import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import { RecommendationScoreBreakdown as BreakdownType } from '@/types';

interface ScoreBreakdownProps {
  overallScore: number;
  breakdown: BreakdownType;
  buyerName: string;
}

export const RecommendationScoreBreakdown: React.FC<ScoreBreakdownProps> = ({
  overallScore,
  breakdown,
  buyerName,
}) => {
  const factors = [
    {
      label: 'Price Competitiveness',
      value: breakdown.priceCompetitiveness,
      desc: 'Offered ₹28.75/kg is in the 94th percentile of regional arrivals.',
    },
    {
      label: 'Distance & Logistics Efficiency',
      value: breakdown.distanceEfficiency,
      desc: '19 km transit distance minimizes perishability and diesel cost.',
    },
    {
      label: 'Market Demand Intensity',
      value: breakdown.demandIntensity,
      desc: 'High procurement quota for immediate food processing runs.',
    },
    {
      label: 'Buyer Reliability & Escrow',
      value: breakdown.buyerReliability,
      desc: '98% on-time payment track record across 342 completed trades.',
    },
    {
      label: 'Quantity Match',
      value: breakdown.quantityMatch,
      desc: '100% absorption of 2,000 kg in a single dispatch lot.',
    },
  ];

  return (
    <Card>
      <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-[#E5E7E2]">
        <div>
          <h3 className="text-base font-bold text-[#17231D] tracking-tight">
            Opportunity Intelligence Score
          </h3>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Objective algorithmic evaluation for {buyerName}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-baseline gap-1 justify-end">
            <span className="text-3xl font-extrabold text-[#1F6B45] font-sans">
              {overallScore}
            </span>
            <span className="text-xs font-semibold text-[#6B746D]">/100</span>
          </div>
          <span className="text-[11px] font-bold text-[#164A32] bg-[#E8F2EC] px-2 py-0.5 rounded">
            Rank #1 (Highest Return)
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {factors.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#17231D]">{item.label}</span>
              <span className="font-bold text-[#1F6B45]">{item.value}%</span>
            </div>

            {/* Crisp solid progress bar - NO GRADIENTS */}
            <div className="w-full bg-[#E5E7E2] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#1F6B45] h-full rounded-full transition-all duration-300"
                style={{ width: `${item.value}%` }}
              />
            </div>

            <p className="text-[11px] text-[#6B746D]">{item.desc}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecommendationScoreBreakdown;
