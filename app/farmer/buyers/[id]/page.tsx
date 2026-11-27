'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import {
  Building2,
  ShieldCheck,
  Star,
  Truck,
  MapPin,
  Calendar,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

export default function BuyerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button and title */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#E5E7E2]">
        <Link
          href="/farmer/buyers"
          className="p-1.5 rounded-lg border border-[#E5E7E2] hover:bg-[#F7F5EF] text-[#17231D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Buyer Profile & Procurement Requirements
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Verified institutional buyer registered with Maharashtra State Agricultural Marketing Board.
          </p>
        </div>
      </div>

      {/* Main Buyer Header Card */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center font-extrabold text-xl border border-[#1F6B45]/20 shrink-0">
              <Building2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-[#17231D]">Agro Foods Pvt. Ltd.</h2>
                <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
                  Verified Buyer
                </Badge>
              </div>
              <p className="text-xs text-[#6B746D] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#1F6B45]" />
                Based in Plot 42, Ambad MIDC, Nashik, Maharashtra (19 km from your farm)
              </p>
              <div className="flex items-center gap-3 text-xs pt-1">
                <span className="flex items-center gap-1 font-bold text-[#C78A24]">
                  <Star className="w-3.5 h-3.5 fill-[#C78A24]" />
                  Rating 4.8 / 5.0 (342 Deals Completed)
                </span>
                <span>•</span>
                <span className="text-[#164A32] font-semibold">98% On-Time Payment Settlement</span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-[#6B746D] block">Current Direct Bid</span>
            <span className="text-3xl font-extrabold text-[#1F6B45]">₹28.75<span className="text-xs font-normal text-[#6B746D]">/kg</span></span>
          </div>
        </div>

        {/* Requirements Details */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-[#17231D]">
            Active Procurement Demand
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
              <span className="text-[#6B746D]">Commodity & Variety</span>
              <p className="font-bold text-sm text-[#17231D]">Tomato (Hybrid Vaishali / Abhinav)</p>
            </div>
            <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
              <span className="text-[#6B746D]">Required Quantity Range</span>
              <p className="font-bold text-sm text-[#17231D]">2,000 – 5,000 kg (Immediate Intake)</p>
            </div>
            <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
              <span className="text-[#6B746D]">Quality Requirement</span>
              <p className="font-bold text-sm text-[#1F6B45]">Grade A (Color uniform, &lt;2% blemish)</p>
            </div>
            <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
              <span className="text-[#6B746D]">Doorstep Pickup</span>
              <p className="font-bold text-sm text-[#164A32] flex items-center gap-1">
                Available via Mahadev Transport <Truck className="w-4 h-4 text-[#1F6B45]" />
              </p>
            </div>
          </div>

          <div className="p-4 bg-[#F7F5EF] border border-[#E5E7E2] rounded-xl text-xs space-y-1 text-[#4A534D]">
            <p className="font-bold text-[#17231D]">Standard Commercial Payment Terms:</p>
            <p>• Electronic weighment at Ambad factory gate within 2 hours of vehicle arrival</p>
            <p>• Up to 1.0% natural moisture transit shrinkage accepted without penalty</p>
            <p>• Escrow balance released directly to farmer State Bank of India account via NEFT/RTGS</p>
          </div>
        </div>

        {/* 3 Required Actions: Make Offer, Negotiate, Contact */}
        <div className="pt-4 border-t border-[#E5E7E2] flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            size="md"
            icon={<CheckCircle2 className="w-4 h-4" />}
            onClick={() => router.push('/farmer/deal/KS-2026-000182')}
          >
            Make Offer (Lock ₹28.75/kg)
          </Button>

          <Button
            variant="secondary"
            size="md"
            icon={<MessageSquare className="w-4 h-4" />}
            onClick={() => router.push('/farmer/negotiate')}
          >
            Negotiate Terms
          </Button>

          <a href="tel:+919850077123">
            <Button variant="outline" size="md" icon={<Phone className="w-4 h-4" />}>
              Contact Procurement Desk (+91 98500 77123)
            </Button>
          </a>
        </div>
      </Card>
    </div>
  );
}
