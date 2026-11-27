'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { useKrishiStore } from '@/services/mockDataStore';
import {
  Wallet,
  CheckCircle2,
  ShieldCheck,
  Star,
  Receipt,
  Download,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

export default function PaymentPage() {
  const router = useRouter();
  const {
    activePayment,
    markPaymentReceived,
    submitBuyerReview,
    buyerRatingGiven,
  } = useKrishiStore();

  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [selectedStars, setSelectedStars] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>(
    'Fast electronic weighbridge, fair moisture shrinkage policy, and immediate escrow settlement.'
  );

  const isCompleted = activePayment?.status === 'completed';

  const handleMarkPayment = () => {
    markPaymentReceived();
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitBuyerReview(selectedStars, reviewText);
    setRatingModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div className="flex items-center gap-3">
          <Link
            href="/farmer/delivery"
            className="p-1.5 rounded-lg border border-[#E5E7E2] hover:bg-[#F7F5EF] text-[#17231D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
              Payment Realization & Settlement
            </h1>
            <p className="text-xs text-[#6B746D] mt-0.5">
              Direct settlement through Maharashtra Kisan Digital Escrow System.
            </p>
          </div>
        </div>

        <Link href="/farmer/transactions">
          <Button variant="secondary" size="md">
            View All Transactions
          </Button>
        </Link>
      </div>

      {/* Main Payment Status Card */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F6B45]">
              Deal Reference: KS-2026-000182
            </span>
            <h3 className="text-lg font-bold text-[#17231D] mt-0.5">
              Electronic Funds Transfer & Bank Realization
            </h3>
          </div>

          <Badge variant={isCompleted ? 'success' : 'warning'} size="md">
            {isCompleted ? 'Payment Completed ✓' : 'Processing Settlement'}
          </Badge>
        </div>

        {/* Financial Breakdown Grid */}
        <div className="p-5 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-3 text-xs">
          <div className="flex justify-between items-center text-[#6B746D]">
            <span>Total Agreed Consignment Amount (Gross)</span>
            <span className="font-bold text-base text-[#17231D]">
              {formatINR(activePayment?.grossAmount || 57500)}
            </span>
          </div>

          <div className="flex justify-between items-center text-[#6B746D]">
            <span>Transport Deduction (Mahadev Transport - 19 km)</span>
            <span className="font-bold text-[#B94A48]">
              - {formatINR(activePayment?.transportFee || 2100)}
            </span>
          </div>

          <div className="flex justify-between items-center text-[#6B746D]">
            <span>Loading, Mandi Cess & Inspection Fees</span>
            <span className="font-bold text-[#B94A48]">
              - {formatINR(activePayment?.handlingCharges || 500)}
            </span>
          </div>

          <div className="pt-3 border-t border-[#E5E7E2] flex items-baseline justify-between">
            <div>
              <span className="text-xs font-extrabold text-[#17231D] block">
                Expected Net Realization to Bank
              </span>
              <span className="text-[11px] text-[#164A32] font-semibold">
                Direct to State Bank of India (A/C: *******8841)
              </span>
            </div>
            <span className="text-3xl font-extrabold text-[#164A32] font-sans">
              {formatINR(activePayment?.netRealization || 54900)}
            </span>
          </div>
        </div>

        {/* Payment Confirmation State */}
        {isCompleted ? (
          <div className="p-4 bg-[#E8F2EC] border border-[#1F6B45]/30 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-[#164A32] font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#1F6B45]" />
              <span>Payment Completed ✓ — Funds Credited Successfully</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4A534D]">
              <div>
                <strong>NEFT UTR Ref:</strong> RBI-NEFT-20260905-99410
              </div>
              <div>
                <strong>Settlement Mode:</strong> Kisan Digital Escrow Direct
              </div>
            </div>

            {/* Buyer Rating Action */}
            <div className="pt-3 border-t border-[#1F6B45]/20 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#164A32]">
                {buyerRatingGiven ? (
                  <span className="flex items-center gap-1">
                    Rated {buyerRatingGiven} Stars ★ Thank you for your feedback!
                  </span>
                ) : (
                  'How was your trade experience with Agro Foods Pvt. Ltd.?'
                )}
              </span>

              {!buyerRatingGiven && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setRatingModalOpen(true)}
                  icon={<Star className="w-3.5 h-3.5 fill-white" />}
                >
                  Rate Buyer
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="p-4 bg-[#FDF6E2] border border-[#C78A24]/30 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-[#976008]">
                Escrow Settlement Ready for Signoff
              </h4>
              <p className="text-[11px] text-[#6B746D] mt-0.5">
                Funds are secured in digital escrow. Click below to simulate instant release into your verified bank account.
              </p>
            </div>

            <Button
              variant="primary"
              size="md"
              className="whitespace-nowrap font-bold"
              onClick={handleMarkPayment}
              icon={<CheckCircle2 className="w-4 h-4" />}
            >
              Mark Payment as Received
            </Button>
          </div>
        )}

        {/* Bottom Details Footer */}
        <div className="pt-4 border-t border-[#E5E7E2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B746D]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#1F6B45]" />
            <span>Zero payment deduction disputes under Section 12-A APMC Act</span>
          </div>

          <Link href="/farmer/dashboard">
            <Button variant="outline" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
              Return to Farmer Dashboard
            </Button>
          </Link>
        </div>
      </Card>

      {/* Buyer Rating & Review Modal */}
      <Modal
        isOpen={ratingModalOpen}
        onClose={() => setRatingModalOpen(false)}
        title="Rate Buyer: Agro Foods Pvt. Ltd."
        subtitle="Your rating helps maintain high payment reliability across Maharashtra."
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#17231D] mb-1">Star Rating</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setSelectedStars(star)}
                  className="p-1 cursor-pointer focus:outline-none"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= selectedStars
                        ? 'fill-[#C78A24] text-[#C78A24]'
                        : 'text-[#E5E7E2]'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 font-bold text-sm text-[#17231D]">
                {selectedStars} out of 5 Stars
              </span>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#17231D] mb-1">
              Feedback / Review for Community
            </label>
            <textarea
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-xs"
              required
            />
          </div>

          <div className="pt-3 border-t border-[#E5E7E2] flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setRatingModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Submit Review
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
