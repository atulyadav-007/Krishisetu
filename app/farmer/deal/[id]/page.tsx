'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useKrishiStore } from '@/services/mockDataStore';
import {
  CheckCircle2,
  FileCheck2,
  Truck,
  Calendar,
  ShieldCheck,
  Building2,
  User,
  ArrowRight,
  Download,
  Printer,
} from 'lucide-react';
import { formatINR, formatRate } from '@/utils/formatters';

export default function DigitalDealPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { activeDeal } = useKrishiStore();

  const deal = activeDeal || {
    id: 'KS-2026-000182',
    produceId: 'prod-tomato-001',
    crop: 'Tomato',
    quantityKg: 2000,
    pricePerKg: 28.75,
    totalGrossAmount: 57500,
    farmerId: 'farmer-ramesh-kumar',
    farmerName: 'Ramesh Kumar',
    buyerId: 'buyer-agro-foods',
    buyerName: 'Agro Foods Pvt. Ltd.',
    buyerRating: 4.8,
    pickupDate: '12 Sep 2026',
    pickupTime: '8:00 AM',
    qualityGrade: 'Grade A',
    paymentTerms: 'Direct NEFT on Weighment Confirmation',
    status: 'deal_confirmed',
    confirmedAt: '2026-09-05T10:30:00Z',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Deal Confirmed Celebration Banner */}
      <div className="bg-[#E8F2EC] border-2 border-[#1F6B45] rounded-2xl p-6 text-center space-y-3 shadow-xs">
        <div className="w-14 h-14 rounded-xl bg-[#1F6B45] text-white flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#164A32]">
          Deal Confirmed ✓
        </h1>
        <p className="text-xs sm:text-sm text-[#17231D] max-w-lg mx-auto leading-relaxed">
          The sales agreement between <strong>{deal.farmerName}</strong> and <strong>{deal.buyerName}</strong> has been legally locked. Proceed to arrange logistics.
        </p>
        <div className="pt-2 flex items-center justify-center gap-2">
          <span className="font-mono text-xs font-bold bg-white text-[#1F6B45] px-3 py-1 rounded-md border border-[#1F6B45]/30">
            Transaction ID: {deal.id}
          </span>
          <Badge variant="success" size="md">
            Escrow Backed
          </Badge>
        </div>
      </div>

      {/* Digital Agreement Summary Card */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7E2]">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-[#1F6B45]" />
            <h3 className="text-base font-bold text-[#17231D]">
              Maharashtra Digital Agricultural Purchase Agreement
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-[#E5E7E2] rounded-lg hover:bg-[#FAFAF7] text-xs flex items-center gap-1 cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF Contract</span>
            </button>
          </div>
        </div>

        {/* 2-Party Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B746D] flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-[#1F6B45]" /> Seller / Producer
            </span>
            <p className="text-sm font-bold text-[#17231D]">{deal.farmerName}</p>
            <p className="text-xs text-[#6B746D]">Chandwad Tehsil, Nashik District, MH</p>
            <p className="text-[11px] text-[#1F6B45] font-semibold">Aadhaar & 7/12 e-Verified</p>
          </div>

          <div className="p-4 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B746D] flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-[#1F6B45]" /> Buyer / Consignee
            </span>
            <p className="text-sm font-bold text-[#17231D]">{deal.buyerName}</p>
            <p className="text-xs text-[#6B746D]">Ambad MIDC, Nashik District, MH</p>
            <p className="text-[11px] text-[#1F6B45] font-semibold">GST: 27AABCA4918Q1ZT (Verified)</p>
          </div>
        </div>

        {/* Commercial Terms Matrix */}
        <div className="bg-white border border-[#E5E7E2] rounded-xl divide-y divide-[#E5E7E2] text-xs">
          <div className="p-3.5 flex justify-between">
            <span className="text-[#6B746D] font-medium">Agricultural Commodity</span>
            <span className="font-bold text-[#17231D]">{deal.crop} (Hybrid Vaishali)</span>
          </div>
          <div className="p-3.5 flex justify-between">
            <span className="text-[#6B746D] font-medium">Contracted Quantity</span>
            <span className="font-bold text-[#17231D]">2,000 kg (2.0 Tonnes)</span>
          </div>
          <div className="p-3.5 flex justify-between">
            <span className="text-[#6B746D] font-medium">Locked Contract Price</span>
            <span className="font-extrabold text-[#1F6B45] text-sm">
              {formatRate(deal.pricePerKg)}
            </span>
          </div>
          <div className="p-3.5 flex justify-between">
            <span className="text-[#6B746D] font-medium">Total Gross Value</span>
            <span className="font-extrabold text-[#17231D] text-sm">
              {formatINR(deal.totalGrossAmount)}
            </span>
          </div>
          <div className="p-3.5 flex justify-between">
            <span className="text-[#6B746D] font-medium">Expected Farmgate Pickup</span>
            <span className="font-bold text-[#17231D]">
              {deal.pickupDate}, {deal.pickupTime}
            </span>
          </div>
          <div className="p-3.5 flex justify-between">
            <span className="text-[#6B746D] font-medium">Quality Requirement</span>
            <span className="font-bold text-[#1F6B45]">{deal.qualityGrade}</span>
          </div>
          <div className="p-3.5 flex justify-between">
            <span className="text-[#6B746D] font-medium">Settlement Terms</span>
            <span className="font-bold text-[#17231D]">{deal.paymentTerms}</span>
          </div>
        </div>

        {/* Primary Action Button */}
        <div className="pt-4 border-t border-[#E5E7E2] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#6B746D]">
            <ShieldCheck className="w-4 h-4 text-[#1F6B45]" />
            <span>Escrow lock active in Maharashtra Kisan Direct Account</span>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto font-bold"
            icon={<Truck className="w-4 h-4" />}
            onClick={() => router.push('/farmer/logistics')}
          >
            Arrange Logistics Now
          </Button>
        </div>
      </Card>
    </div>
  );
}
