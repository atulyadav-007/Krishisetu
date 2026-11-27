'use client';

import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useKrishiStore } from '@/services/mockDataStore';
import {
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

export const DeliveryTracker: React.FC = () => {
  const { activeLogistics, advanceLogisticsStep, confirmDeliveryByBuyer } = useKrishiStore();

  const steps = [
    { title: 'Transport Booked', desc: 'Consignment details transmitted to carrier', time: '10:45 AM' },
    { title: 'Vehicle Assigned', desc: 'Driver Sanjay Shinde (MH-15-EG-4412)', time: '11:15 AM' },
    { title: 'Pickup Completed', desc: 'Loaded 2,000 kg at Dugaon Farm gate', time: '01:30 PM' },
    { title: 'In Transit', desc: 'Dispatched via NH-848 towards Ambad MIDC', time: '02:00 PM' },
    { title: 'Delivered & Inspected', desc: 'Weighed at Agro Foods weighbridge (1,980 kg net)', time: '02:45 PM' },
  ];

  if (!activeLogistics) return null;

  const currentIdx = activeLogistics.currentMilestoneIndex;

  const handleSimulateNext = () => {
    advanceLogisticsStep();
    if (currentIdx === 3) {
      confirmDeliveryByBuyer();
    }
  };

  return (
    <Card className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#17231D]">
              Live Consignment Delivery Tracker
            </h3>
            <Badge
              variant={currentIdx === 4 ? 'success' : 'warning'}
              size="sm"
            >
              {currentIdx === 4 ? 'Delivered ✓' : 'Consignment Active'}
            </Badge>
          </div>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Consignment Tracking ID: <strong className="text-[#17231D]">TRK-MH15-88412</strong> • Deal: <strong>{activeLogistics.dealId}</strong>
          </p>
        </div>

        {/* Demo step advance button */}
        {currentIdx < 4 && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleSimulateNext}
            icon={<ChevronRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Simulate Next Milestone ({steps[currentIdx + 1]?.title})
          </Button>
        )}
      </div>

      {/* 5-Step Horizontal / Responsive Timeline */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentIdx;
            const isCurrent = idx === currentIdx;

            return (
              <div
                key={step.title}
                className={`p-3 rounded-xl border flex flex-col justify-between transition-all ${
                  isCurrent
                    ? 'bg-[#E8F2EC] border-[#1F6B45] ring-1 ring-[#1F6B45]'
                    : isCompleted
                    ? 'bg-white border-[#E5E7E2]'
                    : 'bg-[#FAFAF7] border-[#E5E7E2]/60 opacity-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                        isCompleted
                          ? 'bg-[#1F6B45] text-white'
                          : isCurrent
                          ? 'bg-[#1F6B45] text-white animate-pulse'
                          : 'bg-[#E5E7E2] text-[#6B746D]'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                    </span>
                    <span className="text-[10px] text-[#6B746D] font-medium">{step.time}</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#17231D] leading-snug">{step.title}</h4>
                  <p className="text-[11px] text-[#6B746D] mt-1 leading-tight">{step.desc}</p>
                </div>

                <div className="mt-2 pt-2 border-t border-[#E5E7E2]/50 text-[10px] font-semibold">
                  {isCompleted && <span className="text-[#1F6B45]">Completed</span>}
                  {isCurrent && <span className="text-[#164A32] font-bold">● Active Status</span>}
                  {!isCompleted && !isCurrent && <span className="text-[#6B746D]">Upcoming</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assigned Carrier Card */}
      <div className="bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <span className="text-[#6B746D] block font-medium">Assigned Transporter</span>
          <span className="font-bold text-[#17231D] text-sm">{activeLogistics.providerName}</span>
          <span className="text-[11px] text-[#1F6B45] block mt-0.5">Tata 407 (2.5T) • {activeLogistics.vehicleNo}</span>
        </div>

        <div>
          <span className="text-[#6B746D] block font-medium">Driver Contact</span>
          <span className="font-bold text-[#17231D] text-sm flex items-center gap-1.5 mt-0.5">
            <Phone className="w-3.5 h-3.5 text-[#1F6B45]" />
            {activeLogistics.driverName} ({activeLogistics.driverPhone})
          </span>
          <span className="text-[11px] text-[#6B746D] block mt-0.5">GPS Location Verified</span>
        </div>

        <div className="sm:text-right">
          <span className="text-[#6B746D] block font-medium">Fixed Agreed Freight</span>
          <span className="font-extrabold text-[#17231D] text-sm">
            {formatINR(activeLogistics.estimatedFee)}
          </span>
          <span className="text-[11px] text-[#164A32] block mt-0.5">Directly deducted from gross</span>
        </div>
      </div>
    </Card>
  );
};

export default DeliveryTracker;
