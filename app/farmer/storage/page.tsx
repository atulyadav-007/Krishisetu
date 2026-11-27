'use client';

import React, { useState } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { mockStorageFacilities } from '@/data/mockData';
import { StorageFacility } from '@/types';
import {
  Warehouse,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Clock,
} from 'lucide-react';
import { formatINR, formatDistance } from '@/utils/formatters';

export default function StoragePage() {
  const [selectedFacility, setSelectedFacility] = useState<StorageFacility | null>(null);
  const [durationDays, setDurationDays] = useState<number>(14);
  const [quantityKg, setQuantityKg] = useState<number>(2000);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const activeFacility = selectedFacility || mockStorageFacilities[0];
  const dailyCost = quantityKg * activeFacility.dailyRatePerKg;
  const totalStorageCost = dailyCost * durationDays;

  // Expected price surge after 14 days storage
  const currentPrice = 28.0;
  const expectedFuturePrice = 33.5; // Expected post-harvest recovery
  const futureGross = quantityKg * expectedFuturePrice;
  const futureNetGain = futureGross - (quantityKg * currentPrice) - totalStorageCost;

  const handleBook = (facility: StorageFacility) => {
    setSelectedFacility(facility);
    setBookingConfirmed(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-[#E5E7E2]">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Cold Storage & Warehouse Linkages
          </h1>
          <Badge variant="neutral" size="sm">
            Optional Post-Harvest Preservation
          </Badge>
        </div>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Avoid distress sales during peak harvest gluts by storing produce at subsidized district cold chains.
        </p>
      </div>

      {/* Storage Cost & Opportunity Calculator */}
      <Card variant="highlight" className="p-6">
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#E5E7E2]">
          <TrendingUp className="w-4 h-4 text-[#1F6B45]" />
          <h3 className="text-sm font-bold text-[#17231D]">
            Preservation Economics & Future Selling Window
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs mb-4">
          <div>
            <label className="block text-[#6B746D] font-medium mb-1">Produce Quantity</label>
            <input
              type="number"
              value={quantityKg}
              onChange={(e) => setQuantityKg(parseInt(e.target.value) || 0)}
              className="w-full p-2 bg-white border border-[#E5E7E2] rounded-lg font-bold text-[#17231D]"
            />
          </div>

          <div>
            <label className="block text-[#6B746D] font-medium mb-1">Storage Duration (Days)</label>
            <input
              type="number"
              min="3"
              max="90"
              value={durationDays}
              onChange={(e) => setDurationDays(parseInt(e.target.value) || 0)}
              className="w-full p-2 bg-white border border-[#E5E7E2] rounded-lg font-bold text-[#17231D]"
            />
          </div>

          <div>
            <span className="text-[#6B746D] font-medium block mb-1">Daily Facility Cost</span>
            <span className="text-base font-extrabold text-[#17231D] block p-2 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
              {formatINR(dailyCost)} / day
            </span>
          </div>

          <div>
            <span className="text-[#6B746D] font-medium block mb-1">Total Preservation Cost</span>
            <span className="text-base font-extrabold text-[#B94A48] block p-2 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
              {formatINR(totalStorageCost)}
            </span>
          </div>
        </div>

        {/* Predictive Gain Banner */}
        <div className="p-3.5 bg-[#E8F2EC] rounded-xl border border-[#1F6B45]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-bold text-[#164A32]">
              Expected Future Selling Opportunity (After {durationDays} Days):
            </span>
            <p className="text-[#17231D] mt-0.5">
              Projected modal price recovery to <strong>₹33.50/kg</strong> (+₹5.50/kg gain). Net incremental return after storage fees: <strong className="text-[#164A32] font-extrabold">{formatINR(futureNetGain)}</strong>.
            </p>
          </div>

          <Badge variant="success" size="md">
            Positive Carry Trade
          </Badge>
        </div>
      </Card>

      {/* Facilities Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#17231D]">
          Available District Cold Storages & Warehouses
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockStorageFacilities.map((fac) => (
            <Card
              key={fac.id}
              className="flex flex-col justify-between hover:border-[#1F6B45] transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-[#E5E7E2]">
                  <div>
                    <span className="text-[10px] font-bold text-[#1F6B45] bg-[#E8F2EC] px-2 py-0.5 rounded">
                      {fac.facilityType}
                    </span>
                    <h4 className="text-sm font-bold text-[#17231D] mt-1">{fac.name}</h4>
                    <p className="text-xs text-[#6B746D] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#1F6B45]" />
                      {fac.location} ({formatDistance(fac.distanceKm)})
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg">
                    <div className="flex justify-between">
                      <span className="text-[#6B746D]">Daily Rate:</span>
                      <span className="font-extrabold text-[#1F6B45]">
                        ₹{fac.dailyRatePerKg.toFixed(2)}/kg/day
                      </span>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[#6B746D]">Available Capacity:</span>
                      <span className="font-bold text-[#17231D]">{fac.availableCapacityTonnes} Tonnes</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#4A534D]">
                    <strong>Climate Spec:</strong> {fac.temperatureRange}
                  </p>
                  <p className="text-[11px] text-[#4A534D]">
                    <strong>Suitable:</strong> {fac.suitableCrops.join(', ')}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5E7E2]">
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => handleBook(fac)}
                >
                  Book Storage Slot
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Booking Confirmation Dialog */}
      <Modal
        isOpen={bookingConfirmed}
        onClose={() => setBookingConfirmed(false)}
        title="Cold Storage Slot Reserved"
        subtitle={`Booking confirmed at ${activeFacility.name}`}
      >
        <div className="space-y-4 text-xs">
          <div className="p-3 bg-[#E8F2EC] text-[#164A32] rounded-xl font-medium">
            Your produce reservation has been transmitted to facility yard manager.
          </div>

          <div className="bg-[#FAFAF7] p-3 rounded-lg border border-[#E5E7E2] space-y-1.5">
            <div className="flex justify-between">
              <span>Commodity:</span>
              <span className="font-bold">Tomato (2,000 kg)</span>
            </div>
            <div className="flex justify-between">
              <span>Duration:</span>
              <span className="font-bold">{durationDays} Days</span>
            </div>
            <div className="flex justify-between">
              <span>Total Estimated Storage:</span>
              <span className="font-bold text-[#B94A48]">{formatINR(totalStorageCost)}</span>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setBookingConfirmed(false)}>
              Done
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
