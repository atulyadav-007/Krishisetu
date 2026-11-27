'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useKrishiStore } from '@/services/mockDataStore';
import {
  Scale,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  AlertCircle,
  FileCheck2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { formatWeight, formatINR } from '@/utils/formatters';

export default function DeliveryInspectionPage() {
  const router = useRouter();
  const { activeDelivery, confirmDeliveryByBuyer } = useKrishiStore();

  const [confirmed, setConfirmed] = useState(activeDelivery?.buyerConfirmed || true);

  const handleConfirmDelivery = () => {
    confirmDeliveryByBuyer();
    setConfirmed(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div className="flex items-center gap-3">
          <Link
            href="/farmer/logistics"
            className="p-1.5 rounded-lg border border-[#E5E7E2] hover:bg-[#F7F5EF] text-[#17231D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
              Delivery Intake & Quality Inspection
            </h1>
            <p className="text-xs text-[#6B746D] mt-0.5">
              Electronic weighbridge receipts and optical grading signoff at Agro Foods intake dock.
            </p>
          </div>
        </div>

        <Link href="/farmer/payment">
          <Button variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
            Proceed to Payment Realization
          </Button>
        </Link>
      </div>

      {/* Inspection Confirmation Card */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7E2]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F6B45]">
              Consignment Weighment Slip #WB-AMBAD-2026-904
            </span>
            <h3 className="text-lg font-bold text-[#17231D] mt-0.5">
              Agro Foods Quality Assurance Terminal
            </h3>
          </div>

          <Badge variant={confirmed ? 'success' : 'warning'} size="md">
            {confirmed ? 'Buyer Inspection Confirmed ✓' : 'Pending Weighment'}
          </Badge>
        </div>

        {/* 3 Metric Tiles: Expected vs Delivered vs Quality */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl text-xs">
            <span className="text-[#6B746D] block font-medium">Expected Dispatch Quantity</span>
            <span className="text-2xl font-extrabold text-[#17231D] mt-1 block">
              2,000 kg
            </span>
            <span className="text-[11px] text-[#6B746D] mt-1 block">Farmgate loaded weight</span>
          </div>

          <div className="p-4 bg-[#E8F2EC] border border-[#1F6B45]/30 rounded-xl text-xs">
            <span className="text-[#164A32] block font-medium">Delivered & Weighed Quantity</span>
            <span className="text-2xl font-extrabold text-[#164A32] mt-1 block">
              1,980 kg
            </span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-1 block">
              20 kg (1.0%) natural transit shrinkage accepted
            </span>
          </div>

          <div className="p-4 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl text-xs">
            <span className="text-[#6B746D] block font-medium">Quality Grade Verification</span>
            <span className="text-2xl font-extrabold text-[#1F6B45] mt-1 block flex items-center gap-1.5">
              Grade A <CheckCircle2 className="w-5 h-5 text-[#1F6B45]" />
            </span>
            <span className="text-[11px] text-[#6B746D] mt-1 block">Zero quality price deductions</span>
          </div>
        </div>

        {/* Digital Slip Specs */}
        <div className="p-4 bg-[#F7F5EF] border border-[#E5E7E2] rounded-xl space-y-2 text-xs text-[#4A534D]">
          <div className="flex justify-between">
            <span className="font-semibold">Electronic Weighbridge Sensor:</span>
            <span>Mettler Toledo Industrial Dock Scale #04</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Inspection Timestamp:</span>
            <span>Today, 02:45 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Quality Inspector Officer:</span>
            <span>P. V. Deshmukh (Licence #MH-QA-882)</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Buyer Status:</span>
            <span className="font-bold text-[#164A32]">Confirmed & Signed via Aadhaar e-Sign</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-[#E5E7E2] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#6B746D]">
            <ShieldCheck className="w-4 h-4 text-[#1F6B45]" />
            <span>Escrow lock auto-triggers net payout upon confirmation</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {!confirmed && (
              <Button
                variant="secondary"
                size="md"
                onClick={handleConfirmDelivery}
                icon={<CheckCircle2 className="w-4 h-4" />}
              >
                Simulate Buyer Confirmation
              </Button>
            )}

            <Button
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              onClick={() => router.push('/farmer/payment')}
            >
              Go to Payment Realization
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
