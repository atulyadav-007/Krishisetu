'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { useKrishiStore } from '@/services/mockDataStore';
import {
  Send,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Building2,
  Calendar,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

export const NegotiationChat: React.FC = () => {
  const router = useRouter();
  const {
    activeNegotiation,
    sendCounterOffer,
    acceptOfferAndCreateDeal,
    activeDeal,
  } = useKrishiStore();

  const [counterModalOpen, setCounterModalOpen] = useState(false);
  const [counterPrice, setCounterPrice] = useState<number>(28.75);
  const [counterQty, setCounterQty] = useState<number>(2000);
  const [counterDate, setCounterDate] = useState<string>('Tomorrow, 08:00 AM');
  const [counterNotes, setCounterNotes] = useState<string>(
    'Grade A Vaishali Hybrid, farmgate pickup required.'
  );

  const [isAccepting, setIsAccepting] = useState(false);

  const handleSendCounter = (e: React.FormEvent) => {
    e.preventDefault();
    sendCounterOffer(counterPrice, `Counter-offer: ₹${counterPrice}/kg for ${counterQty} kg. (${counterNotes})`);
    setCounterModalOpen(false);
  };

  const handleAcceptFinal = () => {
    setIsAccepting(true);
    setTimeout(() => {
      const deal = acceptOfferAndCreateDeal(activeNegotiation.currentOfferPrice);
      setIsAccepting(false);
      router.push(`/farmer/deal/${deal.id}`);
    }, 600);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left / Main Chat Box */}
      <div className="lg:col-span-8 flex flex-col h-[640px] bg-white border border-[#E5E7E2] rounded-xl overflow-hidden shadow-xs">
        {/* Chat Header */}
        <div className="p-4 bg-[#FAFAF7] border-b border-[#E5E7E2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center font-bold text-sm border border-[#1F6B45]/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-[#17231D]">
                  {activeNegotiation.buyerName}
                </h3>
                <Badge variant="success" size="sm" icon={<ShieldCheck className="w-3 h-3" />}>
                  4.8★ Verified
                </Badge>
              </div>
              <p className="text-[11px] text-[#6B746D]">
                Negotiating Lot: 2,000 kg {activeNegotiation.crop} • Farmgate Ambad Delivery
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-[#6B746D] uppercase font-bold block">Current Standing Offer</span>
            <span className="text-lg font-extrabold text-[#1F6B45]">
              ₹{activeNegotiation.currentOfferPrice.toFixed(2)}
              <span className="text-xs font-normal text-[#6B746D]">/kg</span>
            </span>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#FAFAF7]/50">
          {activeNegotiation.messages.map((msg) => {
            const isFarmer = msg.sender === 'farmer';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isFarmer ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B746D] mb-1 px-1">
                  <span className="font-semibold text-[#17231D]">{msg.senderName}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-md p-4 rounded-xl text-xs sm:text-sm leading-relaxed ${
                    isFarmer
                      ? 'bg-[#1F6B45] text-white rounded-br-xs'
                      : 'bg-white text-[#17231D] border border-[#E5E7E2] rounded-bl-xs shadow-xs'
                  }`}
                >
                  <p>{msg.message}</p>
                  {msg.offerPrice && (
                    <div
                      className={`mt-2.5 pt-2 border-t text-xs font-bold flex items-center justify-between ${
                        isFarmer
                          ? 'border-white/20 text-[#E8F2EC]'
                          : 'border-[#E5E7E2] text-[#1F6B45]'
                      }`}
                    >
                      <span>Offered Price Point:</span>
                      <span className="text-sm font-extrabold">₹{msg.offerPrice.toFixed(2)}/kg</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Panel Footer */}
        <div className="p-4 bg-white border-t border-[#E5E7E2] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="primary"
              size="md"
              className="flex-1 sm:flex-none"
              onClick={handleAcceptFinal}
              isLoading={isAccepting}
              icon={<CheckCircle2 className="w-4 h-4" />}
            >
              Accept ₹{activeNegotiation.currentOfferPrice.toFixed(2)}/kg
            </Button>

            <Button
              variant="secondary"
              size="md"
              className="flex-1 sm:flex-none"
              onClick={() => setCounterModalOpen(true)}
              icon={<TrendingUp className="w-4 h-4" />}
            >
              Counter Offer
            </Button>
          </div>

          <div className="text-[11px] text-[#6B746D] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1F6B45]" />
            <span>Digital agreements signed automatically upon acceptance.</span>
          </div>
        </div>
      </div>

      {/* Right Column: Live Net Return Realization Preview */}
      <div className="lg:col-span-4 space-y-4">
        <Card variant="highlight">
          <h3 className="text-sm font-bold text-[#17231D] pb-3 mb-3 border-b border-[#E5E7E2]">
            Live Deal Breakdown
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-[#6B746D]">
              <span>Agreed Quantity</span>
              <span className="font-bold text-[#17231D]">2,000 kg</span>
            </div>
            <div className="flex justify-between text-[#6B746D]">
              <span>Agreed Unit Price</span>
              <span className="font-bold text-[#1F6B45]">
                ₹{activeNegotiation.currentOfferPrice.toFixed(2)}/kg
              </span>
            </div>
            <div className="flex justify-between text-[#6B746D]">
              <span>Gross Value</span>
              <span className="font-bold text-[#17231D]">
                {formatINR(activeNegotiation.currentOfferPrice * 2000)}
              </span>
            </div>
            <div className="flex justify-between text-[#6B746D]">
              <span>Est. Doorstep Transport</span>
              <span className="font-bold text-[#B94A48]">- ₹2,100</span>
            </div>
            <div className="flex justify-between text-[#6B746D]">
              <span>Loading & APMC Cess</span>
              <span className="font-bold text-[#B94A48]">- ₹500</span>
            </div>

            <div className="pt-3 border-t border-[#E5E7E2] flex items-baseline justify-between">
              <span className="text-xs font-bold text-[#17231D]">Net Realization to Bank</span>
              <span className="text-2xl font-extrabold text-[#164A32]">
                {formatINR(activeNegotiation.currentOfferPrice * 2000 - 2600)}
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E5E7E2] bg-[#FAFAF7] p-3 rounded-lg text-[11px] text-[#4A534D] space-y-1.5">
            <p className="font-bold text-[#17231D]">Buyer Standard Terms:</p>
            <p>• Doorstep pickup arranged via licensed carrier</p>
            <p>• Digital weighbridge receipt within 2 hours of arrival</p>
            <p>• Kisan Escrow release within 6 hours of weighment</p>
          </div>
        </Card>
      </div>

      {/* Counter Offer Modal */}
      <Modal
        isOpen={counterModalOpen}
        onClose={() => setCounterModalOpen(false)}
        title="Submit Counter Offer"
        subtitle="Propose revised rate, quantity, or terms to Agro Foods Pvt. Ltd."
      >
        <form onSubmit={handleSendCounter} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#17231D] mb-1">
              Your Counter Price (₹/kg)
            </label>
            <input
              type="number"
              step="0.05"
              min="20"
              max="40"
              value={counterPrice}
              onChange={(e) => setCounterPrice(parseFloat(e.target.value))}
              className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm font-bold text-[#17231D] focus:ring-2 focus:ring-[#1F6B45] focus:outline-none"
              required
            />
            <p className="text-[11px] text-[#6B746D] mt-1">
              Recent Mandi avg: ₹28.00/kg. Highest buyer bid: ₹28.75/kg.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Quantity (kg)</label>
              <input
                type="number"
                value={counterQty}
                onChange={(e) => setCounterQty(parseInt(e.target.value))}
                className="w-full p-2 bg-white border border-[#E5E7E2] rounded-lg text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-[#17231D] mb-1">Pickup Window</label>
              <input
                type="text"
                value={counterDate}
                onChange={(e) => setCounterDate(e.target.value)}
                className="w-full p-2 bg-white border border-[#E5E7E2] rounded-lg text-xs font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#17231D] mb-1">Special Terms / Quality Note</label>
            <textarea
              rows={2}
              value={counterNotes}
              onChange={(e) => setCounterNotes(e.target.value)}
              className="w-full p-2 bg-white border border-[#E5E7E2] rounded-lg text-xs"
            />
          </div>

          <div className="pt-3 border-t border-[#E5E7E2] flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setCounterModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" icon={<Send className="w-3.5 h-3.5" />}>
              Send Counter Offer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default NegotiationChat;
