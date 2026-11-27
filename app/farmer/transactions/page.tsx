'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { useKrishiStore } from '@/services/mockDataStore';
import { TransactionSummary } from '@/types';
import {
  ReceiptText,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle2,
  Clock,
  Truck,
} from 'lucide-react';
import { formatINR, formatRate, formatWeight } from '@/utils/formatters';

export default function TransactionsPage() {
  const { transactions } = useKrishiStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTx, setSelectedTx] = useState<TransactionSummary | null>(null);

  const filtered = transactions.filter(
    (tx) =>
      tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.buyerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: TransactionSummary['status']) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="success" size="sm">Completed</Badge>;
      case 'In Transit':
        return <Badge variant="warning" size="sm">In Transit</Badge>;
      case 'Payment Pending':
        return <Badge variant="warning" size="sm">Payment Pending</Badge>;
      case 'Negotiation':
        return <Badge variant="info" size="sm">Negotiation</Badge>;
      case 'Cancelled':
        return <Badge variant="danger" size="sm">Cancelled</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Transaction Ledger & Records
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Cryptographically signed digital sales agreements and bank realization audit trails.
          </p>
        </div>

        <button className="p-2 bg-white border border-[#E5E7E2] rounded-lg text-xs font-semibold hover:bg-[#FAFAF7] flex items-center gap-1.5 cursor-pointer">
          <Download className="w-3.5 h-3.5 text-[#1F6B45]" />
          <span>Export FY 2026-27 Ledger (Excel)</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="p-3 bg-white border border-[#E5E7E2] rounded-xl flex items-center gap-3">
        <Search className="w-4 h-4 text-[#6B746D] ml-1" />
        <input
          type="text"
          placeholder="Filter by Transaction ID (e.g. KS-2026), buyer, or crop..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-xs focus:outline-none"
        />
      </div>

      {/* Spacious Clean Table */}
      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold tracking-wider border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Deal ID</th>
                <th className="py-3.5 px-4">Commodity</th>
                <th className="py-3.5 px-4">Buyer / Entity</th>
                <th className="py-3.5 px-4">Quantity</th>
                <th className="py-3.5 px-4">Agreed Rate</th>
                <th className="py-3.5 px-4">Net Realized</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">
                    {tx.id}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">
                    {tx.crop}
                  </td>
                  <td className="py-3.5 px-4 text-[#4A534D]">
                    {tx.buyerName}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#17231D]">
                    {formatWeight(tx.quantityKg)}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#1F6B45]">
                    {formatRate(tx.pricePerKg)}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-sm text-[#164A32]">
                    {formatINR(tx.netAmount)}
                  </td>
                  <td className="py-3.5 px-4">
                    {getStatusBadge(tx.status)}
                  </td>
                  <td className="py-3.5 px-4 text-[#6B746D]">
                    {tx.date}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedTx(tx)}
                      className="p-1.5 rounded hover:bg-[#E8F2EC] text-[#1F6B45] cursor-pointer"
                      title="View transaction receipt"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Transaction Details Modal */}
      {selectedTx && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedTx(null)}
          title={`Transaction Details: ${selectedTx.id}`}
          subtitle={`Disbursed to Ramesh Kumar • Verified by Govt. Escrow`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl space-y-2">
              <div className="flex justify-between">
                <span className="text-[#6B746D]">Crop:</span>
                <span className="font-bold text-[#17231D]">{selectedTx.crop}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B746D]">Buyer Entity:</span>
                <span className="font-bold text-[#17231D]">{selectedTx.buyerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B746D]">Delivered Weight:</span>
                <span className="font-bold text-[#17231D]">{formatWeight(selectedTx.quantityKg)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B746D]">Agreed Price:</span>
                <span className="font-bold text-[#1F6B45]">{formatRate(selectedTx.pricePerKg)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E5E7E2]">
                <span className="font-bold text-[#17231D]">Net Bank Realization:</span>
                <span className="font-extrabold text-base text-[#164A32]">{formatINR(selectedTx.netAmount)}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSelectedTx(null)}>
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
