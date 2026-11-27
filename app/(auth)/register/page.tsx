'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useKrishiStore } from '@/services/mockDataStore';
import { UserRole } from '@/types';
import { CheckCircle2, Sprout, Building2, Users, Truck, Warehouse } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { setRole } = useKrishiStore();

  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Nashik');
  const [isSuccess, setIsSuccess] = useState(false);

  const roles = [
    { role: 'farmer' as const, title: 'Farmer / Producer', desc: 'List produce, discover direct buyers & maximize net profit', icon: Sprout },
    { role: 'buyer' as const, title: 'Commercial Buyer', desc: 'Processors, retail chains & exporters procuring fresh produce', icon: Building2 },
    { role: 'fpo' as const, title: 'FPO / Cooperative', desc: 'Aggregate member harvests & negotiate bulk institutional sales', icon: Users },
    { role: 'logistics' as const, title: 'Logistics Provider', desc: 'Registered commercial transporters providing rural farmgate pickup', icon: Truck },
    { role: 'storage' as const, title: 'Cold Storage / Chawl', desc: 'Warehouse & cold chain operators offering storage capacity', icon: Warehouse },
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setRole(selectedRole);
      router.push(`/${selectedRole}/dashboard`);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col justify-between py-8 px-4 sm:px-6">
      <div className="max-w-xl w-full mx-auto flex items-center justify-between mb-6">
        <Logo size="sm" />
        <Link href="/login" className="text-xs font-semibold text-[#1F6B45] hover:underline">
          Existing User? Sign In
        </Link>
      </div>

      <div className="max-w-xl w-full mx-auto">
        <Card className="shadow-sm">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-extrabold text-[#17231D]">
              Register on KrishiSetu
            </h2>
            <p className="text-xs text-[#6B746D] mt-1">
              Select your role in the Maharashtra agricultural market ecosystem
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5 text-xs">
            {/* Role Selection Cards */}
            <div>
              <label className="block font-bold text-[#17231D] mb-2">Select Primary Stakeholder Role</label>
              <div className="space-y-2">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const isSelected = selectedRole === r.role;
                  return (
                    <div
                      key={r.role}
                      onClick={() => setSelectedRole(r.role)}
                      className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#E8F2EC] border-[#1F6B45]'
                          : 'bg-white border-[#E5E7E2] hover:bg-[#FAFAF7]'
                      }`}
                    >
                      <div
                        className={`p-2 rounded-lg shrink-0 ${
                          isSelected ? 'bg-[#1F6B45] text-white' : 'bg-[#FAFAF7] text-[#6B746D]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-sm text-[#17231D]">{r.title}</h4>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />}
                        </div>
                        <p className="text-[11px] text-[#6B746D] mt-0.5">{r.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Profile Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block font-bold text-[#17231D] mb-1">Full Legal Name / Entity</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#17231D] mb-1">Aadhaar-Linked Mobile Number</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-[#17231D] mb-1">District (Maharashtra)</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
              >
                {['Nashik', 'Pune', 'Ahmednagar', 'Kolhapur', 'Nagpur', 'Chhatrapati Sambhajinagar', 'Satara', 'Sangli'].map(
                  (d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  )
                )}
              </select>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isSuccess}>
              Complete Registration & Access Portal
            </Button>
          </form>
        </Card>
      </div>

      <div className="max-w-xl w-full mx-auto text-center text-[11px] text-[#6B746D] mt-6">
        Government of Maharashtra • Department of Agriculture & Cooperation
      </div>
    </div>
  );
}
