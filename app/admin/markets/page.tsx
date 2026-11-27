'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatRate } from '@/utils/formatters';

export default function AdminMarketsPage() {
  const mandis = [
    { name: 'Lasalgaon APMC', dist: 'Nashik', arrivals: '1,450 T', modal: 21.5, status: 'Active Trading' },
    { name: 'Pimpalgaon Baswant APMC', dist: 'Nashik', arrivals: '210 T', modal: 28.0, status: 'Active Trading' },
    { name: 'Pune Gultekdi Market Yard', dist: 'Pune', arrivals: '320 T', modal: 30.0, status: 'Active Trading' },
    { name: 'Vashi Terminal Market', dist: 'Navi Mumbai', arrivals: '480 T', modal: 31.5, status: 'Active Trading' },
    { name: 'Sangli APMC', dist: 'Sangli', arrivals: '620 T', modal: 44.0, status: 'Active Trading' },
    { name: 'Nagpur Kalamna APMC', dist: 'Nagpur', arrivals: '290 T', modal: 42.0, status: 'Active Trading' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Maharashtra APMC Mandi Surveillance</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">Government oversight of daily auction arrivals and price discovery.</p>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Mandi APMC</th>
                <th className="py-3.5 px-4">District</th>
                <th className="py-3.5 px-4">Daily Volume</th>
                <th className="py-3.5 px-4">Today Modal Price</th>
                <th className="py-3.5 px-4 text-right">Surveillance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {mandis.map((m) => (
                <tr key={m.name} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{m.name}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{m.dist}</td>
                  <td className="py-3.5 px-4 font-semibold">{m.arrivals}</td>
                  <td className="py-3.5 px-4 font-extrabold text-sm text-[#1F6B45]">{formatRate(m.modal)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Badge variant="success" size="sm">{m.status}</Badge>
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
