'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp, CheckCircle2, Search, Scale, Calculator, ArrowRight } from 'lucide-react';

interface AnalysisLoadingOverlayProps {
  onComplete?: () => void;
  cropName: string;
  quantityKg: number;
}

export const AnalysisLoadingOverlay: React.FC<AnalysisLoadingOverlayProps> = ({
  onComplete,
  cropName,
  quantityKg,
}) => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Analyzing nearby markets...',
      subtitle: 'Scanning 14 APMC Mandis across Nashik, Pune & Pimpalgaon.',
      icon: Search,
    },
    {
      title: 'Comparing buyer demand...',
      subtitle: 'Evaluating 1,280 verified food processors & export consortia.',
      icon: Scale,
    },
    {
      title: 'Calculating estimated net returns...',
      subtitle: 'Factoring in transport toll, diesel distance & crate handling costs.',
      icon: Calculator,
    },
    {
      title: 'Recommendations ready.',
      subtitle: 'Top match: Agro Foods Pvt. Ltd. (Score 92/100, Net ₹53,000).',
      icon: CheckCircle2,
    },
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(1), 900);
    const timer2 = setTimeout(() => setCurrentStep(2), 1900);
    const timer3 = setTimeout(() => setCurrentStep(3), 2900);
    const timer4 = setTimeout(() => {
      if (onComplete) {
        onComplete();
      } else {
        router.push('/farmer/recommendations');
      }
    }, 3800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete, router]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17231D]/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E5E7E2] shadow-xl p-6 sm:p-8 text-center">
        {/* Header */}
        <div className="w-14 h-14 bg-[#E8F2EC] text-[#1F6B45] rounded-xl flex items-center justify-center mx-auto mb-4 border border-[#1F6B45]/20">
          <TrendingUp className="w-7 h-7 text-[#1F6B45]" />
        </div>

        <h3 className="text-xl font-extrabold text-[#17231D] tracking-tight">
          Market Intelligence Engine
        </h3>
        <p className="text-xs text-[#6B746D] mt-1 mb-6">
          Optimizing net realizations for {quantityKg.toLocaleString('en-IN')} kg of {cropName}
        </p>

        {/* Step Progression List */}
        <div className="space-y-3.5 text-left mb-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div
                key={step.title}
                className={`p-3 rounded-xl border transition-all duration-200 flex items-start gap-3 ${
                  isCurrent
                    ? 'bg-[#E8F2EC]/60 border-[#1F6B45]'
                    : isCompleted
                    ? 'bg-[#FAFAF7] border-[#E5E7E2]'
                    : 'opacity-40 border-transparent'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    isCompleted
                      ? 'bg-[#1F6B45] text-white'
                      : isCurrent
                      ? 'bg-[#1F6B45] text-white animate-spin'
                      : 'bg-[#E5E7E2] text-[#6B746D]'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : isCurrent ? (
                    <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                  ) : (
                    idx + 1
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs font-bold leading-tight ${
                      isCurrent || isCompleted ? 'text-[#17231D]' : 'text-[#6B746D]'
                    }`}
                  >
                    {step.title}
                  </p>
                  {(isCurrent || isCompleted) && (
                    <p className="text-[11px] text-[#6B746D] mt-0.5 leading-tight">
                      {step.subtitle}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Bar (Solid color) */}
        <div className="w-full bg-[#E5E7E2] h-2 rounded-full overflow-hidden">
          <div
            className="bg-[#1F6B45] h-full transition-all duration-500 rounded-full"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default AnalysisLoadingOverlay;
