import { BuyerRequirement } from '@/types';

export const mockBuyerRequirements: BuyerRequirement[] = [
  {
    id: 'req-agro-foods-01',
    buyerId: 'buyer-agro-foods',
    buyerName: 'Agro Foods Pvt. Ltd.',
    buyerRating: 4.8,
    crop: 'Tomato',
    variety: 'Hybrid Vaishali / Abhinav',
    minQuantityKg: 1500,
    maxQuantityKg: 5000,
    offeredPriceRange: { min: 27.5, max: 29.0 },
    qualityGrade: 'Grade A',
    pickupAvailable: true,
    location: 'Ambad MIDC, Nashik',
    district: 'Nashik',
    radiusKm: 50,
    paymentTerms: 'Immediate upon electronic weightbridge verification',
    status: 'active',
    matchedListingsCount: 3,
  },
  {
    id: 'req-fresh-mart-02',
    buyerId: 'buyer-fresh-mart',
    buyerName: 'FreshMart Retail Chain',
    buyerRating: 4.6,
    crop: 'Tomato',
    variety: 'Table Tomato Grade A',
    minQuantityKg: 800,
    maxQuantityKg: 2500,
    offeredPriceRange: { min: 27.0, max: 28.5 },
    qualityGrade: 'Grade A',
    pickupAvailable: true,
    location: 'Satpur MIDC, Nashik',
    district: 'Nashik',
    radiusKm: 35,
    paymentTerms: 'T+1 direct escrow release',
    status: 'active',
    matchedListingsCount: 4,
  },
  {
    id: 'req-green-root-03',
    buyerId: 'buyer-green-foods',
    buyerName: 'Green Foods Processing Hub',
    buyerRating: 4.5,
    crop: 'Tomato',
    variety: 'Processing / Puree Quality',
    minQuantityKg: 2000,
    maxQuantityKg: 15000,
    offeredPriceRange: { min: 26.5, max: 28.0 },
    qualityGrade: 'Grade B',
    pickupAvailable: false,
    location: 'Sinnar Industrial Estate, Nashik',
    district: 'Nashik',
    radiusKm: 60,
    paymentTerms: 'Weekly bank disbursement',
    status: 'active',
    matchedListingsCount: 6,
  },
  {
    id: 'req-sahyadri-04',
    buyerId: 'buyer-sahyadri',
    buyerName: 'Sahyadri Consortium Exports',
    buyerRating: 4.9,
    crop: 'Grapes',
    variety: 'Thompson Seedless',
    minQuantityKg: 3000,
    maxQuantityKg: 20000,
    offeredPriceRange: { min: 65.0, max: 78.0 },
    qualityGrade: 'Export Quality',
    pickupAvailable: true,
    location: 'Mohadi, Dindori, Nashik',
    district: 'Nashik',
    radiusKm: 45,
    paymentTerms: 'Phased payment with quality bonus',
    status: 'active',
    matchedListingsCount: 8,
  },
  {
    id: 'req-maharashtra-onion-05',
    buyerId: 'buyer-krishi-onion',
    buyerName: 'Deccan Agri Exports Hub',
    buyerRating: 4.7,
    crop: 'Onion',
    variety: 'Nashik Red / Garwa',
    minQuantityKg: 5000,
    maxQuantityKg: 50000,
    offeredPriceRange: { min: 18.0, max: 22.5 },
    qualityGrade: 'Grade A',
    pickupAvailable: true,
    location: 'Lasalgaon Sub-hub, Nashik',
    district: 'Nashik',
    radiusKm: 75,
    paymentTerms: 'Instant token + balance on dispatch',
    status: 'active',
    matchedListingsCount: 12,
  },
];

export interface MatchScoreResult {
  requirement: BuyerRequirement;
  matchScore: number;
  cropMatch: boolean;
  quantityMatch: boolean;
  qualityMatch: boolean;
  estimatedOfferPrice: number;
}

export const matchBuyersForListing = (
  crop: string,
  quantityKg: number,
  qualityGrade: string
): MatchScoreResult[] => {
  return mockBuyerRequirements
    .filter((req) => req.crop.toLowerCase() === crop.toLowerCase())
    .map((req) => {
      const cropMatch = true;
      const quantityMatch =
        quantityKg >= req.minQuantityKg && quantityKg <= req.maxQuantityKg;
      const qualityMatch = req.qualityGrade === qualityGrade;

      let score = 70;
      if (quantityMatch) score += 15;
      if (qualityMatch) score += 15;

      const estimatedOfferPrice =
        qualityMatch && quantityMatch
          ? req.offeredPriceRange.max
          : (req.offeredPriceRange.min + req.offeredPriceRange.max) / 2;

      return {
        requirement: req,
        matchScore: score,
        cropMatch,
        quantityMatch,
        qualityMatch,
        estimatedOfferPrice,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
};
