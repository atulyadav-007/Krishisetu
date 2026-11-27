'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  ArrowRight,
  TrendingUp,
  MapPin,
  ShieldCheck,
  Building2,
  Sprout,
  Truck,
  BarChart3,
  ChevronRight,
  Scale,
  CheckCircle2,
  Radio,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

interface MapNode {
  id: string;
  name: string;
  role: string;
  cx: number;
  cy: number;
  crop: string;
  modalRate: string;
  change: string;
  trendUp: boolean;
  arrivals: string;
  buyersActive: number;
  topBuyer: string;
}

const mapNodes: MapNode[] = [
  {
    id: 'nashik',
    name: 'Nashik / Lasalgaon Hub',
    role: 'Primary Horticulture & Onion Cluster',
    cx: 240,
    cy: 220,
    crop: 'Tomato & Onion',
    modalRate: '₹28.00 / ₹21.50 kg',
    change: '+4.2%',
    trendUp: true,
    arrivals: '1,660 Tonnes',
    buyersActive: 48,
    topBuyer: 'Agro Foods Pvt. Ltd. (Ambad MIDC)',
  },
  {
    id: 'pune',
    name: 'Pune Gultekdi Market Yard',
    role: 'Central Consumption & Processing Hub',
    cx: 280,
    cy: 350,
    crop: 'Tomato & Vegetables',
    modalRate: '₹30.00/kg',
    change: '+5.1%',
    trendUp: true,
    arrivals: '320 Tonnes',
    buyersActive: 35,
    topBuyer: 'Pune Fresh Agro Retail',
  },
  {
    id: 'vashi',
    name: 'Vashi Terminal (Navi Mumbai)',
    role: 'Metropolitan Terminal & Export Port',
    cx: 170,
    cy: 290,
    crop: 'Multi-Commodity Terminal',
    modalRate: '₹31.50/kg',
    change: '0.0%',
    trendUp: true,
    arrivals: '480 Tonnes',
    buyersActive: 62,
    topBuyer: 'Jawaharlal Nehru Port Trust Exporters',
  },
  {
    id: 'sangli',
    name: 'Sangli / Kolhapur Hub',
    role: 'Commercial Oilseed & Turmeric Corridor',
    cx: 310,
    cy: 480,
    crop: 'Soybean (JS-335)',
    modalRate: '₹44.00/kg',
    change: '+1.5%',
    trendUp: true,
    arrivals: '620 Tonnes',
    buyersActive: 28,
    topBuyer: 'Vidharbha Agro Solvents',
  },
  {
    id: 'solapur',
    name: 'Solapur Hub',
    role: 'Horticulture & Pulse Belt',
    cx: 420,
    cy: 410,
    crop: 'Pomegranate (Bhagwa)',
    modalRate: '₹82.00/kg',
    change: '+3.0%',
    trendUp: true,
    arrivals: '110 Tonnes',
    buyersActive: 19,
    topBuyer: 'Sahyadri Packhouse Consortia',
  },
  {
    id: 'nagpur',
    name: 'Nagpur Kalamna Hub',
    role: 'Citrus & Central Transit Terminal',
    cx: 640,
    cy: 160,
    crop: 'Orange & Cotton',
    modalRate: '₹42.00 / ₹68.00 kg',
    change: '0.0%',
    trendUp: true,
    arrivals: '630 Tonnes',
    buyersActive: 22,
    topBuyer: 'Vidarbha Citrus Processing Park',
  },
];

export default function HeroSection() {
  const [activeNodeId, setActiveNodeId] = useState<string>('nashik');

  const activeNode = mapNodes.find((n) => n.id === activeNodeId) || mapNodes[0];

  return (
    <div className="w-full bg-[#FAFAF7] border-b border-[#E5E7E2]">
      {/* 1. Official State Banner Strip */}
      <div className="bg-[#FFFFFF] border-b border-[#E5E7E2] py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#1F6B45] animate-pulse" />
            <span className="font-extrabold uppercase tracking-wider text-[#164A32] text-[11px]">
              MSAMB Unified Agricultural Grid
            </span>
            <span className="text-[#E5E7E2]">|</span>
            <span className="text-[#6B746D] hidden sm:inline">
              Government of Maharashtra • Statutory Agricultural Marketing Infrastructure
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-semibold text-[#4A534D]">
            <span>14 APMC Mandis Connected</span>
            <span className="text-[#E5E7E2]">•</span>
            <span>1,280+ Verified Buyers</span>
            <span className="text-[#E5E7E2]">•</span>
            <span className="text-[#1F6B45] font-bold">100% Escrow Protected</span>
          </div>
        </div>
      </div>

      {/* 2. Main Hero Stage */}
      <section className="px-4 sm:px-8 py-12 lg:py-16 max-w-7xl mx-auto w-full">
        {/* Split Grid: Left Proclamation + Gateways | Right Interactive Maharashtra Radar Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Bold Proclamation & Dual Action Gateways */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#17231D] leading-[1.1]">
                Fair Prices. Direct Markets. <br />
                <span className="text-[#1F6B45]">Zero Middleman Deductions.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#4A534D] leading-relaxed">
                KrishiSetu is Maharashtra’s official agricultural commerce network.
                We eliminate unagreed dock deductions, calculate transit costs before vehicle dispatch,
                and disburse 100% guaranteed payments to your bank account within 1 hour.
              </p>
            </div>

            {/* Dual Gateway Cards (Clean, Solid, Premium) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* Gateway 1: For Farmers & FPOs */}
              <Link
                href="/farmer/produce/new"
                className="p-5 bg-[#FFFFFF] border-2 border-[#1F6B45] rounded-2xl hover:shadow-md transition-all group flex flex-col justify-between space-y-4 cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center font-bold">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-base text-[#17231D] group-hover:text-[#1F6B45] transition-colors">
                    I Want to Sell Produce
                  </h3>
                  <p className="text-xs text-[#6B746D] leading-relaxed">
                    Compare 14 mandis, discover verified food processors, and lock in guaranteed net profit.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F6B45]">
                  <span>List Harvest Consignment</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              {/* Gateway 2: For Institutional Buyers */}
              <Link
                href="/buyer/requirements/new"
                className="p-5 bg-[#FFFFFF] border border-[#E5E7E2] hover:border-[#1F6B45] rounded-2xl hover:shadow-md transition-all group flex flex-col justify-between space-y-4 cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FAFAF7] text-[#17231D] border border-[#E5E7E2] flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-base text-[#17231D] group-hover:text-[#1F6B45] transition-colors">
                    I Want to Source Lots
                  </h3>
                  <p className="text-xs text-[#6B746D] leading-relaxed">
                    Procure verified, graded agricultural produce directly from farms with dock weighbridge QA.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-[#17231D] group-hover:text-[#1F6B45]">
                  <span>Post Sourcing Demand</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>

            {/* Trust Assurance Strip */}
            <div className="pt-2 border-t border-[#E5E7E2] flex flex-wrap items-center gap-4 text-xs text-[#4A534D]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1F6B45]" />
                <span className="font-semibold">Statutory Escrow Guarantee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />
                <span className="font-semibold">Electronic Weighbridge Slips</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-[#1F6B45]" />
                <span className="font-semibold">MSAMB Section 12-A</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Maharashtra Agricultural Trade Radar */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF] border-2 border-[#164A32] rounded-2xl shadow-sm overflow-hidden flex flex-col">
              {/* Radar Card Header */}
              <div className="bg-[#164A32] text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E8F2EC] animate-pulse" />
                  <div>
                    <h3 className="text-xs font-extrabold tracking-wider uppercase">
                      Maharashtra Agricultural Trade Radar
                    </h3>
                    <p className="text-[10px] text-[#E8F2EC]/80">
                      Live Spatial Mandi Modal Rates & Direct Buyer Corridor
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-bold bg-[#1F6B45] text-white px-2.5 py-1 rounded border border-white/20">
                  Interactive Radar
                </span>
              </div>

              {/* Interactive Vector Map Canvas */}
              <div className="p-4 bg-[#FAFAF7] relative border-b border-[#E5E7E2]">
                <div className="w-full aspect-[16/10] relative max-h-[340px]">
                  <svg
                    viewBox="0 0 740 560"
                    className="w-full h-full select-none"
                    style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.05))' }}
                  >
                    {/* Maharashtra Stylized Boundary Polygon */}
                    <path
                      d="M 110,240 L 160,190 L 220,170 L 300,160 L 400,150 L 520,130 L 640,120 L 710,150 L 710,220 L 620,290 L 530,340 L 460,420 L 360,520 L 280,520 L 220,440 L 180,360 L 130,300 Z"
                      fill="#FFFFFF"
                      stroke="#1F6B45"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />

                    {/* Trade Corridor Transit Lines */}
                    {/* Nashik to Vashi */}
                    <line
                      x1="240"
                      y1="220"
                      x2="170"
                      y2="290"
                      stroke="#1F6B45"
                      strokeWidth="2.5"
                      strokeDasharray="6 3"
                    />
                    {/* Nashik to Pune */}
                    <line
                      x1="240"
                      y1="220"
                      x2="280"
                      y2="350"
                      stroke="#1F6B45"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    {/* Sangli to Pune */}
                    <line
                      x1="310"
                      y1="480"
                      x2="280"
                      y2="350"
                      stroke="#1F6B45"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    {/* Solapur to Vashi Corridor */}
                    <line
                      x1="420"
                      y1="410"
                      x2="170"
                      y2="290"
                      stroke="#C78A24"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    {/* Nagpur to Pune */}
                    <line
                      x1="640"
                      y1="160"
                      x2="280"
                      y2="350"
                      stroke="#E5E7E2"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />

                    {/* Nodes Rendering */}
                    {mapNodes.map((node) => {
                      const isActive = node.id === activeNodeId;
                      return (
                        <g
                          key={node.id}
                          onClick={() => setActiveNodeId(node.id)}
                          className="cursor-pointer group"
                        >
                          {/* Pulse halo if active */}
                          {isActive && (
                            <circle
                              cx={node.cx}
                              cy={node.cy}
                              r="20"
                              fill="#E8F2EC"
                              stroke="#1F6B45"
                              strokeWidth="1.5"
                            />
                          )}

                          {/* Outer node circle */}
                          <circle
                            cx={node.cx}
                            cy={node.cy}
                            r={isActive ? '11' : '8'}
                            fill={isActive ? '#1F6B45' : '#164A32'}
                            stroke="#FFFFFF"
                            strokeWidth="2.5"
                            className="transition-all duration-200"
                          />

                          {/* Node Label */}
                          <text
                            x={node.cx}
                            y={node.cy - 16}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="800"
                            fill={isActive ? '#164A32' : '#4A534D'}
                            fontFamily="Manrope, sans-serif"
                          >
                            {node.name.split(' ')[0]}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Micro Hint */}
                  <div className="absolute bottom-2 left-2 text-[10px] text-[#6B746D] bg-white/90 px-2 py-0.5 rounded border border-[#E5E7E2]">
                    Click any node to inspect live arrivals & buyers
                  </div>
                </div>
              </div>

              {/* Active Hub Dossier Strip */}
              <div className="p-5 space-y-3 bg-[#FFFFFF]">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#1F6B45]" />
                      <h4 className="font-extrabold text-sm text-[#17231D]">{activeNode.name}</h4>
                    </div>
                    <p className="text-xs text-[#6B746D] mt-0.5">{activeNode.role}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-[#6B746D] block">
                      Today’s Modal Rate
                    </span>
                    <span className="text-base font-extrabold text-[#1F6B45] block">
                      {activeNode.modalRate}
                    </span>
                  </div>
                </div>

                {/* Telemetry Metrics */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
                    <span className="text-[10px] text-[#6B746D] block">Daily Arrivals</span>
                    <span className="font-bold text-[#17231D]">{activeNode.arrivals}</span>
                  </div>
                  <div className="p-2 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
                    <span className="text-[10px] text-[#6B746D] block">Active Buyers</span>
                    <span className="font-bold text-[#1F6B45]">{activeNode.buyersActive} Verified</span>
                  </div>
                  <div className="p-2 bg-[#FAFAF7] rounded-lg border border-[#E5E7E2]">
                    <span className="text-[10px] text-[#6B746D] block">Trend</span>
                    <span className="font-bold text-[#164A32]">{activeNode.change}</span>
                  </div>
                </div>

                {/* Top Matched Enterprise */}
                <div className="pt-2 border-t border-[#E5E7E2] flex items-center justify-between text-xs">
                  <span className="text-[#6B746D] text-[11px]">
                    Top Procurement Bid:{' '}
                    <strong className="text-[#17231D]">{activeNode.topBuyer}</strong>
                  </span>
                  <Link
                    href="/market-intelligence"
                    className="text-[#1F6B45] font-bold hover:underline flex items-center gap-1 text-[11px]"
                  >
                    <span>View Rate History</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Bottom Statewide Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E5E7E2]">
          <div className="p-4 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[10px] text-[#6B746D] uppercase font-bold block">Central Network</span>
            <span className="text-xl font-extrabold text-[#17231D] mt-0.5 block">14 APMC Mandis</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-0.5 block">Electronic modal rates</span>
          </div>

          <div className="p-4 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[10px] text-[#6B746D] uppercase font-bold block">Verified Buyers</span>
            <span className="text-xl font-extrabold text-[#17231D] mt-0.5 block">1,280+ Enterprises</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-0.5 block">Food processors & retail</span>
          </div>

          <div className="p-4 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[10px] text-[#6B746D] uppercase font-bold block">Payment Security</span>
            <span className="text-xl font-extrabold text-[#164A32] mt-0.5 block">100% Escrow</span>
            <span className="text-[11px] text-[#164A32] font-semibold mt-0.5 block">&lt; 1-hour bank release</span>
          </div>

          <div className="p-4 bg-white border border-[#E5E7E2] rounded-xl">
            <span className="text-[10px] text-[#6B746D] uppercase font-bold block">Legal Protection</span>
            <span className="text-xl font-extrabold text-[#17231D] mt-0.5 block">Section 12-A</span>
            <span className="text-[11px] text-[#1F6B45] font-semibold mt-0.5 block">Statutory MSAMB backing</span>
          </div>
        </div>
      </section>
    </div>
  );
}
