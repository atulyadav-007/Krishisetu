'use client';

import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockFPOLots } from '@/data/mockData';
import { formatWeight, formatINR } from '@/utils/formatters';
import { Package, Plus, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function FPOLotsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            FPO Aggregated Lots Management
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Pool farmgate harvests from individual member farmers into standard commercial container lots.
          </p>
        </div>

        <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
          + Create New Collective Lot
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockFPOLots.map((lot) => (
          <Card key={lot.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between pb-3 mb-3 border-b border-[#E5E7E2]">
                <span className="text-xs font-mono font-bold text-[#1F6B45]">{lot.id}</span>
                <Badge variant="success" size="sm">{lot.status.replace(/_/g, ' ')}</Badge>
              </div>

              <h3 className="text-lg font-bold text-[#17231D]">{lot.crop}</h3>
              <p className="text-xs text-[#6B746D]">{lot.variety}</p>

              <div className="mt-4 p-3 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B746D]">Total Pooled Weight:</span>
                  <span className="font-extrabold text-sm text-[#17231D]">{formatWeight(lot.totalQuantityKg)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B746D]">Member Producers:</span>
                  <span className="font-bold text-[#1F6B45]">{lot.contributingFarmersCount} Registered Farmers</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B746D]">Central Aggregation Hub:</span>
                  <span className="font-semibold text-[#17231D] truncate max-w-[160px]">{lot.hubLocation}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-[#E5E7E2]">
                  <span className="text-[#6B746D]">Target Reserve Bid:</span>
                  <span className="font-extrabold text-[#164A32]">₹{lot.targetPricePerKg}/kg</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-[#E5E7E2] flex items-center justify-between">
              <span className="text-xs font-bold text-[#164A32]">
                Est. Value: {formatINR(lot.totalQuantityKg * lot.targetPricePerKg)}
              </span>
              <Link href="/fpo/buyers">
                <Button variant="outline" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                  Match Buyers
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
