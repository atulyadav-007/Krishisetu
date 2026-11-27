'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';
import { formatINR, formatRate } from '@/utils/formatters';
import Link from 'next/link';

export default function BuyerOffersPage() {
  const offers = [
    {
      id: 'OFF-01',
      farmer: 'Ramesh Kumar',
      crop: 'Tomato (2,000 kg)',
      yourOffer: 28.75,
      farmerCounter: 29.0,
      status: 'Negotiation Active',
      date: 'Today, 10:28 AM',
    },
    {
      id: 'OFF-02',
      farmer: 'Nashik Collective FPO',
      crop: 'Onion (15,000 kg)',
      yourOffer: 22.0,
      farmerCounter: 22.5,
      status: 'Pending Farmer Acceptance',
      date: 'Yesterday',
    },
    {
      id: 'OFF-03',
      farmer: 'Suresh Dhumal',
      crop: 'Tomato (1,200 kg)',
      yourOffer: 28.2,
      farmerCounter: null,
      status: 'Accepted & Deal Generated',
      date: '2 Sep 2026',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          Sent Offers & Active Price Negotiations
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Review counter-offers submitted by farmers and confirm binding purchase orders.
        </p>
      </div>

      <div className="space-y-3">
        {offers.map((o) => (
          <Card key={o.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="warning" size="sm">{o.status}</Badge>
                <span className="text-xs font-semibold text-[#6B746D]">{o.date}</span>
              </div>
              <h3 className="text-base font-bold text-[#17231D]">{o.farmer} • {o.crop}</h3>
              <div className="flex items-center gap-4 text-xs">
                <span>Your Bid: <strong className="text-[#1F6B45]">{formatRate(o.yourOffer)}</strong></span>
                {o.farmerCounter && (
                  <span>Farmer Counter: <strong className="text-[#C78A24]">{formatRate(o.farmerCounter)}</strong></span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <Link href="/farmer/negotiate">
                <Button variant="primary" size="sm" icon={<MessageSquare className="w-3.5 h-3.5" />}>
                  Open Negotiation Room
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
