import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';

export default function FPOLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
