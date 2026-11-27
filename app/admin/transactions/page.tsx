'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatINR, formatWeight, formatRate } from '@/utils/formatters';

export default function AdminTransactionsPage() {
  const allTx = [
    { id: 'KS-2026-000182', farmer: 'Ramesh Kumar', buyer: 'Agro Foods Pvt. Ltd.', crop: 'Tomato', qty: 2000, price: 28.75, net: 54900, status: 'Completed', date: '12 Sep 2026' },
    { id: 'KS-2026-000181', farmer: 'Nashik FPO', buyer: 'Deccan Agri Exports', crop: 'Onion', qty: 15000, price: 22.50, net: 320100, status: 'In Transit', date: '12 Sep 2026' },
    { id: 'KS-2026-000179', farmer: 'Kailash Patil', buyer: 'FreshMart Retail', crop: 'Onion', qty: 3500, price: 21.00, net: 71200, status: 'Completed', date: '11 Sep 2026' },
    { id: 'KS-2026-000140', farmer: 'Ramesh Kumar', buyer: 'Sahyadri Consortium', crop: 'Grapes', qty: 3200, price: 72.00, net: 224400, status: 'Completed', date: '28 Aug 2026' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Statewide Transaction Audit Ledger</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">4,820 transactions settled through Maharashtra Kisan Escrow system.</p>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Deal ID</th>
                <th className="py-3.5 px-4">Farmer / Origin</th>
                <th className="py-3.5 px-4">Buyer / Processor</th>
                <th className="py-3.5 px-4">Commodity</th>
                <th className="py-3.5 px-4">Quantity</th>
                <th className="py-3.5 px-4">Rate</th>
                <th className="py-3.5 px-4">Net Realized</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {allTx.map((t) => (
                <tr key={t.id} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">{t.id}</td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{t.farmer}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{t.buyer}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#1F6B45]">{t.crop}</td>
                  <td className="py-3.5 px-4">{formatWeight(t.qty)}</td>
                  <td className="py-3.5 px-4 font-bold">{formatRate(t.price)}</td>
                  <td className="py-3.5 px-4 font-extrabold text-sm text-[#164A32]">{formatINR(t.net)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Badge variant={t.status === 'Completed' ? 'success' : 'warning'} size="sm">
                      {t.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
