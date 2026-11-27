'use client';

import React from 'react';
import Link from 'next/link';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useKrishiStore } from '@/services/mockDataStore';
import {
  Sprout,
  Plus,
  Calendar,
  MapPin,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { formatWeight, formatINR } from '@/utils/formatters';

export default function ProduceListPage() {
  const { produceListings } = useKrishiStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            My Registered Produce
          </h1>
          <p className="text-xs text-[#6B746D] mt-1">
            Active agricultural lots listed for market discovery, buyer matching, and FPO aggregation.
          </p>
        </div>

        <Link href="/farmer/produce/new">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
            + List New Produce
          </Button>
        </Link>
      </div>

      {produceListings.length === 0 ? (
        /* Empty State */
        <Card className="text-center py-12">
          <div className="w-12 h-12 rounded-xl bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center mx-auto mb-3">
            <Sprout className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#17231D]">No produce listed yet.</h3>
          <p className="text-xs text-[#6B746D] max-w-sm mx-auto mt-1 mb-4">
            List your freshly harvested crop to instantly calculate net returns across 14 nearby APMC mandis and verified buyers.
          </p>
          <Link href="/farmer/produce/new">
            <Button variant="primary" size="md">
              List Your First Crop
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {produceListings.map((lot) => (
            <Card
              key={lot.id}
              className="flex flex-col justify-between hover:border-[#1F6B45] transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-[#E5E7E2]">
                  <div>
                    <span className="text-[11px] font-semibold text-[#1F6B45] bg-[#E8F2EC] px-2 py-0.5 rounded">
                      Lot ID: {lot.id}
                    </span>
                    <h3 className="text-lg font-bold text-[#17231D] mt-1">{lot.crop}</h3>
                    <p className="text-xs text-[#6B746D]">{lot.variety}</p>
                  </div>
                  <Badge variant={lot.status === 'active' ? 'success' : 'neutral'} size="sm">
                    {lot.status.toUpperCase()}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs mb-4">
                  <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block text-[11px]">Quantity</span>
                    <span className="font-bold text-[#17231D]">{formatWeight(lot.quantityKg)}</span>
                  </div>
                  <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block text-[11px]">Quality Grade</span>
                    <span className="font-bold text-[#1F6B45]">{lot.qualityGrade}</span>
                  </div>
                  <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block text-[11px]">Farm Location</span>
                    <span className="font-bold text-[#17231D] truncate">{lot.location}</span>
                  </div>
                  <div className="bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E5E7E2]">
                    <span className="text-[#6B746D] block text-[11px]">Selling Preference</span>
                    <span className="font-bold text-[#17231D]">{lot.sellingMethod}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-[#4A534D]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#1F6B45]" />
                    Window: <strong>{lot.expectedSellingDate}</strong>
                  </span>
                  <span>•</span>
                  <span>Listed: {lot.listedDate}</span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E5E7E2] flex items-center justify-between">
                <span className="text-xs font-bold text-[#164A32]">
                  Est. Value: {formatINR(lot.quantityKg * (lot.askingPricePerKg || 28))}
                </span>

                <Link href="/farmer/recommendations">
                  <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                    Find Opportunities
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
