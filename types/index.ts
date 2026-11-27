export type UserRole = 'farmer' | 'fpo' | 'buyer' | 'logistics' | 'storage' | 'admin';

export type Language = 'en' | 'hi' | 'mr';

export type QualityGrade = 'Grade A' | 'Grade B' | 'Grade C' | 'Export Quality' | 'Fair Average Quality (FAQ)';

export type SellingPreference = 'Mandi' | 'Direct Buyer' | 'FPO Aggregation' | 'Any';

export type OfferStatus = 'pending' | 'countered' | 'accepted' | 'rejected' | 'expired';

export type DealStatus = 'deal_confirmed' | 'logistics_pending' | 'in_transit' | 'delivered' | 'payment_pending' | 'completed' | 'cancelled';

export type Priority = 'info' | 'important' | 'action_required';

export type GrievanceCategory = 'Payment' | 'Quality' | 'Delivery' | 'Buyer' | 'Logistics' | 'Other';

export type GrievanceStatus = 'Open' | 'Under Review' | 'Resolved';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  phone: string;
  email?: string;
  location: string;
  district: string;
  state: string;
  avatarUrl?: string;
  isVerified: boolean;
}

export interface FarmerProfile extends User {
  role: 'farmer';
  landAreaAcres: number;
  kisanCreditCardNo?: string;
  primaryCrops: string[];
  bankLinked: boolean;
}

export interface FPOProfile extends User {
  role: 'fpo';
  registrationNo: string;
  memberFarmersCount: number;
  coveredVillages: number;
  annualCapacityKg: number;
}

export interface BuyerProfile extends User {
  role: 'buyer';
  companyName: string;
  gstin: string;
  buyerType: 'Food Processor' | 'Modern Retailer' | 'Exporters' | 'Wholesaler' | 'Institutional';
  reliabilityRating: number;
  totalDealsCompleted: number;
  paymentReliabilityPct: number;
}

export interface ProduceListing {
  id: string;
  farmerId: string;
  farmerName: string;
  crop: string;
  variety: string;
  quantityKg: number;
  qualityGrade: QualityGrade;
  location: string;
  district: string;
  expectedSellingDate: string;
  preferredDistanceKm: number;
  sellingMethod: SellingPreference;
  askingPricePerKg?: number;
  status: 'active' | 'matched' | 'sold' | 'cancelled';
  listedDate: string;
  imageUrl?: string;
}

export interface ProduceLot {
  id: string;
  fpoId: string;
  fpoName: string;
  crop: string;
  variety: string;
  totalQuantityKg: number;
  contributingFarmersCount: number;
  qualityGrade: QualityGrade;
  hubLocation: string;
  targetPricePerKg: number;
  status: 'pooling' | 'ready_for_bidding' | 'allocated' | 'dispatched';
  createdDate: string;
}

export interface MarketPrice {
  marketId: string;
  marketName: string;
  district: string;
  distanceKm: number;
  crop: string;
  currentPricePerKg: number;
  modalPricePerKg: number;
  minPricePerKg: number;
  maxPricePerKg: number;
  dailyArrivalTonnes: number;
  trend: 'Rising' | 'Stable' | 'Falling';
  estimatedTransportCost: number;
  estimatedNetReturn: number;
  isRecommended?: boolean;
}

export interface PricePoint {
  date: string;
  dayLabel: string;
  price: number;
  predictedMin?: number;
  predictedMax?: number;
}

export interface RecommendationScoreBreakdown {
  priceCompetitiveness: number; // 0-100
  distanceEfficiency: number;   // 0-100
  demandIntensity: number;       // 0-100
  buyerReliability: number;     // 0-100
  quantityMatch: number;        // 0-100
}

export interface OpportunityRecommendation {
  id: string;
  buyerId: string;
  name: string;
  type: 'Direct Buyer' | 'Mandi APMC' | 'Institutional Buyer' | 'FPO Aggregation';
  crop: string;
  quantityKg: number;
  offeredPricePerKg: number;
  distanceKm: number;
  transportCost: number;
  expectedGross: number;
  expectedNet: number;
  demandLevel: 'High' | 'Moderate' | 'Very High';
  buyerReliabilityScore: number;
  pickupAvailable: boolean;
  qualityRequirement: QualityGrade;
  paymentTerms: string;
  overallScore: number; // 0-100
  scoreBreakdown: RecommendationScoreBreakdown;
  reason: string;
  isTopPick?: boolean;
}

export interface BuyerRequirement {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerRating: number;
  crop: string;
  variety?: string;
  minQuantityKg: number;
  maxQuantityKg: number;
  offeredPriceRange: {
    min: number;
    max: number;
  };
  qualityGrade: QualityGrade;
  pickupAvailable: boolean;
  location: string;
  district: string;
  radiusKm: number;
  paymentTerms: string;
  status: 'active' | 'fulfilled' | 'closed';
  matchedListingsCount: number;
}

export interface NegotiationMessage {
  id: string;
  sender: 'farmer' | 'buyer';
  senderName: string;
  timestamp: string;
  message: string;
  offerPrice?: number;
  isCounterOffer?: boolean;
}

export interface NegotiationSession {
  id: string;
  produceId: string;
  crop: string;
  quantityKg: number;
  farmerId: string;
  farmerName: string;
  buyerId: string;
  buyerName: string;
  currentOfferPrice: number;
  lastCounterPrice?: number;
  status: 'active' | 'accepted' | 'rejected';
  messages: NegotiationMessage[];
}

export interface DealAgreement {
  id: string; // e.g. "KS-2026-000182"
  produceId: string;
  crop: string;
  quantityKg: number;
  pricePerKg: number;
  totalGrossAmount: number;
  farmerId: string;
  farmerName: string;
  buyerId: string;
  buyerName: string;
  buyerRating: number;
  pickupDate: string;
  pickupTime: string;
  qualityGrade: QualityGrade;
  paymentTerms: string;
  status: DealStatus;
  confirmedAt: string;
  logisticsBookingId?: string;
}

export interface LogisticsProvider {
  id: string;
  name: string;
  vehicleType: string;
  capacityKg: number;
  rating: number;
  priceEstimate: number;
  distanceKm: number;
  pickupAvailability: string;
  contactPhone: string;
  isInsured: boolean;
}

export interface LogisticsBooking {
  id: string;
  dealId: string;
  providerId: string;
  providerName: string;
  driverName: string;
  driverPhone: string;
  vehicleNo: string;
  estimatedFee: number;
  status: 'booked' | 'vehicle_assigned' | 'pickup_completed' | 'in_transit' | 'delivered';
  currentMilestoneIndex: number; // 0 to 4
  pickupLocation: string;
  dropLocation: string;
  eta: string;
}

export interface StorageFacility {
  id: string;
  name: string;
  facilityType: 'Cold Storage' | 'Dry Storage Warehouse' | 'Controlled Atmosphere';
  location: string;
  district: string;
  distanceKm: number;
  dailyRatePerKg: number;
  totalCapacityTonnes: number;
  availableCapacityTonnes: number;
  suitableCrops: string[];
  temperatureRange: string;
  contactPhone: string;
}

export interface StorageBooking {
  id: string;
  facilityId: string;
  facilityName: string;
  farmerId: string;
  crop: string;
  quantityKg: number;
  startDate: string;
  durationDays: number;
  dailyRate: number;
  totalCost: number;
  status: 'active' | 'completed' | 'cancelled';
}

export interface DeliveryRecord {
  dealId: string;
  expectedQuantityKg: number;
  deliveredQuantityKg: number;
  qualityGradeConfirmed: QualityGrade;
  inspectedAt: string;
  buyerConfirmed: boolean;
  farmerConfirmed: boolean;
  notes?: string;
}

export interface PaymentRecord {
  dealId: string;
  grossAmount: number;
  transportFee: number;
  handlingCharges: number;
  netRealization: number;
  status: 'processing' | 'completed';
  paymentMode: 'Direct Bank Transfer (NEFT/RTGS)' | 'Kisan Digital Escrow';
  completedAt?: string;
  referenceNo?: string;
}

export interface TransactionSummary {
  id: string;
  crop: string;
  buyerName: string;
  farmerName: string;
  quantityKg: number;
  pricePerKg: number;
  netAmount: number;
  status: 'Completed' | 'In Transit' | 'Payment Pending' | 'Negotiation' | 'Cancelled';
  date: string;
}

export interface GrievanceRecord {
  id: string;
  ticketNo: string;
  userName: string;
  userRole: UserRole;
  category: GrievanceCategory;
  priority: Priority;
  title: string;
  description: string;
  status: GrievanceStatus;
  reportedDate: string;
  resolutionNote?: string;
}

export interface AlertNotification {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  category: 'price' | 'offer' | 'logistics' | 'system';
}

export interface DistrictMarketData {
  district: string;
  activeMandis: number;
  activeFarmers: number;
  primaryProduce: string;
  modalPrice: number;
  dailyArrivalsTonnes: number;
  priceTrend: 'Rising' | 'Stable' | 'Falling';
  supplyStatus: 'Surplus' | 'Balanced' | 'Deficit';
}
