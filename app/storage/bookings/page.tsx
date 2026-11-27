'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatWeight, formatINR } from '@/utils/formatters';

export default function StorageBookingsPage() {
  const bookings = [
    { id: 'SB-2026-041', farmer: 'Ramesh Kumar', crop: 'Tomato (Grade A)', qty: 2000, days: 14, cost: 22400, chamber: 'Chamber A', status: 'Active' },
    { id: 'SB-2026-039', farmer: 'Kailash Patil', crop: 'Onion (Garwa)', qty: 8000, days: 30, cost: 156000, chamber: 'Dry Warehouse B', status: 'Active' },
    { id: 'SB-2026-022', farmer: 'Sahyadri Farms', crop: 'Grapes', qty: 5000, days: 21, cost: 115500, chamber: 'CA Room C', status: 'Dispatched' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Farmer Storage Reservation Records</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">Active warehouse receipts and climate-controlled reservations.</p>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Booking ID</th>
                <th className="py-3.5 px-4">Farmer / Entity</th>
                <th className="py-3.5 px-4">Commodity</th>
                <th className="py-3.5 px-4">Stored Weight</th>
                <th className="py-3.5 px-4">Assigned Chamber</th>
                <th className="py-3.5 px-4">Duration</th>
                <th className="py-3.5 px-4">Total Fee</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">{b.id}</td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{b.farmer}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{b.crop}</td>
                  <td className="py-3.5 px-4 font-semibold">{formatWeight(b.qty)}</td>
                  <td className="py-3.5 px-4 font-medium text-[#1F6B45]">{b.chamber}</td>
                  <td className="py-3.5 px-4">{b.days} Days</td>
                  <td className="py-3.5 px-4 font-extrabold text-sm text-[#164A32]">{formatINR(b.cost)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Badge variant={b.status === 'Active' ? 'success' : 'neutral'} size="sm">{b.status}</Badge>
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
