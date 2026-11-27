'use client';

import React, { useState } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import MetricCard from '@/components/dashboard/MetricCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import {
  Warehouse,
  CheckCircle2,
  Calendar,
  Layers,
  TrendingUp,
  Settings,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

export default function StorageDashboard() {
  const [facilities, setFacilities] = useState([
    { id: 'FAC-01', name: 'Cold Chamber A (Chilled Fruits & Veg)', type: 'Cold Storage', capacity: 800, available: 190, rate: 0.8, util: 76 },
    { id: 'FAC-02', name: 'Dry Ventilated Warehouse B', type: 'Dry Storage', capacity: 1200, available: 420, rate: 0.65, util: 65 },
    { id: 'FAC-03', name: 'Controlled Atmosphere Room C', type: 'Warehouse', capacity: 500, available: 120, rate: 1.1, util: 76 },
  ]);

  const [editModal, setEditModal] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
            Nashik District Cold Chain & Warehousing
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Facility Manager Portal • Temperature monitoring, capacity allocation & farmer bookings.
          </p>
        </div>

        <Badge variant="success" size="md">
          FSSAI & WDRA Registered
        </Badge>
      </div>

      {/* 4 Storage Top Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Storage Capacity"
          value="2,500 T"
          subtext="Across 3 climate controlled chambers"
          icon={Warehouse}
        />
        <MetricCard
          label="Available Capacity"
          value="730 Tonnes"
          subtext="Immediate intake ready"
          icon={Layers}
          highlight
        />
        <MetricCard
          label="Active Farmer Bookings"
          value="38 Lots"
          subtext="Tomato, Onion, Grapes, Pomegranate"
          icon={Calendar}
        />
        <MetricCard
          label="Overall Facility Utilization"
          value="70.8%"
          subtext="Optimal refrigeration efficiency"
          icon={TrendingUp}
        />
      </div>

      {/* Facility Chambers Cards */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#17231D]">
          Chambers & Storage Facilities
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilities.map((fac) => (
            <Card key={fac.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between pb-2 mb-2 border-b border-[#E5E7E2]">
                  <span className="text-[11px] font-bold text-[#1F6B45] bg-[#E8F2EC] px-2 py-0.5 rounded">
                    {fac.type}
                  </span>
                  <span className="text-xs font-bold text-[#17231D]">{fac.util}% Utilized</span>
                </div>

                <h4 className="text-base font-bold text-[#17231D]">{fac.name}</h4>

                <div className="mt-3 p-3 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Total Capacity:</span>
                    <span className="font-bold text-[#17231D]">{fac.capacity} Tonnes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Available Vacancy:</span>
                    <span className="font-extrabold text-[#1F6B45]">{fac.available} Tonnes</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-[#E5E7E2]">
                    <span className="text-[#6B746D]">Daily Rate:</span>
                    <span className="font-extrabold text-[#164A32]">₹{fac.rate.toFixed(2)}/kg/day</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5E7E2] grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditModal(fac.id)}
                >
                  Update Pricing
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setEditModal(fac.id)}
                >
                  View Bookings
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Pricing / Booking Modal */}
      {editModal && (
        <Modal
          isOpen={true}
          onClose={() => setEditModal(null)}
          title="Update Chamber Availability & Pricing"
          subtitle="Changes reflect instantly on Farmer Discovery Portal"
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Available Vacancy (Tonnes)</label>
              <input type="number" defaultValue={220} className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg" />
            </div>
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Daily Rate (₹/kg/day)</label>
              <input type="number" step="0.05" defaultValue={0.80} className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg" />
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setEditModal(null)}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={() => setEditModal(null)}>Save & Publish</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
