'use client';

import React from 'react';
import Link from 'next/link';
import NegotiationChat from '@/components/buyer/NegotiationChat';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function FarmerNegotiationPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div className="flex items-center gap-3">
          <Link
            href="/farmer/recommendations"
            className="p-1.5 rounded-lg border border-[#E5E7E2] hover:bg-[#F7F5EF] text-[#17231D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
              Live Negotiation & Counter Offers
            </h1>
            <p className="text-xs text-[#6B746D] mt-0.5">
              Binding, secure in-app negotiation with Agro Foods Pvt. Ltd. (Procurement ID: #REQ-AF-991)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs bg-[#E8F2EC] text-[#164A32] px-3 py-1.5 rounded-lg font-medium border border-[#1F6B45]/20">
          <ShieldCheck className="w-4 h-4 text-[#1F6B45]" />
          <span>Legally binding terms under APMC Direct Purchase Rules 2026</span>
        </div>
      </div>

      <NegotiationChat />
    </div>
  );
}
