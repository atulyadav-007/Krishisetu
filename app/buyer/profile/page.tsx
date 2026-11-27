'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { mockBuyerUser } from '@/data/mockData';
import { Building2, ShieldCheck, MapPin, Star, Phone, Mail } from 'lucide-react';

export default function BuyerProfilePage() {
  const buyer = mockBuyerUser;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          Corporate Buyer Verification & Profile
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Verified corporate procurement credentials under MSAMB Direct Purchase Framework.
        </p>
      </div>

      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center font-extrabold text-2xl border border-[#1F6B45]/20">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-[#17231D]">{buyer.companyName}</h2>
                <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
                  GST Verified
                </Badge>
              </div>
              <p className="text-xs text-[#6B746D] flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#1F6B45]" />
                {buyer.location}, {buyer.district}, {buyer.state}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm font-bold text-[#C78A24] bg-[#FDF6E2] px-3 py-1.5 rounded-lg border border-[#C78A24]/20">
            <Star className="w-4 h-4 fill-[#C78A24]" />
            <span>4.8 / 5.0 (342 Deals)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
            <span className="text-[#6B746D]">GSTIN Identification</span>
            <span className="font-mono font-bold text-[#17231D] block">{buyer.gstin}</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold">Valid & Tax Compliant</span>
          </div>
          <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
            <span className="text-[#6B746D]">Procurement Type</span>
            <span className="font-bold text-[#17231D] block">{buyer.buyerType}</span>
            <span className="text-[11px] text-[#6B746D]">Puree & Paste Processing</span>
          </div>
          <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
            <span className="text-[#6B746D]">Payment Reliability</span>
            <span className="font-bold text-[#1F6B45] block">{buyer.paymentReliabilityPct}% Escrow Payout Rate</span>
            <span className="text-[11px] text-[#164A32]">Zero unresolved grievances</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
