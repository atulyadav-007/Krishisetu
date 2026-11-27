'use client';

import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Building2, ShieldCheck, Star, ArrowRight } from 'lucide-react';
import { formatRate } from '@/utils/formatters';

export default function FPOBuyersPage() {
  const bids = [
    {
      buyer: 'Deccan Agri Exports Hub',
      crop: 'Onion (15,000 kg Lot)',
      bidRate: 22.5,
      rating: 4.8,
      terms: 'Immediate Container Dispatch • Direct RTGS on weighment',
      status: 'Top Commercial Bid',
    },
    {
      buyer: 'Sahyadri Consortium Exports',
      crop: 'Soybean (42,500 kg Lot)',
      bidRate: 45.2,
      rating: 4.9,
      terms: 'Solvent extraction intake • T+1 payment escrow',
      status: 'Active Bid',
    },
    {
      buyer: 'Green Foods Processing Hub',
      crop: 'Tomato (25,000 kg Lot)',
      bidRate: 27.5,
      rating: 4.5,
      terms: 'Canning grade acceptable • Weekly bulk reconciliation',
      status: 'Active Bid',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          Institutional Buyer Matches for FPO Lots
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          High-volume commercial contracts matched against active aggregated produce lots.
        </p>
      </div>

      <div className="space-y-4">
        {bids.map((b) => (
          <Card key={b.buyer} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="success" size="sm">{b.status}</Badge>
                <span className="text-xs font-bold text-[#1F6B45]">{b.crop}</span>
              </div>
              <h3 className="text-base font-bold text-[#17231D] flex items-center gap-2">
                {b.buyer}
                <Badge variant="neutral" size="sm">★ {b.rating}</Badge>
              </h3>
              <p className="text-xs text-[#6B746D]">{b.terms}</p>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-center">
              <div className="text-right">
                <span className="text-[11px] text-[#6B746D] block">Offered Rate</span>
                <span className="text-xl font-extrabold text-[#1F6B45]">{formatRate(b.bidRate)}</span>
              </div>
              <Button variant="primary" size="sm">
                Accept Institutional Bid
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
