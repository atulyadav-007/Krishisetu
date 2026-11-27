'use client';

import React from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Sprout, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { formatWeight, formatRate } from '@/utils/formatters';

export default function BuyerProducePage() {
  const listings = [
    { id: 'prod-001', farmer: 'Ramesh Kumar', crop: 'Tomato', variety: 'Hybrid Vaishali', qty: 2000, grade: 'Grade A', loc: 'Chandwad, Nashik', asking: 28.5, dist: '19 km' },
    { id: 'lot-fpo-01', farmer: 'Nashik Collective FPO', crop: 'Onion', variety: 'Garwa Red', qty: 15000, grade: 'Grade A', loc: 'Pimpalgaon Hub', asking: 22.0, dist: '32 km' },
    { id: 'prod-002', farmer: 'Suresh Dhumal', crop: 'Tomato', variety: 'Local Desi', qty: 1200, grade: 'Grade A', loc: 'Dindori', asking: 28.0, dist: '22 km' },
    { id: 'lot-fpo-02', farmer: 'Nashik Collective FPO', crop: 'Tomato', variety: 'Processing Grade', qty: 25000, grade: 'Grade B', loc: 'Chandwad Yard', asking: 27.5, dist: '28 km' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          Incoming Harvest Listings from Farmers & FPOs
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Verified lots available for direct farmgate purchase within Maharashtra clusters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listings.map((item) => (
          <Card key={item.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between pb-3 mb-3 border-b border-[#E5E7E2]">
                <div>
                  <h3 className="text-base font-bold text-[#17231D]">{item.crop}</h3>
                  <p className="text-xs text-[#6B746D]">{item.variety} • Producer: <strong>{item.farmer}</strong></p>
                </div>
                <Badge variant="success" size="sm">{item.grade}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div className="bg-[#FAFAF7] p-2 rounded border border-[#E5E7E2]">
                  <span className="text-[#6B746D] block">Available Volume</span>
                  <span className="font-extrabold text-[#17231D]">{formatWeight(item.qty)}</span>
                </div>
                <div className="bg-[#FAFAF7] p-2 rounded border border-[#E5E7E2]">
                  <span className="text-[#6B746D] block">Asking Price</span>
                  <span className="font-extrabold text-[#1F6B45]">{formatRate(item.asking)}</span>
                </div>
              </div>

              <p className="text-xs text-[#4A534D] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#1F6B45]" />
                {item.loc} ({item.dist} away)
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5E7E2] flex justify-end">
              <Link href="/buyer/offers">
                <Button variant="primary" size="sm" icon={<Send className="w-3.5 h-3.5" />}>
                  Send Commercial Offer
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
