'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Truck, ShieldCheck, MapPin, Phone } from 'lucide-react';

export default function LogisticsProfilePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Carrier Registration & Credentials</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">Commercial transport license verified by Maharashtra RTO & MSAMB.</p>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7E2]">
          <div className="w-14 h-14 rounded-xl bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center font-bold text-xl border border-[#1F6B45]/20">
            <Truck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-[#17231D]">Mahadev Transport & Agro Carriers</h2>
              <Badge variant="success" size="sm">Verified Carrier</Badge>
            </div>
            <p className="text-xs text-[#6B746D]">License #MH-RTO-NSK-2021-9924 • Goods Carriage Permit</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">Fleet Size</span>
            <span className="font-bold text-sm text-[#17231D]">12 Commercial Vehicles</span>
          </div>
          <div className="p-3 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
            <span className="text-[#6B746D] block">Insurance Coverage</span>
            <span className="font-bold text-sm text-[#1F6B45]">Comprehensive Transit Covered</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
