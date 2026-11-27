'use client';

import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { mockFarmerUser } from '@/data/mockData';
import {
  User,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  FileCheck,
  Building2,
  Sprout,
  CheckCircle2,
} from 'lucide-react';

export default function FarmerProfilePage() {
  const user = mockFarmerUser;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          Kisan Profile & Digital Land Records
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Government-verified agricultural credentials linked with Mahabhulekh (7/12) and Kisan Credit Card.
        </p>
      </div>

      {/* Main Profile Header */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#E8F2EC] text-[#164A32] flex items-center justify-center font-extrabold text-2xl border border-[#1F6B45]/20">
              RK
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-[#17231D]">{user.name}</h2>
                <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
                  Aadhaar e-KYC Verified
                </Badge>
              </div>
              <p className="text-xs text-[#6B746D] flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#1F6B45]" />
                {user.location}, {user.district}, {user.state}
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-[#6B746D] block">Landholding Area</span>
            <span className="text-xl font-extrabold text-[#17231D]">
              {user.landAreaAcres} Acres
            </span>
          </div>
        </div>

        {/* Verification Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-xs">
          <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
            <span className="text-[#6B746D] flex items-center gap-1">
              <FileCheck className="w-3.5 h-3.5 text-[#1F6B45]" /> 7/12 Land Extract
            </span>
            <span className="font-bold text-sm text-[#17231D] block">Gat No. 142/A (Verified)</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold">Mahabhulekh Sync: Active</span>
          </div>

          <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
            <span className="text-[#6B746D] flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-[#1F6B45]" /> Kisan Credit Card (KCC)
            </span>
            <span className="font-bold text-sm text-[#17231D] block">{user.kisanCreditCardNo}</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold">SBI Chandwad Branch</span>
          </div>

          <div className="p-3.5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-1">
            <span className="text-[#6B746D] flex items-center gap-1">
              <Sprout className="w-3.5 h-3.5 text-[#1F6B45]" /> Primary Commodities
            </span>
            <span className="font-bold text-sm text-[#17231D] block">{user.primaryCrops.join(', ')}</span>
            <span className="text-[11px] text-[#6B746D]">Kharif & Rabi Season</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
