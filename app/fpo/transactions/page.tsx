'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatINR, formatWeight } from '@/utils/formatters';

export default function FPOTransactionsPage() {
  const disbursements = [
    { id: 'DISB-2026-081', lot: 'Lot 01 (Onion)', buyer: 'Deccan Agri Exports', gross: 330000, fee: 9900, netToFarmers: 320100, farmersCount: 25, status: 'Disbursed' },
    { id: 'DISB-2026-074', lot: 'Lot 04 (Grapes)', buyer: 'Sahyadri Consortium', gross: 1240000, fee: 37200, netToFarmers: 1202800, farmersCount: 18, status: 'Disbursed' },
    { id: 'DISB-2026-069', lot: 'Lot 02 (Tomato)', buyer: 'FreshMart Chains', gross: 280000, fee: 8400, netToFarmers: 271600, farmersCount: 14, status: 'Processing' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          FPO Collective Sales & Member Disbursement Ledger
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Transparent ledger tracking institutional sales receipts and direct electronic member profit sharing.
        </p>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold tracking-wider border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Disbursement ID</th>
                <th className="py-3.5 px-4">Associated Lot</th>
                <th className="py-3.5 px-4">Purchasing Buyer</th>
                <th className="py-3.5 px-4">Gross Sale Value</th>
                <th className="py-3.5 px-4">FPO Operations (3%)</th>
                <th className="py-3.5 px-4">Net Member Share</th>
                <th className="py-3.5 px-4">Members</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {disbursements.map((d) => (
                <tr key={d.id} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">{d.id}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#17231D]">{d.lot}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{d.buyer}</td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{formatINR(d.gross)}</td>
                  <td className="py-3.5 px-4 text-[#B94A48]">- {formatINR(d.fee)}</td>
                  <td className="py-3.5 px-4 font-extrabold text-sm text-[#164A32]">{formatINR(d.netToFarmers)}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#1F6B45]">{d.farmersCount} Farmers</td>
                  <td className="py-3.5 px-4 text-right">
                    <Badge variant={d.status === 'Disbursed' ? 'success' : 'warning'} size="sm">
                      {d.status}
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
