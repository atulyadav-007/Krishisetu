'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useKrishiStore } from '@/services/mockDataStore';
import { UserRole } from '@/types';
import {
  Phone,
  KeyRound,
  ShieldCheck,
  Languages,
  ArrowRight,
  Building2,
  Users,
  Truck,
  Warehouse,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { setRole, currentLanguage, setLanguage } = useKrishiStore();

  const [authMethod, setAuthMethod] = useState<'mobile' | 'email'>('mobile');
  const [mobileNumber, setMobileNumber] = useState('98220 14892');
  const [email, setEmail] = useState('ramesh.kumar@krishisetu.gov.in');
  const [otp, setOtp] = useState('123456');
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setOtpSent(true);
    }, 400);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setRole('farmer');
      router.push('/farmer/dashboard');
    }, 500);
  };

  const demoProfiles: {
    role: UserRole;
    name: string;
    subtext: string;
    route: string;
    badge: string;
  }[] = [
    {
      role: 'farmer',
      name: 'Ramesh Kumar',
      subtext: '4.5 Acres • Nashik, Maharashtra',
      route: '/farmer/dashboard',
      badge: 'Farmer Demo',
    },
    {
      role: 'buyer',
      name: 'Agro Foods Pvt. Ltd.',
      subtext: 'Food Processor • Ambad MIDC',
      route: '/buyer/dashboard',
      badge: 'Buyer Demo',
    },
    {
      role: 'fpo',
      name: 'Nashik Farmers Collective',
      subtext: '125 Member Farmers • Aggregator',
      route: '/fpo/dashboard',
      badge: 'FPO Demo',
    },
    {
      role: 'admin',
      name: 'Maharashtra Market Admin',
      subtext: 'State Agricultural Marketing Board',
      route: '/admin/dashboard',
      badge: 'Admin Demo',
    },
    {
      role: 'logistics',
      name: 'Mahadev Transport Fleet',
      subtext: 'Licensed Rural Carrier • 12 Vehicles',
      route: '/logistics/dashboard',
      badge: 'Logistics Demo',
    },
    {
      role: 'storage',
      name: 'Nashik District Cold Storage',
      subtext: '1,500 Tonnes Controlled Capacity',
      route: '/storage/dashboard',
      badge: 'Storage Demo',
    },
  ];

  const handleSelectDemo = (role: UserRole, route: string) => {
    setRole(role);
    router.push(route);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col justify-between py-8 px-4 sm:px-6">
      {/* Top Header */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between mb-6">
        <Logo size="sm" />
        <div className="flex items-center bg-white border border-[#E5E7E2] rounded-lg p-1 text-xs">
          <Languages className="w-3.5 h-3.5 text-[#6B746D] ml-1 mr-1" />
          <button
            onClick={() => setLanguage('en')}
            className={`px-1.5 py-0.5 rounded font-semibold ${
              currentLanguage === 'en' ? 'bg-[#1F6B45] text-white' : 'text-[#6B746D]'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`px-1.5 py-0.5 rounded font-semibold ${
              currentLanguage === 'hi' ? 'bg-[#1F6B45] text-white' : 'text-[#6B746D]'
            }`}
          >
            हिन्दी
          </button>
          <button
            onClick={() => setLanguage('mr')}
            className={`px-1.5 py-0.5 rounded font-semibold ${
              currentLanguage === 'mr' ? 'bg-[#1F6B45] text-white' : 'text-[#6B746D]'
            }`}
          >
            मराठी
          </button>
        </div>
      </div>

      {/* Main Authentication Card */}
      <div className="max-w-md w-full mx-auto space-y-6">
        <Card className="shadow-sm">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-extrabold text-[#17231D] tracking-tight">
              Sign In to KrishiSetu
            </h2>
            <p className="text-xs text-[#6B746D] mt-1">
              Government of Maharashtra Agricultural Market Linkage Portal
            </p>
          </div>

          {/* Toggle Login Method */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#FAFAF7] border border-[#E5E7E2] rounded-lg mb-4 text-xs font-semibold">
            <button
              onClick={() => setAuthMethod('mobile')}
              className={`py-1.5 rounded transition-colors cursor-pointer ${
                authMethod === 'mobile' ? 'bg-white text-[#17231D] shadow-xs' : 'text-[#6B746D]'
              }`}
            >
              Mobile & OTP
            </button>
            <button
              onClick={() => setAuthMethod('email')}
              className={`py-1.5 rounded transition-colors cursor-pointer ${
                authMethod === 'email' ? 'bg-white text-[#17231D] shadow-xs' : 'text-[#6B746D]'
              }`}
            >
              Email Sign In
            </button>
          </div>

          {/* Mobile Auth Flow */}
          {authMethod === 'mobile' ? (
            !otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-[#17231D] mb-1">Mobile Number</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-xs font-bold text-[#6B746D]">
                      +91
                    </span>
                    <input
                      type="text"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full pl-12 pr-3 py-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm font-semibold text-[#17231D] focus:ring-2 focus:ring-[#1F6B45] focus:outline-none"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-[#6B746D] mt-1">
                    An OTP will be sent to your Aadhaar-linked mobile.
                  </p>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full"
                  isLoading={isLoading}
                >
                  Send Verification OTP
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-[#17231D]">Enter 6-Digit OTP</label>
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="text-[#1F6B45] hover:underline"
                    >
                      Change Number
                    </button>
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full text-center tracking-widest text-xl font-extrabold p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-[#17231D] focus:ring-2 focus:ring-[#1F6B45] focus:outline-none font-mono"
                    required
                  />
                  <p className="text-[11px] text-[#1F6B45] bg-[#E8F2EC] p-1.5 rounded mt-2 text-center font-medium">
                    Demo Verification Code: <strong className="font-mono">123456</strong>
                  </p>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full"
                  isLoading={isLoading}
                >
                  Verify & Sign In
                </Button>
              </form>
            )
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#17231D] mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
                  required
                />
              </div>
              <Button type="submit" variant="primary" size="md" className="w-full" isLoading={isLoading}>
                Sign In
              </Button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-[#E5E7E2] text-center text-xs text-[#6B746D]">
            New to KrishiSetu?{' '}
            <Link href="/register" className="font-bold text-[#1F6B45] hover:underline">
              Register an Account
            </Link>
          </div>
        </Card>

        {/* Stakeholder Access Profile Selector */}
        <Card variant="subtle" className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-[#1F6B45]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#17231D]">
              Verified Stakeholder Profiles
            </h3>
          </div>
          <p className="text-[11px] text-[#6B746D] mb-3">
            Select any registered stakeholder profile to directly access role-specific dashboards with official Maharashtra agricultural data.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {demoProfiles.map((p) => (
              <button
                key={p.role}
                onClick={() => handleSelectDemo(p.role, p.route)}
                className="p-2.5 bg-white hover:bg-[#E8F2EC] border border-[#E5E7E2] hover:border-[#1F6B45] rounded-lg text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between text-[11px] mb-0.5">
                  <span className="font-bold text-[#17231D] group-hover:text-[#164A32]">
                    {p.name}
                  </span>
                  <Badge variant="success" size="sm">
                    {p.badge.split(' ')[0]}
                  </Badge>
                </div>
                <span className="text-[10px] text-[#6B746D] block truncate">{p.subtext}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className="max-w-md w-full mx-auto text-center text-[11px] text-[#6B746D] mt-6">
        Protected by Maharashtra Cyber Security Framework • Kisan Escrow Services
      </div>
    </div>
  );
}
