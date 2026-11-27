'use client';

import React from 'react';
import Link from 'next/link';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useKrishiStore } from '@/services/mockDataStore';
import { AlertNotification, Priority } from '@/types';
import {
  Bell,
  TrendingUp,
  MessageSquare,
  Truck,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export default function AlertsPage() {
  const { alerts } = useKrishiStore();

  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case 'action_required':
        return <Badge variant="danger" size="sm">Action Required</Badge>;
      case 'important':
        return <Badge variant="warning" size="sm">Important</Badge>;
      case 'info':
        return <Badge variant="info" size="sm">Informational</Badge>;
    }
  };

  const getCategoryIcon = (category: AlertNotification['category']) => {
    switch (category) {
      case 'price':
        return <TrendingUp className="w-4 h-4 text-[#1F6B45]" />;
      case 'offer':
        return <MessageSquare className="w-4 h-4 text-[#C78A24]" />;
      case 'logistics':
        return <Truck className="w-4 h-4 text-[#2B7A9F]" />;
      default:
        return <Bell className="w-4 h-4 text-[#6B746D]" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E7E2]">
        <div>
          <h1 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
            Market & Trade Alerts
          </h1>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Real-time price spikes, buyer procurement revisions, and logistics milestones.
          </p>
        </div>

        <span className="text-xs text-[#6B746D] font-medium">
          {alerts.filter((a) => !a.read).length} Unread Updates
        </span>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <Card
            key={alert.id}
            className={`p-4 sm:p-5 flex flex-col sm:flex-row items-start justify-between gap-4 transition-colors ${
              !alert.read ? 'border-[#1F6B45]/40 bg-white' : 'bg-[#FAFAF7]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E5E7E2] shrink-0 mt-0.5">
                {getCategoryIcon(alert.category)}
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  {getPriorityBadge(alert.priority)}
                  <span className="text-[11px] text-[#6B746D]">{alert.timestamp}</span>
                </div>
                <h3 className="text-sm font-bold text-[#17231D] leading-snug">{alert.title}</h3>
                <p className="text-xs text-[#4A534D] leading-relaxed">{alert.description}</p>
              </div>
            </div>

            {alert.actionUrl && (
              <Link href={alert.actionUrl} className="shrink-0 self-end sm:self-center">
                <Button variant="outline" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                  Open
                </Button>
              </Link>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
