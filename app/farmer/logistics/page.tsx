'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import DeliveryTracker from '@/components/logistics/DeliveryTracker';
import { useKrishiStore } from '@/services/mockDataStore';
import { mockLogisticsProviders } from '@/data/mockData';
import {
  Truck,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  Star,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';
import { formatINR, formatDistance } from '@/utils/formatters';

export default function LogisticsPage() {
  const router = useRouter();
  const { activeLogistics, bookLogistics } = useKrishiStore();
  const [selectedProviderId, setSelectedProviderId] = useState<string>('log-mahadev-transport');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBook = (providerId: string) => {
    bookLogistics(providerId);
    setBookingSuccess(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div className="flex items-center gap-3">
          <Link
            href="/farmer/deal/KS-2026-000182"
            className="p-1.5 rounded-lg border border-[#E5E7E2] hover:bg-[#F7F5EF] text-[#17231D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
              Logistics & Farmgate Dispatch
            </h1>
            <p className="text-xs text-[#6B746D] mt-0.5">
              Select verified rural carriers for Doorstep farmgate pickup to Agro Foods Ambad Center.
            </p>
          </div>
        </div>

        <Link href="/farmer/delivery">
          <Button variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
            Proceed to Delivery & Quality
          </Button>
        </Link>
      </div>

      {/* If already booked, show live 5-step tracker */}
      {activeLogistics && <DeliveryTracker />}

      {/* Available Transport Carrier Options */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#17231D]">
              Verified Transport Carriers Nearby
            </h3>
            <p className="text-xs text-[#6B746D]">
              Carrier fees are deducted from gross settlement—no cash payments needed at loading dock.
            </p>
          </div>
          <Badge variant="success" size="sm">
            Transit Insurance Included
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockLogisticsProviders.map((carrier) => {
            const isSelected = activeLogistics?.providerId === carrier.id || selectedProviderId === carrier.id;
            return (
              <Card
                key={carrier.id}
                className={`flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'border-2 border-[#1F6B45] ring-1 ring-[#1F6B45]/20 bg-white'
                    : 'hover:border-[#1F6B45] bg-[#FAFAF7]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-bold text-[#1F6B45] bg-[#E8F2EC] px-2 py-0.5 rounded">
                      {formatDistance(carrier.distanceKm)}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-[#C78A24]">
                      <Star className="w-3.5 h-3.5 fill-[#C78A24]" />
                      <span>{carrier.rating}</span>
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-[#17231D]">{carrier.name}</h4>
                  <p className="text-xs text-[#6B746D] mt-0.5">{carrier.vehicleType}</p>

                  <div className="mt-4 p-3 bg-white border border-[#E5E7E2] rounded-lg space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#6B746D]">Freight Fee:</span>
                      <span className="font-extrabold text-sm text-[#17231D]">
                        {formatINR(carrier.priceEstimate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B746D]">Schedule:</span>
                      <span className="font-semibold text-[#164A32]">{carrier.pickupAvailability}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E5E7E2]">
                  {activeLogistics?.providerId === carrier.id ? (
                    <Button variant="soft" size="sm" className="w-full" disabled icon={<CheckCircle2 className="w-4 h-4" />}>
                      Currently Active
                    </Button>
                  ) : (
                    <Button
                      variant={isSelected ? 'primary' : 'secondary'}
                      size="sm"
                      className="w-full"
                      onClick={() => handleBook(carrier.id)}
                    >
                      Book Transport ({formatINR(carrier.priceEstimate)})
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
