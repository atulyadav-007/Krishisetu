'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Truck, CheckCircle2 } from 'lucide-react';

export default function LogisticsVehiclesPage() {
  const fleet = [
    { vehicleNo: 'MH-15-EG-4412', model: 'Tata 407 (2.5 Ton)', driver: 'Sanjay Shinde', phone: '+91 98224 55910', status: 'In Transit (Chandwad)' },
    { vehicleNo: 'MH-15-BD-8831', model: 'Eicher Pro 2049 (3.0 Ton)', driver: 'Vikram Jadhav', phone: '+91 97650 44102', status: 'Available at Ambad Yard' },
    { vehicleNo: 'MH-15-AK-1109', model: 'Mahindra Bolero Maxi', driver: 'Pravin Pawar', phone: '+91 94231 99120', status: 'Available at Pimpalgaon' },
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Fleet Vehicles & Driver Management</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">Track active fleet locations, driver assignments, and fitness certificates.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {fleet.map((v) => (
          <Card key={v.vehicleNo} className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E7E2]">
              <span className="font-mono font-bold text-sm text-[#1F6B45]">{v.vehicleNo}</span>
              <Badge variant={v.status.includes('In Transit') ? 'warning' : 'success'} size="sm">
                {v.status.includes('In Transit') ? 'Dispatched' : 'Idle'}
              </Badge>
            </div>
            <h4 className="text-sm font-bold text-[#17231D]">{v.model}</h4>
            <div className="text-xs text-[#6B746D] space-y-1">
              <p>Driver: <strong className="text-[#17231D]">{v.driver}</strong></p>
              <p>Contact: {v.phone}</p>
              <p>Status: <strong className="text-[#164A32]">{v.status}</strong></p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
