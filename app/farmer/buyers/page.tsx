'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockBuyerRequirements } from '@/services/buyerMatchingService';
import {
  Search,
  Filter,
  Building2,
  ShieldCheck,
  Star,
  Truck,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { formatRate, formatDistance } from '@/utils/formatters';

export default function BuyerDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [pickupOnly, setPickupOnly] = useState(false);

  const filtered = mockBuyerRequirements.filter((req) => {
    const matchesSearch =
      req.buyerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCrop = selectedCrop === 'All' || req.crop === selectedCrop;
    const matchesPickup = !pickupOnly || req.pickupAvailable;
    return matchesSearch && matchesCrop && matchesPickup;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-[#E5E7E2]">
        <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
          Find Buyers for Your Produce
        </h1>
        <p className="text-xs text-[#6B746D] mt-0.5">
          Direct institutional food processors, modern retail aggregators, and certified exporters.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#E5E7E2] grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 relative">
          <Search className="w-4 h-4 text-[#6B746D] absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by buyer company, crop, or district..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg text-xs focus:ring-2 focus:ring-[#1F6B45] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-4 flex items-center gap-2">
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full p-2 bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg text-xs"
          >
            <option value="All">All Crops</option>
            <option value="Tomato">Tomato</option>
            <option value="Onion">Onion</option>
            <option value="Grapes">Grapes</option>
            <option value="Soybean">Soybean</option>
          </select>
        </div>

        <div className="sm:col-span-3 flex items-center justify-end">
          <label className="flex items-center gap-2 text-xs font-semibold text-[#17231D] cursor-pointer">
            <input
              type="checkbox"
              checked={pickupOnly}
              onChange={(e) => setPickupOnly(e.target.checked)}
              className="rounded text-[#1F6B45] focus:ring-[#1F6B45]"
            />
            <span>Doorstep Pickup Only</span>
          </label>
        </div>
      </div>

      {/* Buyer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((req) => (
          <Card
            key={req.id}
            className="flex flex-col justify-between hover:border-[#1F6B45] transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-[#E5E7E2]">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-bold text-[#17231D]">{req.buyerName}</h3>
                    <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3 h-3" />}>
                      Verified
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#6B746D] mt-0.5">
                    <MapPin className="w-3 h-3 text-[#1F6B45]" />
                    <span>{req.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-[#C78A24] bg-[#FDF6E2] px-2 py-0.5 rounded border border-[#C78A24]/20">
                  <Star className="w-3 h-3 fill-[#C78A24]" />
                  <span>{req.buyerRating}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-[#FAFAF7] p-2 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block text-[11px]">Commodity Demanded</span>
                    <span className="font-bold text-[#17231D]">{req.crop} ({req.variety || 'Standard'})</span>
                  </div>
                  <div className="bg-[#FAFAF7] p-2 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block text-[11px]">Required Quantity</span>
                    <span className="font-bold text-[#17231D]">
                      {req.minQuantityKg.toLocaleString('en-IN')} – {req.maxQuantityKg.toLocaleString('en-IN')} kg
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#6B746D]">Indicative Price Range:</span>
                  <span className="text-sm font-extrabold text-[#1F6B45]">
                    ₹{req.offeredPriceRange.min} – ₹{req.offeredPriceRange.max}/kg
                  </span>
                </div>

                <div className="flex justify-between items-center text-[11px] text-[#4A534D]">
                  <span>Quality Spec: <strong>{req.qualityGrade}</strong></span>
                  <span className="flex items-center gap-1">
                    <Truck className="w-3 h-3 text-[#1F6B45]" />
                    {req.pickupAvailable ? 'Pickup Available' : 'Self Transit'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5E7E2] flex items-center justify-between">
              <span className="text-[11px] text-[#6B746D]">
                Payment Reliability: <strong className="text-[#164A32]">98% Escrow</strong>
              </span>

              <Link href={`/farmer/buyers/${req.buyerId}`}>
                <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                  View Buyer
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
