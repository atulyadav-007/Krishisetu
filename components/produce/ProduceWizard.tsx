'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useKrishiStore } from '@/services/mockDataStore';
import AnalysisLoadingOverlay from './AnalysisLoadingOverlay';
import {
  Sprout,
  Scale,
  Award,
  MapPin,
  Calendar,
  Settings2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Upload,
  Info,
} from 'lucide-react';
import { QualityGrade, SellingPreference } from '@/types';
import { formatINR } from '@/utils/formatters';

const cropsList = [
  { name: 'Tomato', varieties: ['Hybrid Vaishali', 'Abhinav', 'Local Desi', 'Roma'] },
  { name: 'Onion', varieties: ['Garwa (Red)', 'Pol (Kharif)', 'White Onion'] },
  { name: 'Soybean', varieties: ['JS 335', 'Phule Kalyani', 'MACS 1188'] },
  { name: 'Grapes', varieties: ['Thompson Seedless', 'Sharad Seedless', 'Tas-A-Ganesh'] },
  { name: 'Cotton', varieties: ['Bt Cotton (Long Staple)', 'Medium Staple'] },
  { name: 'Wheat', varieties: ['Lokwan', 'Sharbati', 'Kundan'] },
  { name: 'Pomegranate', varieties: ['Bhagwa', 'Arakta', 'Ganesh'] },
];

const gradesList: QualityGrade[] = [
  'Grade A',
  'Grade B',
  'Grade C',
  'Export Quality',
  'Fair Average Quality (FAQ)',
];

const sellingMethods: SellingPreference[] = [
  'Direct Buyer',
  'Mandi',
  'FPO Aggregation',
  'Any',
];

export const ProduceWizard: React.FC = () => {
  const { addProduceListing } = useKrishiStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCrop, setSelectedCrop] = useState('Tomato');
  const [selectedVariety, setSelectedVariety] = useState('Hybrid Vaishali');
  const [quantityKg, setQuantityKg] = useState<number>(2000);
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>('Grade A');
  const [location, setLocation] = useState('Dugaon Farm, Chandwad');
  const [district, setDistrict] = useState('Nashik');
  const [sellingDate, setSellingDate] = useState('Within 3 days');
  const [preferredDistance, setPreferredDistance] = useState(50);
  const [sellingMethod, setSellingMethod] = useState<SellingPreference>('Direct Buyer');
  const [askingPrice, setAskingPrice] = useState<number>(28.5);

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const currentCropObj = cropsList.find((c) => c.name === selectedCrop) || cropsList[0];

  const estimatedMandiAverage = selectedCrop === 'Tomato' ? 28.0 : 22.0;
  const estimatedGrossPotential = quantityKg * (askingPrice || estimatedMandiAverage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduceListing({
      crop: selectedCrop,
      variety: selectedVariety,
      quantityKg,
      qualityGrade,
      location,
      district,
      expectedSellingDate: sellingDate,
      preferredDistanceKm: preferredDistance,
      sellingMethod,
      askingPricePerKg: askingPrice,
    });
    setIsAnalyzing(true);
  };

  const steps = [
    { num: 1, title: 'Crop', icon: Sprout },
    { num: 2, title: 'Quantity', icon: Scale },
    { num: 3, title: 'Quality', icon: Award },
    { num: 4, title: 'Location', icon: MapPin },
    { num: 5, title: 'Schedule', icon: Calendar },
    { num: 6, title: 'Preference', icon: Settings2 },
  ];

  return (
    <>
      {isAnalyzing && (
        <AnalysisLoadingOverlay
          cropName={selectedCrop}
          quantityKg={quantityKg}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Multi-step Form (8 cols) */}
        <div className="lg:col-span-8">
          <Card>
            {/* Step indicator header */}
            <div className="pb-6 mb-6 border-b border-[#E5E7E2]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F6B45]">
                  Step {currentStep} of 6
                </span>
                <span className="text-xs text-[#6B746D]">
                  {steps[currentStep - 1]?.title} Details
                </span>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {steps.map((s) => (
                  <div key={s.num} className="space-y-1">
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        s.num <= currentStep ? 'bg-[#1F6B45]' : 'bg-[#E5E7E2]'
                      }`}
                    />
                    <span
                      className={`hidden sm:block text-[10px] font-semibold truncate ${
                        s.num === currentStep ? 'text-[#1F6B45]' : 'text-[#6B746D]'
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step Form Body */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Crop & Variety */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <h3 className="text-lg font-bold text-[#17231D]">Select Crop & Variety</h3>
                  <p className="text-xs text-[#6B746D]">
                    Choose the commodity harvested or ready to dispatch.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {cropsList.map((c) => (
                      <button
                        type="button"
                        key={c.name}
                        onClick={() => {
                          setSelectedCrop(c.name);
                          setSelectedVariety(c.varieties[0]);
                        }}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          selectedCrop === c.name
                            ? 'bg-[#E8F2EC] border-[#1F6B45] text-[#164A32] font-bold'
                            : 'bg-white border-[#E5E7E2] hover:bg-[#FAFAF7] text-[#17231D]'
                        }`}
                      >
                        <span className="text-sm block">{c.name}</span>
                        <span className="text-[10px] text-[#6B746D] font-normal">
                          {c.varieties.length} varieties
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-3">
                    <label className="block text-xs font-bold text-[#17231D] mb-1">
                      Variety / Hybrid Line
                    </label>
                    <select
                      value={selectedVariety}
                      onChange={(e) => setSelectedVariety(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D] focus:ring-2 focus:ring-[#1F6B45] focus:outline-none"
                    >
                      {currentCropObj.varieties.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Quantity & Asking Rate */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <h3 className="text-lg font-bold text-[#17231D]">Harvest Quantity & Unit Price</h3>
                  <p className="text-xs text-[#6B746D]">
                    Specify total available volume ready for dispatch.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#17231D] mb-1">
                        Total Quantity (Kilograms)
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          step="100"
                          min="100"
                          value={quantityKg}
                          onChange={(e) => setQuantityKg(parseInt(e.target.value) || 0)}
                          className="w-full p-3 bg-white border border-[#E5E7E2] rounded-lg text-lg font-bold text-[#17231D] focus:ring-2 focus:ring-[#1F6B45] focus:outline-none"
                          required
                        />
                        <span className="absolute right-3 top-3.5 text-xs font-semibold text-[#6B746D]">
                          kg ({(quantityKg / 1000).toFixed(1)} Tonnes)
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#17231D] mb-1">
                        Target Price (₹/kg) <span className="font-normal text-[#6B746D]">(Optional)</span>
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.25"
                          value={askingPrice}
                          onChange={(e) => setAskingPrice(parseFloat(e.target.value) || 0)}
                          className="w-full p-3 bg-white border border-[#E5E7E2] rounded-lg text-lg font-bold text-[#1F6B45] focus:ring-2 focus:ring-[#1F6B45] focus:outline-none"
                        />
                        <span className="absolute right-3 top-3.5 text-xs font-semibold text-[#6B746D]">
                          ₹/kg
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Preset quick buttons */}
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-xs text-[#6B746D]">Quick Fill:</span>
                    {[1000, 2000, 5000, 10000].map((q) => (
                      <button
                        type="button"
                        key={q}
                        onClick={() => setQuantityKg(q)}
                        className="px-2.5 py-1 bg-[#FAFAF7] hover:bg-[#E8F2EC] border border-[#E5E7E2] rounded text-xs font-semibold text-[#17231D] cursor-pointer"
                      >
                        {q.toLocaleString('en-IN')} kg
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Quality & Photos */}
              {currentStep === 3 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <h3 className="text-lg font-bold text-[#17231D]">Quality Grade & Verification</h3>
                  <p className="text-xs text-[#6B746D]">
                    Select quality classification according to AGMARK / APMC standards.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {gradesList.map((g) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => setQualityGrade(g)}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          qualityGrade === g
                            ? 'bg-[#E8F2EC] border-[#1F6B45] font-bold text-[#164A32]'
                            : 'bg-white border-[#E5E7E2] hover:bg-[#FAFAF7] text-[#17231D]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm">{g}</span>
                          {qualityGrade === g && <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />}
                        </div>
                        <span className="text-[11px] text-[#6B746D] font-normal block mt-0.5">
                          {g === 'Grade A'
                            ? 'Optimal color, size uniform, <2% blemish'
                            : g === 'Grade B'
                            ? 'Acceptable for processing and canning'
                            : 'Standard spot auction specification'}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Mock Photo upload box */}
                  <div className="pt-2">
                    <label className="block text-xs font-bold text-[#17231D] mb-1">
                      Crate / Produce Photos (Optional Digital Refraction)
                    </label>
                    <div className="border-2 border-dashed border-[#E5E7E2] hover:border-[#1F6B45] rounded-xl p-6 text-center bg-[#FAFAF7] transition-colors cursor-pointer">
                      <Upload className="w-6 h-6 text-[#6B746D] mx-auto mb-1.5" />
                      <p className="text-xs font-semibold text-[#17231D]">
                        Click to upload farm produce photos
                      </p>
                      <p className="text-[11px] text-[#6B746D] mt-0.5">
                        Automated AI quality grading verification preview attached
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Location */}
              {currentStep === 4 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <h3 className="text-lg font-bold text-[#17231D]">Farm Origin & Dispatch Yard</h3>
                  <p className="text-xs text-[#6B746D]">
                    Specify location where logistics vehicles will collect the lot.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#17231D] mb-1">
                        Village / Farm Address
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#17231D] mb-1">
                          District (Maharashtra)
                        </label>
                        <select
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
                        >
                          {['Nashik', 'Pune', 'Ahmednagar', 'Kolhapur', 'Nagpur', 'Aurangabad'].map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#17231D] mb-1">
                          Max Preferred Distance
                        </label>
                        <select
                          value={preferredDistance}
                          onChange={(e) => setPreferredDistance(parseInt(e.target.value))}
                          className="w-full p-2.5 bg-white border border-[#E5E7E2] rounded-lg text-sm text-[#17231D]"
                        >
                          <option value={25}>Within 25 km</option>
                          <option value={50}>Within 50 km</option>
                          <option value={100}>Within 100 km</option>
                          <option value={250}>Anywhere in Maharashtra</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Schedule */}
              {currentStep === 5 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <h3 className="text-lg font-bold text-[#17231D]">Expected Selling Window</h3>
                  <p className="text-xs text-[#6B746D]">
                    Perishable commodities receive prioritized matching for urgent dispatches.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Immediate (Today)', 'Within 3 days', 'Within 7 days', 'Flexible'].map((w) => (
                      <button
                        type="button"
                        key={w}
                        onClick={() => setSellingDate(w)}
                        className={`p-3 rounded-xl border text-center transition-colors cursor-pointer ${
                          sellingDate === w
                            ? 'bg-[#E8F2EC] border-[#1F6B45] font-bold text-[#164A32]'
                            : 'bg-white border-[#E5E7E2] hover:bg-[#FAFAF7] text-[#17231D]'
                        }`}
                      >
                        <Calendar className="w-4 h-4 mx-auto mb-1 text-[#1F6B45]" />
                        <span className="text-xs block">{w}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Selling Preference */}
              {currentStep === 6 && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <h3 className="text-lg font-bold text-[#17231D]">Selling Channel Preference</h3>
                  <p className="text-xs text-[#6B746D]">
                    Indicate how you prefer to monetize this agricultural lot.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sellingMethods.map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setSellingMethod(m)}
                        className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                          sellingMethod === m
                            ? 'bg-[#E8F2EC] border-[#1F6B45] font-bold text-[#164A32]'
                            : 'bg-white border-[#E5E7E2] hover:bg-[#FAFAF7] text-[#17231D]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm">{m}</span>
                          {sellingMethod === m && <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />}
                        </div>
                        <p className="text-[11px] text-[#6B746D] font-normal mt-1 leading-tight">
                          {m === 'Direct Buyer'
                            ? 'Doorstep pickup, locked contract price, zero mandi commission'
                            : m === 'Mandi'
                            ? 'Open competitive auction at licensed APMC yard'
                            : m === 'FPO Aggregation'
                            ? 'Pool with fellow farmers for volume bargaining power'
                            : 'Match across all channels and rank by highest net return'}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step Navigation Controls */}
              <div className="pt-6 border-t border-[#E5E7E2] flex items-center justify-between">
                {currentStep > 1 ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    icon={<ArrowLeft className="w-4 h-4" />}
                  >
                    Back
                  </Button>
                ) : (
                  <div />
                )}

                {currentStep < 6 ? (
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="right"
                  >
                    Continue to Step {currentStep + 1}
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={<CheckCircle2 className="w-4 h-4" />}
                    iconPosition="right"
                  >
                    Submit & Find Best Opportunity
                  </Button>
                )}
              </div>
            </form>
          </Card>
        </div>

        {/* Right: Live Summary Panel (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <Card variant="subtle" className="sticky top-20">
            <h3 className="text-sm font-bold text-[#17231D] pb-3 mb-3 border-b border-[#E5E7E2]">
              Live Produce Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-[#6B746D]">
                <span>Commodity</span>
                <span className="font-bold text-[#17231D]">{selectedCrop}</span>
              </div>
              <div className="flex justify-between text-[#6B746D]">
                <span>Variety</span>
                <span className="font-bold text-[#17231D]">{selectedVariety}</span>
              </div>
              <div className="flex justify-between text-[#6B746D]">
                <span>Quantity</span>
                <span className="font-bold text-[#17231D]">
                  {quantityKg.toLocaleString('en-IN')} kg
                </span>
              </div>
              <div className="flex justify-between text-[#6B746D]">
                <span>Quality Grade</span>
                <span className="font-bold text-[#1F6B45]">{qualityGrade}</span>
              </div>
              <div className="flex justify-between text-[#6B746D]">
                <span>Target Price</span>
                <span className="font-bold text-[#17231D]">₹{askingPrice}/kg</span>
              </div>

              <div className="pt-3 border-t border-[#E5E7E2] flex items-baseline justify-between">
                <span className="text-xs font-bold text-[#17231D]">Est. Gross Potential</span>
                <span className="text-xl font-extrabold text-[#1F6B45]">
                  {formatINR(estimatedGrossPotential)}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5E7E2] bg-white p-3 rounded-lg border border-[#E5E7E2] text-xs text-[#4A534D] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#1F6B45] font-bold">
                <Info className="w-3.5 h-3.5" />
                <span>Market Insights for {selectedCrop}:</span>
              </div>
              <p>• Today’s Modal APMC Price: <strong>₹28.00/kg</strong></p>
              <p>• Verified Buyers Looking Now: <strong>3 Active</strong></p>
              <p>• Doorstep Pickup Carriers: <strong>Mahadev Transport (19 km)</strong></p>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default ProduceWizard;
