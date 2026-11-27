import { OpportunityRecommendation, QualityGrade } from '@/types';

export interface RecommendationQuery {
  crop: string;
  quantityKg: number;
  qualityGrade: QualityGrade;
  location: string;
  expectedSellingDate?: string;
  preferredDistanceKm?: number;
}

export const generateRecommendations = (
  query: RecommendationQuery
): OpportunityRecommendation[] => {
  const { crop, quantityKg, qualityGrade, location } = query;
  const isTomato = crop.toLowerCase().includes('tomato');

  // Baseline prices for realistic Maharashtra context
  const basePrice = isTomato ? 27.5 : 24.0;

  // 1. Top Recommended Pick: Agro Foods Pvt. Ltd. (as required by demo flow)
  const agroPrice = isTomato ? 28.75 : basePrice * 1.08;
  const agroGross = agroPrice * quantityKg;
  const agroDistance = 19;
  const agroTransportCost = 2500;
  const agroNet = agroGross - agroTransportCost;

  const topPick: OpportunityRecommendation = {
    id: 'opp-agro-foods',
    buyerId: 'buyer-agro-foods',
    name: 'Agro Foods Pvt. Ltd.',
    type: 'Direct Buyer',
    crop: crop || 'Tomato',
    quantityKg,
    offeredPricePerKg: agroPrice,
    distanceKm: agroDistance,
    transportCost: agroTransportCost,
    expectedGross: agroGross,
    expectedNet: agroNet,
    demandLevel: 'High',
    buyerReliabilityScore: 96,
    pickupAvailable: true,
    qualityRequirement: qualityGrade || 'Grade A',
    paymentTerms: 'Immediate Direct Transfer upon Inspection',
    overallScore: 92,
    isTopPick: true,
    scoreBreakdown: {
      priceCompetitiveness: 94,
      distanceEfficiency: 88,
      demandIntensity: 91,
      buyerReliability: 96,
      quantityMatch: 100,
    },
    reason:
      'Highest estimated net realization (₹28.75/kg) with doorstep pickup, high verified payment reliability (4.8/5), and 100% quantity absorption.',
  };

  // 2. FreshMart Supermarkets
  const freshPrice = isTomato ? 28.2 : basePrice * 1.03;
  const freshQty = Math.min(quantityKg, 1200);
  const freshGross = freshPrice * freshQty;
  const freshDistance = 15;
  const freshTransport = 1800;
  const freshNet = freshGross - freshTransport;

  const freshMart: OpportunityRecommendation = {
    id: 'opp-fresh-mart',
    buyerId: 'buyer-fresh-mart',
    name: 'FreshMart Retail Chain',
    type: 'Direct Buyer',
    crop: crop || 'Tomato',
    quantityKg: freshQty,
    offeredPricePerKg: freshPrice,
    distanceKm: freshDistance,
    transportCost: freshTransport,
    expectedGross: freshGross,
    expectedNet: freshNet,
    demandLevel: 'Moderate',
    buyerReliabilityScore: 92,
    pickupAvailable: true,
    qualityRequirement: 'Grade A',
    paymentTerms: 'T+1 Escrow Settlement',
    overallScore: 86,
    isTopPick: false,
    scoreBreakdown: {
      priceCompetitiveness: 89,
      distanceEfficiency: 92,
      demandIntensity: 84,
      buyerReliability: 92,
      quantityMatch: quantityKg <= 1200 ? 100 : 60,
    },
    reason:
      'Close proximity (15 km) with reliable payment, though partial absorption (max 1,200 kg).',
  };

  // 3. Pimpalgaon APMC Mandi (Market B from prompt)
  const mandiBPrice = isTomato ? 28.0 : basePrice * 1.02;
  const mandiBGross = mandiBPrice * quantityKg;
  const mandiBDistance = 32;
  const mandiBTransport = 4000;
  const mandiBNet = mandiBGross - mandiBTransport;

  const mandiB: OpportunityRecommendation = {
    id: 'opp-mandi-b',
    buyerId: 'mandi-pimpalgaon',
    name: 'Pimpalgaon Baswant APMC',
    type: 'Mandi APMC',
    crop: crop || 'Tomato',
    quantityKg,
    offeredPricePerKg: mandiBPrice,
    distanceKm: mandiBDistance,
    transportCost: mandiBTransport,
    expectedGross: mandiBGross,
    expectedNet: mandiBNet,
    demandLevel: 'High',
    buyerReliabilityScore: 88,
    pickupAvailable: false,
    qualityRequirement: 'Grade B',
    paymentTerms: 'Same day Mandi Commission settlement',
    overallScore: 84,
    isTopPick: false,
    scoreBreakdown: {
      priceCompetitiveness: 88,
      distanceEfficiency: 79,
      demandIntensity: 90,
      buyerReliability: 88,
      quantityMatch: 100,
    },
    reason:
      'Strong daily auction volume with rising trend; requires self-arranged transport (32 km).',
  };

  // 4. Green Foods Processing
  const greenPrice = isTomato ? 27.9 : basePrice * 1.0;
  const greenGross = greenPrice * quantityKg;
  const greenDistance = 24;
  const greenTransport = 2600;
  const greenNet = greenGross - greenTransport;

  const greenFoods: OpportunityRecommendation = {
    id: 'opp-green-foods',
    buyerId: 'buyer-green-foods',
    name: 'Green Foods Processing Hub',
    type: 'Institutional Buyer',
    crop: crop || 'Tomato',
    quantityKg,
    offeredPricePerKg: greenPrice,
    distanceKm: greenDistance,
    transportCost: greenTransport,
    expectedGross: greenGross,
    expectedNet: greenNet,
    demandLevel: 'Very High',
    buyerReliabilityScore: 90,
    pickupAvailable: false,
    qualityRequirement: 'Grade B',
    paymentTerms: 'Weekly batch disbursement',
    overallScore: 82,
    isTopPick: false,
    scoreBreakdown: {
      priceCompetitiveness: 85,
      distanceEfficiency: 82,
      demandIntensity: 95,
      buyerReliability: 90,
      quantityMatch: 100,
    },
    reason:
      'Large processing appetite accepts slightly variable grading without heavy deductions.',
  };

  return [topPick, freshMart, mandiB, greenFoods];
};
