'use client';

import React from 'react';
import ProduceWizard from '@/components/produce/ProduceWizard';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewProducePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-[#E5E7E2]">
        <Link
          href="/farmer/produce"
          className="p-1.5 rounded-lg border border-[#E5E7E2] hover:bg-[#F7F5EF] text-[#17231D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Register Produce Listing
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Step-by-step produce registration for algorithmic market intelligence and direct buyer matching.
          </p>
        </div>
      </div>

      <ProduceWizard />
    </div>
  );
}
