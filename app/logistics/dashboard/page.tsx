'use client';

import React, { useState } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import MetricCard from '@/components/dashboard/MetricCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import {
  Truck,
  Calendar,
  CheckCircle2,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { formatINR, formatWeight } from '@/utils/formatters';

export default function LogisticsDashboard() {
  const [requests, setRequests] = useState([
    {
      id: 'REQ-LOG-01',
      farmer: 'Ramesh Kumar',
      pickupLocation: 'Dugaon Farm, Chandwad, Nashik',
      dropLocation: 'Agro Foods Processing Center, Ambad MIDC',
      crop: 'Tomato (Grade A)',
      qty: 2000,
      pickupTime: 'Tomorrow, 08:00 AM',
      fee: 2100,
      status: 'Active Assignment',
    },
    {
      id: 'REQ-LOG-02',
      farmer: 'Kailash Patil',
      pickupLocation: 'Lasalgaon Road, Niphad',
      dropLocation: 'Vashi APMC Terminal Yard',
      crop: 'Onion (Garwa)',
      qty: 3500,
      pickupTime: 'Tomorrow, 11:30 AM',
      fee: 6400,
      status: 'Pending Acceptance',
    },
    {
      id: 'REQ-LOG-03',
      farmer: 'Sahyadri Consortium',
      pickupLocation: 'Mohadi, Dindori',
      dropLocation: 'JNPT Cold Port Gate 2',
      crop: 'Grapes (Export Spec)',
      qty: 4000,
      pickupTime: '8 Sep, 06:00 AM',
      fee: 8500,
      status: 'Pending Acceptance',
    },
  ]);

  const handleAction = (id: string, action: 'accept' | 'reject') => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: action === 'accept' ? 'Dispatched' : 'Rejected' }
          : r
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              Mahadev Transport & Agro Carriers
            </h1>
            <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              Licensed Rural Carrier
            </Badge>
          </div>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Fleet Dispatch Center • 12 Active Rural Vehicles • Nashik District Corridor
          </p>
        </div>

        <Badge variant="neutral" size="md">
          Driver App Sync: Active
        </Badge>
      </div>

      {/* 4 Logistics Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Available Requests"
          value="3 Orders"
          subtext="Nearby farmgate pickups"
          icon={Truck}
        />
        <MetricCard
          label="Today's Pickups"
          value="4 Dispatches"
          subtext="8,500 kg scheduled"
          icon={Calendar}
          highlight
        />
        <MetricCard
          label="Active Deliveries"
          value="2 In-Transit"
          subtext="Real-time GPS tracking active"
          icon={Clock}
        />
        <MetricCard
          label="Completed This Week"
          value="18 Trips"
          subtext="₹41,200 freight realized"
          icon={CheckCircle2}
        />
      </div>

      {/* Dispatch Requests Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#17231D]">
          Farmgate Transit Requests & Dispatch Orders
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {requests.map((r) => (
            <Card key={r.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between pb-3 mb-3 border-b border-[#E5E7E2]">
                  <span className="text-xs font-mono font-bold text-[#1F6B45]">{r.id}</span>
                  <Badge
                    variant={r.status.includes('Active') || r.status === 'Dispatched' ? 'success' : 'warning'}
                    size="sm"
                  >
                    {r.status}
                  </Badge>
                </div>

                <h4 className="text-base font-bold text-[#17231D]">{r.crop}</h4>
                <p className="text-xs text-[#6B746D]">Producer: <strong>{r.farmer}</strong> • Volume: {formatWeight(r.qty)}</p>

                <div className="mt-3 p-3 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-2 text-xs">
                  <div>
                    <span className="text-[#6B746D] block text-[11px]">Farmgate Pickup:</span>
                    <span className="font-semibold text-[#17231D]">{r.pickupLocation}</span>
                  </div>
                  <div>
                    <span className="text-[#6B746D] block text-[11px]">Factory / Yard Drop:</span>
                    <span className="font-semibold text-[#17231D]">{r.dropLocation}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-[#E5E7E2]">
                    <span className="text-[#6B746D]">Pickup Time:</span>
                    <span className="font-bold text-[#1F6B45]">{r.pickupTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B746D]">Agreed Freight Fee:</span>
                    <span className="font-extrabold text-sm text-[#164A32]">{formatINR(r.fee)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5E7E2] flex items-center justify-between gap-2">
                {r.status === 'Pending Acceptance' ? (
                  <>
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleAction(r.id, 'accept')}
                    >
                      Accept
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleAction(r.id, 'reject')}
                    >
                      Reject
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" size="sm" className="w-full">
                    Update Driver Milestone
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
