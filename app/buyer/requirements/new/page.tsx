'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function NewRequirementPage() {
  const router = useRouter();
  const [crop, setCrop] = useState('Tomato');
  const [minQty, setMinQty] = useState(2000);
  const [maxQty, setMaxQty] = useState(5000);
  const [minPrice, setMinPrice] = useState(27.5);
  const [maxPrice, setMaxPrice] = useState(29.0);
  const [qualityGrade, setQualityGrade] = useState('Grade A');
  const [pickup, setPickup] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/buyer/requirements');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-[#E5E7E2]">
        <Link
          href="/buyer/requirements"
          className="p-1.5 rounded-lg border border-[#E5E7E2] hover:bg-[#F7F5EF] text-[#17231D]"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D]">Post Procurement Requirement</h1>
          <p className="text-xs text-[#6B746D]">
            Broadcast procurement demand to verified farmers and FPOs in Maharashtra.
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#17231D] mb-1">Target Agricultural Commodity</label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
            >
              <option value="Tomato">Tomato</option>
              <option value="Onion">Onion</option>
              <option value="Soybean">Soybean</option>
              <option value="Grapes">Grapes</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Min Quantity (kg)</label>
              <input
                type="number"
                value={minQty}
                onChange={(e) => setMinQty(parseInt(e.target.value))}
                className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg"
              />
            </div>
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Max Quantity (kg)</label>
              <input
                type="number"
                value={maxQty}
                onChange={(e) => setMaxQty(parseInt(e.target.value))}
                className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Min Price (₹/kg)</label>
              <input
                type="number"
                step="0.25"
                value={minPrice}
                onChange={(e) => setMinPrice(parseFloat(e.target.value))}
                className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg"
              />
            </div>
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Max Price (₹/kg)</label>
              <input
                type="number"
                step="0.25"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
                className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg"
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={pickup}
                onChange={(e) => setPickup(e.target.checked)}
                className="rounded text-[#1F6B45]"
              />
              <span className="font-semibold text-[#17231D]">Doorstep Farmgate Pickup Arranged</span>
            </label>
          </div>

          <div className="pt-4 border-t border-[#E5E7E2] flex justify-end gap-2">
            <Button type="submit" variant="primary" size="md">
              Publish Requirement RFP
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
