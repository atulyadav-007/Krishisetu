import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';

export default function StorageLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
