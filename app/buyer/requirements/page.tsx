'use client';

import React from 'react';
import Link from 'next/link';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockBuyerRequirements } from '@/services/buyerMatchingService';
import { Plus, FileSpreadsheet, MapPin } from 'lucide-react';
import { formatWeight } from '@/utils/formatters';

export default function BuyerRequirementsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Procurement Demands & RFPs
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Active demand postings matched against regional harvest listings in Maharashtra.
          </p>
        </div>

        <Link href="/buyer/requirements/new">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
            + Post New Requirement
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockBuyerRequirements.map((req) => (
          <Card key={req.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between pb-3 mb-3 border-b border-[#E5E7E2]">
                <div>
                  <span className="text-xs font-mono font-bold text-[#1F6B45]">{req.id}</span>
                  <h3 className="text-base font-bold text-[#17231D] mt-1">{req.crop}</h3>
                </div>
                <Badge variant="success" size="sm">Active Demand</Badge>
              </div>

              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-[#FAFAF7] p-2 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block">Demand Quantity</span>
                    <span className="font-bold text-[#17231D]">{formatWeight(req.minQuantityKg)} – {formatWeight(req.maxQuantityKg)}</span>
                  </div>
                  <div className="bg-[#FAFAF7] p-2 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block">Price Band</span>
                    <span className="font-extrabold text-[#1F6B45]">₹{req.offeredPriceRange.min} – ₹{req.offeredPriceRange.max}/kg</span>
                  </div>
                </div>

                <div className="p-2.5 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Intake Hub:</span>
                    <span className="font-semibold text-[#17231D]">{req.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Radius:</span>
                    <span>Within {req.radiusKm} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Quality Spec:</span>
                    <span className="font-bold text-[#1F6B45]">{req.qualityGrade}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5E7E2] flex items-center justify-between">
              <span className="text-xs font-bold text-[#164A32]">
                {req.matchedListingsCount} Matched Farmer Lots
              </span>
              <Link href="/buyer/produce">
                <Button variant="outline" size="sm">
                  View Matched Lots
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
