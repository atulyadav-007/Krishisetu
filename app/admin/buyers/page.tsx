'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function AdminBuyersPage() {
  const buyers = [
    { id: 'BYR-01', name: 'Agro Foods Pvt. Ltd.', type: 'Food Processor', gstin: '27AABCA4918Q1ZT', location: 'Ambad MIDC, Nashik', rating: 4.8, deals: 342, status: 'Verified' },
    { id: 'BYR-02', name: 'FreshMart Retail Chain', type: 'Modern Retailer', gstin: '27BBCDE1092P1ZX', location: 'Satpur MIDC, Nashik', rating: 4.6, deals: 218, status: 'Verified' },
    { id: 'BYR-03', name: 'Sahyadri Consortium Exports', type: 'Exporter', gstin: '27CCDEF4418R1ZY', location: 'Mohadi, Dindori', rating: 4.9, deals: 412, status: 'Verified' },
    { id: 'BYR-04', name: 'Green Foods Processing Hub', type: 'Food Processor', gstin: '27DDEFG9912S1ZW', location: 'Sinnar, Nashik', rating: 4.5, deals: 184, status: 'Verified' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Statewide Verified Buyer Registry</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">1,280 commercial food processors, modern retailers & exporters licensed under APMC Direct Purchase.</p>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Entity ID</th>
                <th className="py-3.5 px-4">Company Name</th>
                <th className="py-3.5 px-4">Buyer Type</th>
                <th className="py-3.5 px-4">GSTIN</th>
                <th className="py-3.5 px-4">Headquarters</th>
                <th className="py-3.5 px-4">Reliability Rating</th>
                <th className="py-3.5 px-4 text-right">Licence Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {buyers.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">{b.id}</td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{b.name}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{b.type}</td>
                  <td className="py-3.5 px-4 font-mono">{b.gstin}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{b.location}</td>
                  <td className="py-3.5 px-4 font-bold text-[#C78A24]">★ {b.rating} ({b.deals} Deals)</td>
                  <td className="py-3.5 px-4 text-right">
                    <Badge variant="success" size="sm">{b.status}</Badge>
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
