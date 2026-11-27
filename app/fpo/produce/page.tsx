'use client';

import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Sprout, Plus, UserCheck } from 'lucide-react';
import { formatWeight } from '@/utils/formatters';

export default function FPOProducePage() {
  const memberListings = [
    { farmer: 'Ramesh Kumar', village: 'Dugaon', crop: 'Tomato', qty: 2000, grade: 'Grade A', status: 'Allocated to Lot 02' },
    { farmer: 'Kailash Patil', village: 'Chandwad', crop: 'Onion', qty: 3500, grade: 'Grade A', status: 'Allocated to Lot 01' },
    { farmer: 'Suresh Dhumal', village: 'Niphad', crop: 'Onion', qty: 4200, grade: 'Grade A', status: 'Allocated to Lot 01' },
    { farmer: 'Anand Shinde', village: 'Pimpalgaon', crop: 'Tomato', qty: 1800, grade: 'Grade B', status: 'Allocated to Lot 02' },
    { farmer: 'Bhausaheb Jadhav', village: 'Yeola', crop: 'Soybean', qty: 5000, grade: 'Grade A', status: 'Allocated to Lot 03' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Member Farmer Produce Intakes
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Individual member declarations awaiting collective pooling and central quality grading.
          </p>
        </div>
        <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
          + Register Member Harvest
        </Button>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold tracking-wider border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Member Farmer</th>
                <th className="py-3.5 px-4">Village</th>
                <th className="py-3.5 px-4">Commodity</th>
                <th className="py-3.5 px-4">Quantity</th>
                <th className="py-3.5 px-4">Grade</th>
                <th className="py-3.5 px-4 text-right">Aggregation Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {memberListings.map((item, idx) => (
                <tr key={idx} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{item.farmer}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{item.village}</td>
                  <td className="py-3.5 px-4 font-bold text-[#1F6B45]">{item.crop}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#17231D]">{formatWeight(item.qty)}</td>
                  <td className="py-3.5 px-4">{item.grade}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Badge variant="success" size="sm">{item.status}</Badge>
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
