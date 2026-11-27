'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function AdminFarmersPage() {
  const farmers = [
    { id: 'FMR-001', name: 'Ramesh Kumar', district: 'Nashik', village: 'Dugaon, Chandwad', land: '4.5 Acres', kcc: 'KCC-MH-NSK-2024-8841', status: 'KYC Verified' },
    { id: 'FMR-002', name: 'Kailash Patil', district: 'Nashik', village: 'Niphad', land: '6.0 Acres', kcc: 'KCC-MH-NSK-2023-1102', status: 'KYC Verified' },
    { id: 'FMR-003', name: 'Suresh Dhumal', district: 'Nashik', village: 'Dindori', land: '3.2 Acres', kcc: 'KCC-MH-NSK-2024-4419', status: 'KYC Verified' },
    { id: 'FMR-004', name: 'Anand Shinde', district: 'Pune', village: 'Khed', land: '5.0 Acres', kcc: 'KCC-MH-PUN-2022-9012', status: 'KYC Verified' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Statewide Registered Farmer Directory</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">24,520 Aadhaar e-KYC verified agricultural producers in Maharashtra.</p>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Farmer ID</th>
                <th className="py-3.5 px-4">Farmer Name</th>
                <th className="py-3.5 px-4">District</th>
                <th className="py-3.5 px-4">Village</th>
                <th className="py-3.5 px-4">Landholding</th>
                <th className="py-3.5 px-4">KCC Number</th>
                <th className="py-3.5 px-4 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {farmers.map((f) => (
                <tr key={f.id} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">{f.id}</td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">{f.name}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{f.district}</td>
                  <td className="py-3.5 px-4 text-[#4A534D]">{f.village}</td>
                  <td className="py-3.5 px-4 font-semibold">{f.land}</td>
                  <td className="py-3.5 px-4 font-mono">{f.kcc}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Badge variant="success" size="sm">{f.status}</Badge>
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
