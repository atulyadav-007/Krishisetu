'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { formatINR, formatWeight } from '@/utils/formatters';

export default function LogisticsRequestsPage() {
  const requests = [
    { id: 'LR-101', farmer: 'Ramesh Kumar', route: 'Chandwad ➔ Ambad MIDC', crop: 'Tomato', qty: 2000, fee: 2100, time: 'Tomorrow, 08:00 AM', status: 'Assigned' },
    { id: 'LR-102', farmer: 'Kailash Patil', route: 'Niphad ➔ Vashi Terminal', crop: 'Onion', qty: 3500, fee: 6400, time: 'Tomorrow, 11:30 AM', status: 'Pending' },
    { id: 'LR-103', farmer: 'Sahyadri Farms', route: 'Dindori ➔ JNPT Mumbai', crop: 'Grapes', qty: 4000, fee: 8500, time: '8 Sep, 06:00 AM', status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">All Transportation Dispatch Requests</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">Manage driver allocations, route assignments, and pickup confirmations.</p>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Request ID</th>
                <th className="py-3.5 px-4">Farmer / Origin</th>
                <th className="py-3.5 px-4">Transit Route</th>
                <th className="py-3.5 px-4">Commodity</th>
                <th className="py-3.5 px-4">Weight</th>
                <th className="py-3.5 px-4">Agreed Freight</th>
                <th className="py-3.5 px-4">Pickup Time</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {requests.map((r) => (
                <tr key={r.id} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">{r.id}</td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{r.farmer}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{r.route}</td>
                  <td className="py-3.5 px-4 text-[#1F6B45]">{r.crop}</td>
                  <td className="py-3.5 px-4 font-semibold">{formatWeight(r.qty)}</td>
                  <td className="py-3.5 px-4 font-extrabold text-[#164A32]">{formatINR(r.fee)}</td>
                  <td className="py-3.5 px-4 text-[#6B746D]">{r.time}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Button variant={r.status === 'Assigned' ? 'outline' : 'primary'} size="sm">
                      {r.status === 'Assigned' ? 'View Driver' : 'Assign Vehicle'}
                    </Button>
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
