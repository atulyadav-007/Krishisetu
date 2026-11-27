'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import {
  MapPin,
  Store,
  Building2,
  Warehouse,
  Truck,
  Layers,
  Compass,
  Navigation,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

interface MapMarker {
  id: string;
  name: string;
  type: 'farmer' | 'buyer' | 'mandi' | 'storage';
  xPct: number; // Position percentage across Maharashtra map canvas
  yPct: number;
  district: string;
  priceOrRate?: string;
  distanceFromFarmerKm?: number;
  details: string;
  statusText?: string;
}

const mapMarkers: MapMarker[] = [
  {
    id: 'm-farmer',
    name: "Ramesh Kumar's Farm",
    type: 'farmer',
    xPct: 38,
    yPct: 36,
    district: 'Chandwad, Nashik',
    details: 'Origin: 2,000 kg Tomato (Grade A) harvested today.',
    statusText: 'Origin Point',
  },
  {
    id: 'm-agro-foods',
    name: 'Agro Foods Pvt. Ltd.',
    type: 'buyer',
    xPct: 42,
    yPct: 42,
    district: 'Ambad MIDC, Nashik',
    priceOrRate: '₹28.75/kg',
    distanceFromFarmerKm: 19,
    details: 'Verified Buyer • Doorstep Pickup • Net Return: ₹53,000',
    statusText: 'Top Recommended Match (92/100)',
  },
  {
    id: 'm-pimpalgaon',
    name: 'Pimpalgaon Baswant APMC',
    type: 'mandi',
    xPct: 41,
    yPct: 34,
    district: 'Pimpalgaon, Nashik',
    priceOrRate: '₹28.00/kg',
    distanceFromFarmerKm: 32,
    details: 'Asia’s premier onion & tomato mandi • Daily arrival: 210 Tonnes',
    statusText: 'Mandi B (Recommended APMC)',
  },
  {
    id: 'm-nashik-apmc',
    name: 'Nashik City APMC',
    type: 'mandi',
    xPct: 36,
    yPct: 40,
    district: 'Panchavati, Nashik',
    priceOrRate: '₹25.00/kg',
    distanceFromFarmerKm: 12,
    details: 'Local spot auction • Net Return: ₹47,500 after transport',
    statusText: 'Mandi A (12 km)',
  },
  {
    id: 'm-cold-storage',
    name: 'Nashik District Cold Storage',
    type: 'storage',
    xPct: 35,
    yPct: 38,
    district: 'Dindori Road, Nashik',
    priceOrRate: '₹0.80/kg/day',
    distanceFromFarmerKm: 8,
    details: '1,500 T capacity • Temperature controlled 4-8°C • Available now',
    statusText: 'Cold Chain Node',
  },
  {
    id: 'm-pune-apmc',
    name: 'Pune Gultekdi Market Yard',
    type: 'mandi',
    xPct: 44,
    yPct: 62,
    district: 'Gultekdi, Pune',
    priceOrRate: '₹30.00/kg',
    distanceFromFarmerKm: 70,
    details: 'High gross rate but ₹9,000 transit cost eats profit margins',
    statusText: 'Mandi C (70 km)',
  },
  {
    id: 'm-vashi-apmc',
    name: 'Vashi Terminal Market',
    type: 'mandi',
    xPct: 29,
    yPct: 53,
    district: 'Navi Mumbai',
    priceOrRate: '₹31.50/kg',
    distanceFromFarmerKm: 185,
    details: 'Mega-metro consumption demand • High logistics requirement',
    statusText: 'Terminal APMC',
  },
  {
    id: 'm-nagpur',
    name: 'Nagpur Cotton & Orange Mandi',
    type: 'mandi',
    xPct: 82,
    yPct: 30,
    district: 'Kalamna, Nagpur',
    priceOrRate: '₹42.00/kg',
    distanceFromFarmerKm: 620,
    details: 'Eastern Maharashtra trading hub for citrus & pulses',
    statusText: 'Vidarbha Hub',
  },
  {
    id: 'm-kolhapur',
    name: 'Kolhapur Shahu Market Yard',
    type: 'mandi',
    xPct: 40,
    yPct: 80,
    district: 'Kolhapur',
    priceOrRate: '₹27.50/kg',
    distanceFromFarmerKm: 340,
    details: 'Southern belt aggregation center for jaggery & vegetables',
    statusText: 'Western MH Hub',
  },
];

export const MarketMap: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker>(mapMarkers[1]); // Agro Foods default
  const [filterType, setFilterType] = useState<string>('all');

  const filteredMarkers = mapMarkers.filter((m) => {
    if (filterType === 'all') return true;
    return m.type === filterType;
  });

  const getMarkerColor = (type: MapMarker['type']) => {
    switch (type) {
      case 'farmer':
        return 'bg-[#17231D] text-white ring-2 ring-white';
      case 'buyer':
        return 'bg-[#1F6B45] text-white ring-2 ring-[#E8F2EC]';
      case 'mandi':
        return 'bg-[#C78A24] text-white ring-2 ring-white';
      case 'storage':
        return 'bg-[#2B7A9F] text-white ring-2 ring-white';
    }
  };

  const getMarkerIcon = (type: MapMarker['type']) => {
    switch (type) {
      case 'farmer':
        return <MapPin className="w-3.5 h-3.5" />;
      case 'buyer':
        return <Building2 className="w-3.5 h-3.5" />;
      case 'mandi':
        return <Store className="w-3.5 h-3.5" />;
      case 'storage':
        return <Warehouse className="w-3.5 h-3.5" />;
    }
  };

  return (
    <Card noPadding className="overflow-hidden border border-[#E5E7E2]">
      {/* Top Map Toolbar */}
      <div className="p-4 bg-white border-b border-[#E5E7E2] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#1F6B45]" />
            <h3 className="text-sm font-bold text-[#17231D]">
              Maharashtra Market Geographic Intelligence
            </h3>
          </div>
          <p className="text-xs text-[#6B746D] mt-0.5">
            Spatial price realization, verified buyers, APMC mandis & cold chains
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 text-xs bg-[#FAFAF7] p-1 rounded-lg border border-[#E5E7E2]">
          {[
            { id: 'all', label: 'All Points' },
            { id: 'buyer', label: 'Buyers' },
            { id: 'mandi', label: 'APMCs' },
            { id: 'storage', label: 'Cold Chains' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilterType(btn.id)}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                filterType === btn.id
                  ? 'bg-[#1F6B45] text-white'
                  : 'text-[#6B746D] hover:text-[#17231D]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Map Visual Area */}
      <div className="relative w-full h-[400px] sm:h-[460px] bg-[#F4F3EE] overflow-hidden select-none">
        {/* Crisp Stylized Maharashtra Outline SVG Vector */}
        <svg
          viewBox="0 0 1000 650"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
        >
          {/* Subtle Grid Lines */}
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E5E7E2" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />

          {/* Maharashtra Boundary Path */}
          <path
            d="M260 220 C 310 180, 420 170, 520 180 C 620 190, 750 160, 840 210 C 890 240, 880 320, 840 370 C 800 420, 720 440, 650 430 C 580 420, 520 460, 480 500 C 440 540, 390 560, 350 540 C 300 510, 290 420, 270 360 C 250 300, 230 250, 260 220 Z"
            fill="#EAE8DF"
            stroke="#D3CFBF"
            strokeWidth="2.5"
          />

          {/* District Division Accents */}
          <path d="M380 280 Q 420 330 450 370" stroke="#DDD8C7" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          <path d="M450 370 Q 520 380 600 350" stroke="#DDD8C7" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          <path d="M350 360 Q 380 430 420 480" stroke="#DDD8C7" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />

          {/* Active Recommended Logistics Corridor (Chandwad -> Agro Foods Ambad) */}
          <line
            x1="380"
            y1="234"
            x2="420"
            y2="273"
            stroke="#1F6B45"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          {/* Corridor to Pimpalgaon */}
          <line
            x1="380"
            y1="234"
            x2="410"
            y2="221"
            stroke="#C78A24"
            strokeWidth="2"
            strokeDasharray="4 3"
          />

          {/* Region Watermarks */}
          <text x="360" y="270" fill="#999380" fontSize="13" fontWeight="bold" letterSpacing="1">
            NASHIK AGRI-CLUSTER
          </text>
          <text x="440" y="420" fill="#999380" fontSize="12" fontWeight="bold" letterSpacing="1">
            PUNE METRO
          </text>
          <text x="740" y="270" fill="#999380" fontSize="12" fontWeight="bold" letterSpacing="1">
            VIDARBHA BELT
          </text>
          <text x="370" y="520" fill="#999380" fontSize="12" fontWeight="bold" letterSpacing="1">
            WESTERN MH
          </text>
        </svg>

        {/* Interactive Location Markers */}
        {filteredMarkers.map((marker) => {
          const isSelected = selectedMarker.id === marker.id;
          return (
            <div
              key={marker.id}
              onClick={() => setSelectedMarker(marker)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 transition-transform hover:scale-110"
              style={{ left: `${marker.xPct}%`, top: `${marker.yPct}%` }}
            >
              {/* Marker pin */}
              <div
                className={`p-1.5 rounded-full flex items-center justify-center shadow-md ${getMarkerColor(
                  marker.type
                )} ${isSelected ? 'scale-125 ring-3 ring-[#17231D]' : ''}`}
                title={marker.name}
              >
                {getMarkerIcon(marker.type)}
              </div>

              {/* Marker Label */}
              <div
                className={`mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap border ${
                  isSelected
                    ? 'bg-[#17231D] text-white border-[#17231D]'
                    : 'bg-white text-[#17231D] border-[#E5E7E2]'
                }`}
              >
                {marker.name.split(' ')[0]} {marker.priceOrRate && `• ${marker.priceOrRate}`}
              </div>
            </div>
          );
        })}

        {/* Selected Marker Detail Card Float */}
        {selectedMarker && (
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-96 bg-white/95 backdrop-blur-xs border border-[#E5E7E2] rounded-xl p-4 shadow-lg z-20">
            <div className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-[#E5E7E2]">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#1F6B45] tracking-wider block">
                  {selectedMarker.statusText || selectedMarker.type.toUpperCase()}
                </span>
                <h4 className="text-sm font-bold text-[#17231D] leading-tight">
                  {selectedMarker.name}
                </h4>
                <p className="text-[11px] text-[#6B746D]">{selectedMarker.district}</p>
              </div>
              {selectedMarker.priceOrRate && (
                <div className="text-right">
                  <span className="text-sm font-extrabold text-[#1F6B45]">
                    {selectedMarker.priceOrRate}
                  </span>
                  {selectedMarker.distanceFromFarmerKm && (
                    <span className="text-[10px] text-[#6B746D] block">
                      {selectedMarker.distanceFromFarmerKm} km away
                    </span>
                  )}
                </div>
              )}
            </div>

            <p className="text-xs text-[#4A534D] mb-3 leading-relaxed">
              {selectedMarker.details}
            </p>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[11px] text-[#6B746D] flex items-center gap-1">
                <Navigation className="w-3 h-3 text-[#1F6B45]" />
                Optimal Route: NH-848 Transit
              </span>
              {selectedMarker.type === 'buyer' && (
                <Badge variant="success" size="sm">
                  Pickup Available
                </Badge>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Legend footer */}
      <div className="p-3 bg-white border-t border-[#E5E7E2] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A534D]">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#17231D]" />
            <span>Farmer Origin</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1F6B45]" />
            <span>Verified Direct Buyer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C78A24]" />
            <span>APMC Mandi Auction</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2B7A9F]" />
            <span>Cold Storage Hub</span>
          </div>
        </div>
        <span className="text-[11px] text-[#6B746D]">
          Active Corridor: Nashik Dugaon Farm ➔ Ambad MIDC (19 km)
        </span>
      </div>
    </Card>
  );
};

export default MarketMap;
