'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Warehouse, ShieldCheck } from 'lucide-react';

export default function StorageFacilitiesPage() {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D]">Cold Chain Facilities & Rooms</h1>
        <p className="text-xs text-[#6B746D] mt-0.5">Real-time IoT temperature sensors, relative humidity, and WDRA conformity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-[#E5E7E2]">
            <h3 className="font-bold text-base">Chamber 1 (Tomato & Veg)</h3>
            <Badge variant="success" size="sm">Optimal: 6.2°C</Badge>
          </div>
          <div className="text-xs space-y-1 text-[#4A534D]">
            <p>Target Temp: 4.0°C – 8.0°C • Current: <strong>6.2°C</strong></p>
            <p>Relative Humidity: <strong>88% RH</strong></p>
            <p>Capacity: <strong>800 Tonnes (610 Tonnes occupied)</strong></p>
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-[#E5E7E2]">
            <h3 className="font-bold text-base">Chamber 2 (Onion Ventilated)</h3>
            <Badge variant="success" size="sm">Optimal: 22.0°C</Badge>
          </div>
          <div className="text-xs space-y-1 text-[#4A534D]">
            <p>Target Temp: Ambient Dehumidified • Current: <strong>22.0°C</strong></p>
            <p>Relative Humidity: <strong>65% RH</strong></p>
            <p>Capacity: <strong>1,200 Tonnes (780 Tonnes occupied)</strong></p>
          </div>
        </Card>
      </div>
    </div>
  );
}
