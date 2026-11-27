'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Warehouse, ShieldCheck } from 'lucide-react';

export default function StorageProfilePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Cold Storage Facility Registration</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">WDRA License & Government subsidy compliance.</p>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7E2]">
          <div className="w-14 h-14 rounded-xl bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center font-bold text-xl border border-[#1F6B45]/20">
            <Warehouse className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#17231D]">Nashik District Cold Storage & Logistics Hub</h2>
            <p className="text-xs text-[#6B746D]">WDRA Registration #WDRA-MH-2019-08412 • Dindori Road</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">Certified Capacity</span>
            <span className="font-bold text-sm text-[#17231D]">2,500 Metric Tonnes</span>
          </div>
          <div className="p-3 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">NABARD Cold Chain Subsidy</span>
            <span className="font-bold text-sm text-[#1F6B45]">Active & Compliant</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
