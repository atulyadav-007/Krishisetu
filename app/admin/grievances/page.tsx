'use client';

import React, { useState } from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { useKrishiStore } from '@/services/mockDataStore';
import { GrievanceRecord, GrievanceStatus, GrievanceCategory, Priority } from '@/types';
import { AlertCircle, CheckCircle2, Clock, Search, Filter } from 'lucide-react';

export default function AdminGrievancesPage() {
  const { grievances, updateGrievanceStatus } = useKrishiStore();
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [selectedGrievance, setSelectedGrievance] = useState<GrievanceRecord | null>(null);

  const filtered = grievances.filter(
    (g) => filterCategory === 'All' || g.category === filterCategory
  );

  const getPriorityBadge = (p: Priority) => {
    switch (p) {
      case 'action_required':
        return <Badge variant="danger" size="sm">High / Action</Badge>;
      case 'important':
        return <Badge variant="warning" size="sm">Medium</Badge>;
      default:
        return <Badge variant="neutral" size="sm">Low</Badge>;
    }
  };

  const getStatusBadge = (s: GrievanceStatus) => {
    switch (s) {
      case 'Resolved':
        return <Badge variant="success" size="sm">Resolved</Badge>;
      case 'Under Review':
        return <Badge variant="warning" size="sm">Under Review</Badge>;
      case 'Open':
        return <Badge variant="danger" size="sm">Open</Badge>;
    }
  };

  const handleUpdateStatus = (id: string, newStatus: GrievanceStatus) => {
    updateGrievanceStatus(id, newStatus);
    if (selectedGrievance && selectedGrievance.id === id) {
      setSelectedGrievance({ ...selectedGrievance, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Farmer & Trade Grievance Redressal
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Statutory redressal portal resolving payment delays, quality deductions, and carrier disputes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#6B746D]">Category:</span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="p-2 bg-white border border-[#E5E7E2] rounded-lg text-xs"
          >
            <option value="All">All Categories</option>
            <option value="Payment">Payment</option>
            <option value="Quality">Quality</option>
            <option value="Delivery">Delivery</option>
            <option value="Logistics">Logistics</option>
          </select>
        </div>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] text-[#6B746D] uppercase text-[11px] font-bold border-b border-[#E5E7E2]">
              <tr>
                <th className="py-3.5 px-4">Complaint ID</th>
                <th className="py-3.5 px-4">Complainant / User</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Subject</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2]">
              {filtered.map((g) => (
                <tr key={g.id} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F6B45]">
                    {g.ticketNo}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#17231D]">
                    {g.userName} <span className="text-[10px] text-[#6B746D] font-normal">({g.userRole})</span>
                  </td>
                  <td className="py-3.5 px-4 font-medium">{g.category}</td>
                  <td className="py-3.5 px-4 max-w-xs truncate text-[#4A534D]">
                    {g.title}
                  </td>
                  <td className="py-3.5 px-4">{getPriorityBadge(g.priority)}</td>
                  <td className="py-3.5 px-4 text-[#6B746D]">{g.reportedDate}</td>
                  <td className="py-3.5 px-4">{getStatusBadge(g.status)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <select
                      value={g.status}
                      onChange={(e) => handleUpdateStatus(g.id, e.target.value as GrievanceStatus)}
                      className="p-1.5 bg-white border border-[#E5E7E2] rounded text-xs font-semibold cursor-pointer"
                    >
                      <option value="Open">Open</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
