'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Package, Truck, CheckCircle2, ArrowRight } from 'lucide-react';
import { formatINR, formatWeight } from '@/utils/formatters';
import Link from 'next/link';

export default function BuyerOrdersPage() {
  const orders = [
    { id: 'ORD-KS-00182', farmer: 'Ramesh Kumar', crop: 'Tomato', qty: 2000, value: 57500, status: 'In Transit', carrier: 'Mahadev Transport', eta: 'Today, 2:30 PM' },
    { id: 'ORD-KS-00140', farmer: 'Sahyadri Consortium', crop: 'Grapes', qty: 3200, value: 230400, status: 'Completed', carrier: 'Sahyadri Fleet', eta: 'Delivered' },
    { id: 'ORD-KS-00112', farmer: 'Suresh Dhumal', crop: 'Tomato', qty: 1200, value: 33840, status: 'Completed', carrier: 'Local Carrier', eta: 'Delivered' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          Procurement Fulfillment & Order Intake
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Live consignment dispatches, factory weighbridge intake, and escrow settlements.
        </p>
      </div>

      <div className="space-y-3">
        {orders.map((ord) => (
          <Card key={ord.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant={ord.status === 'Completed' ? 'success' : 'warning'} size="sm">
                  {ord.status}
                </Badge>
                <span className="text-xs font-mono font-bold text-[#1F6B45]">{ord.id}</span>
              </div>
              <h3 className="text-base font-bold text-[#17231D]">
                {ord.crop} — {formatWeight(ord.qty)} from {ord.farmer}
              </h3>
              <p className="text-xs text-[#6B746D] flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#1F6B45]" />
                <span>{ord.carrier}</span>
                <span>•</span>
                <span>ETA: <strong>{ord.eta}</strong></span>
              </p>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-center">
              <div className="text-right">
                <span className="text-[11px] text-[#6B746D] block">Escrow Amount</span>
                <span className="text-lg font-extrabold text-[#164A32]">{formatINR(ord.value)}</span>
              </div>

              {ord.status === 'In Transit' ? (
                <Link href="/farmer/delivery">
                  <Button variant="primary" size="sm">
                    Inspect Consignment
                  </Button>
                </Link>
              ) : (
                <Button variant="secondary" size="sm" disabled>
                  Archived
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
