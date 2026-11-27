import { create } from 'zustand';
import {
  UserRole,
  Language,
  ProduceListing,
  OpportunityRecommendation,
  NegotiationSession,
  DealAgreement,
  LogisticsBooking,
  DeliveryRecord,
  PaymentRecord,
  GrievanceRecord,
  AlertNotification,
  TransactionSummary,
} from '@/types';
import {
  mockFarmerProduceListings,
  mockNearbyMarkets,
  mockLogisticsProviders,
  mockTransactions,
  mockAlerts,
  mockGrievances,
} from '@/data/mockData';
import { generateRecommendations } from './recommendationEngine';

interface KrishiState {
  currentRole: UserRole;
  currentLanguage: Language;
  produceListings: ProduceListing[];
  activeRecommendations: OpportunityRecommendation[];
  activeNegotiation: NegotiationSession;
  activeDeal: DealAgreement | null;
  activeLogistics: LogisticsBooking | null;
  activeDelivery: DeliveryRecord | null;
  activePayment: PaymentRecord | null;
  transactions: TransactionSummary[];
  alerts: AlertNotification[];
  grievances: GrievanceRecord[];
  buyerRatingGiven: number | null;
  buyerReviewText: string | null;

  // Actions
  setRole: (role: UserRole) => void;
  setLanguage: (lang: Language) => void;
  addProduceListing: (listing: Omit<ProduceListing, 'id' | 'status' | 'listedDate' | 'farmerId' | 'farmerName'>) => string;
  loadRecommendationsForListing: (listing: ProduceListing) => void;
  sendCounterOffer: (offerPrice: number, notes?: string) => void;
  acceptOfferAndCreateDeal: (agreedPrice: number) => DealAgreement;
  bookLogistics: (providerId: string) => LogisticsBooking;
  advanceLogisticsStep: () => void;
  confirmDeliveryByBuyer: () => void;
  markPaymentReceived: () => void;
  submitBuyerReview: (rating: number, review: string) => void;
  updateGrievanceStatus: (id: string, status: GrievanceRecord['status']) => void;
  resetDemoFlow: () => void;
}

const initialNegotiation: NegotiationSession = {
  id: 'neg-session-agro-tomato',
  produceId: 'prod-tomato-001',
  crop: 'Tomato',
  quantityKg: 2000,
  farmerId: 'farmer-ramesh-kumar',
  farmerName: 'Ramesh Kumar',
  buyerId: 'buyer-agro-foods',
  buyerName: 'Agro Foods Pvt. Ltd.',
  currentOfferPrice: 28.5,
  status: 'active',
  messages: [
    {
      id: 'msg-1',
      sender: 'buyer',
      senderName: 'Agro Foods Procurement',
      timestamp: 'Today, 10:15 AM',
      message: 'We can offer ₹28.50/kg for 2,000 kg Grade A Tomato with farmgate pickup.',
      offerPrice: 28.5,
    },
    {
      id: 'msg-2',
      sender: 'farmer',
      senderName: 'Ramesh Kumar',
      timestamp: 'Today, 10:22 AM',
      message: 'Can you offer ₹29/kg? Quality is premium export-grade Vaishali hybrid.',
      offerPrice: 29.0,
      isCounterOffer: true,
    },
    {
      id: 'msg-3',
      sender: 'buyer',
      senderName: 'Agro Foods Procurement',
      timestamp: 'Today, 10:28 AM',
      message: '₹28.75/kg is our final offer. We will absorb 100% of transport if confirmed now.',
      offerPrice: 28.75,
    },
  ],
};

const defaultInitialDeal: DealAgreement = {
  id: 'KS-2026-000182',
  produceId: 'prod-tomato-001',
  crop: 'Tomato',
  quantityKg: 2000,
  pricePerKg: 28.75,
  totalGrossAmount: 57500,
  farmerId: 'farmer-ramesh-kumar',
  farmerName: 'Ramesh Kumar',
  buyerId: 'buyer-agro-foods',
  buyerName: 'Agro Foods Pvt. Ltd.',
  buyerRating: 4.8,
  pickupDate: '12 Sep 2026',
  pickupTime: '8:00 AM',
  qualityGrade: 'Grade A',
  paymentTerms: 'Direct NEFT Bank Transfer on Weighment',
  status: 'deal_confirmed',
  confirmedAt: '2026-09-05T10:30:00Z',
};

export const useKrishiStore = create<KrishiState>((set, get) => ({
  currentRole: 'farmer',
  currentLanguage: 'en',
  produceListings: mockFarmerProduceListings,
  activeRecommendations: generateRecommendations({
    crop: 'Tomato',
    quantityKg: 2000,
    qualityGrade: 'Grade A',
    location: 'Nashik',
  }),
  activeNegotiation: initialNegotiation,
  activeDeal: defaultInitialDeal,
  activeLogistics: {
    id: 'log-booking-001',
    dealId: 'KS-2026-000182',
    providerId: 'log-mahadev-transport',
    providerName: 'Mahadev Transport & Agro Carriers',
    driverName: 'Sanjay Shinde',
    driverPhone: '+91 98224 55910',
    vehicleNo: 'MH-15-EG-4412',
    estimatedFee: 2100,
    status: 'in_transit',
    currentMilestoneIndex: 3, // In transit
    pickupLocation: 'Dugaon Farm, Chandwad, Nashik',
    dropLocation: 'Agro Foods Processing Center, Ambad MIDC, Nashik',
    eta: 'Today, 2:30 PM',
  },
  activeDelivery: {
    dealId: 'KS-2026-000182',
    expectedQuantityKg: 2000,
    deliveredQuantityKg: 1980,
    qualityGradeConfirmed: 'Grade A',
    inspectedAt: 'Today, 02:45 PM',
    buyerConfirmed: true,
    farmerConfirmed: true,
    notes: '20 kg natural moisture transit shrinkage accepted within normal 1% threshold.',
  },
  activePayment: {
    dealId: 'KS-2026-000182',
    grossAmount: 57500,
    transportFee: 2100,
    handlingCharges: 500,
    netRealization: 54900,
    status: 'processing',
    paymentMode: 'Direct Bank Transfer (NEFT/RTGS)',
    referenceNo: 'RBI-NEFT-20260905-99410',
  },
  transactions: mockTransactions,
  alerts: mockAlerts,
  grievances: mockGrievances,
  buyerRatingGiven: null,
  buyerReviewText: null,

  setRole: (role) => set({ currentRole: role }),
  setLanguage: (lang) => set({ currentLanguage: lang }),

  addProduceListing: (listingData) => {
    const newId = `prod-${Date.now()}`;
    const newListing: ProduceListing = {
      ...listingData,
      id: newId,
      farmerId: 'farmer-ramesh-kumar',
      farmerName: 'Ramesh Kumar',
      status: 'active',
      listedDate: new Date().toISOString().split('T')[0],
    };

    const recs = generateRecommendations({
      crop: listingData.crop,
      quantityKg: listingData.quantityKg,
      qualityGrade: listingData.qualityGrade,
      location: listingData.location,
      expectedSellingDate: listingData.expectedSellingDate,
      preferredDistanceKm: listingData.preferredDistanceKm,
    });

    set((state) => ({
      produceListings: [newListing, ...state.produceListings],
      activeRecommendations: recs,
    }));

    return newId;
  },

  loadRecommendationsForListing: (listing) => {
    const recs = generateRecommendations({
      crop: listing.crop,
      quantityKg: listing.quantityKg,
      qualityGrade: listing.qualityGrade,
      location: listing.location,
      expectedSellingDate: listing.expectedSellingDate,
      preferredDistanceKm: listing.preferredDistanceKm,
    });
    set({ activeRecommendations: recs });
  },

  sendCounterOffer: (offerPrice, notes) => {
    const state = get();
    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'farmer' as const,
      senderName: 'Ramesh Kumar',
      timestamp: 'Just now',
      message: notes || `Can you offer ₹${offerPrice.toFixed(2)}/kg?`,
      offerPrice,
      isCounterOffer: true,
    };

    const updatedMessages = [...state.activeNegotiation.messages, newMsg];

    set({
      activeNegotiation: {
        ...state.activeNegotiation,
        currentOfferPrice: offerPrice,
        messages: updatedMessages,
      },
    });

    // Simulate instant realistic buyer acceptance at ₹28.75 or close
    setTimeout(() => {
      const acceptedPrice = offerPrice >= 28.75 ? 28.75 : offerPrice;
      const buyerReply = {
        id: `msg-${Date.now() + 1}`,
        sender: 'buyer' as const,
        senderName: 'Agro Foods Procurement',
        timestamp: 'Just now',
        message:
          acceptedPrice === 28.75
            ? '₹28.75/kg accepted! Deal confirmed on our side. Please proceed to arrange logistics.'
            : `We can close at ₹${acceptedPrice.toFixed(2)}/kg. Deal confirmed!`,
        offerPrice: acceptedPrice,
      };

      set((s) => ({
        activeNegotiation: {
          ...s.activeNegotiation,
          currentOfferPrice: acceptedPrice,
          status: 'accepted',
          messages: [...s.activeNegotiation.messages, buyerReply],
        },
      }));
    }, 1200);
  },

  acceptOfferAndCreateDeal: (agreedPrice) => {
    const gross = agreedPrice * 2000;
    const deal: DealAgreement = {
      id: 'KS-2026-000182',
      produceId: 'prod-tomato-001',
      crop: 'Tomato',
      quantityKg: 2000,
      pricePerKg: agreedPrice,
      totalGrossAmount: gross,
      farmerId: 'farmer-ramesh-kumar',
      farmerName: 'Ramesh Kumar',
      buyerId: 'buyer-agro-foods',
      buyerName: 'Agro Foods Pvt. Ltd.',
      buyerRating: 4.8,
      pickupDate: '12 Sep 2026',
      pickupTime: '8:00 AM',
      qualityGrade: 'Grade A',
      paymentTerms: 'Direct NEFT on Weighment Confirmation',
      status: 'deal_confirmed',
      confirmedAt: new Date().toISOString(),
    };

    set({
      activeDeal: deal,
      activePayment: {
        dealId: deal.id,
        grossAmount: gross,
        transportFee: 2100,
        handlingCharges: 500,
        netRealization: gross - 2100 - 500,
        status: 'processing',
        paymentMode: 'Direct Bank Transfer (NEFT/RTGS)',
      },
    });

    return deal;
  },

  bookLogistics: (providerId) => {
    const provider = mockLogisticsProviders.find((p) => p.id === providerId) || mockLogisticsProviders[0];
    const booking: LogisticsBooking = {
      id: `log-${Date.now()}`,
      dealId: 'KS-2026-000182',
      providerId: provider.id,
      providerName: provider.name,
      driverName: 'Sanjay Shinde',
      driverPhone: '+91 98224 55910',
      vehicleNo: 'MH-15-EG-4412',
      estimatedFee: provider.priceEstimate,
      status: 'booked',
      currentMilestoneIndex: 0,
      pickupLocation: 'Dugaon Farm, Chandwad, Nashik',
      dropLocation: 'Agro Foods Processing Center, Ambad MIDC, Nashik',
      eta: 'Tomorrow, 08:00 AM',
    };

    set((state) => ({
      activeLogistics: booking,
      activeDeal: state.activeDeal
        ? { ...state.activeDeal, status: 'in_transit', logisticsBookingId: booking.id }
        : null,
    }));

    return booking;
  },

  advanceLogisticsStep: () => {
    set((state) => {
      if (!state.activeLogistics) return state;
      const nextIndex = Math.min(state.activeLogistics.currentMilestoneIndex + 1, 4);
      const statuses: LogisticsBooking['status'][] = [
        'booked',
        'vehicle_assigned',
        'pickup_completed',
        'in_transit',
        'delivered',
      ];

      const newStatus = statuses[nextIndex];
      return {
        activeLogistics: {
          ...state.activeLogistics,
          currentMilestoneIndex: nextIndex,
          status: newStatus,
        },
        activeDeal: state.activeDeal
          ? {
              ...state.activeDeal,
              status: newStatus === 'delivered' ? 'delivered' : 'in_transit',
            }
          : null,
      };
    });
  },

  confirmDeliveryByBuyer: () => {
    set((state) => ({
      activeDelivery: {
        dealId: 'KS-2026-000182',
        expectedQuantityKg: 2000,
        deliveredQuantityKg: 1980,
        qualityGradeConfirmed: 'Grade A',
        inspectedAt: 'Today, 02:45 PM',
        buyerConfirmed: true,
        farmerConfirmed: true,
        notes: '20 kg natural transit shrinkage accepted within normal 1% threshold.',
      },
      activeDeal: state.activeDeal ? { ...state.activeDeal, status: 'delivered' } : null,
    }));
  },

  markPaymentReceived: () => {
    set((state) => {
      const updatedPayment: PaymentRecord = state.activePayment
        ? {
            ...state.activePayment,
            status: 'completed',
            completedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            referenceNo: 'RBI-NEFT-20260905-99410',
          }
        : {
            dealId: 'KS-2026-000182',
            grossAmount: 57500,
            transportFee: 2100,
            handlingCharges: 500,
            netRealization: 54900,
            status: 'completed',
            paymentMode: 'Direct Bank Transfer (NEFT/RTGS)',
            completedAt: 'Today, 04:15 PM',
            referenceNo: 'RBI-NEFT-20260905-99410',
          };

      const updatedTransactions = state.transactions.map((tx) =>
        tx.id === 'KS-2026-000182' ? { ...tx, status: 'Completed' as const, netAmount: 54900 } : tx
      );

      return {
        activePayment: updatedPayment,
        transactions: updatedTransactions,
        activeDeal: state.activeDeal ? { ...state.activeDeal, status: 'completed' } : null,
      };
    });
  },

  submitBuyerReview: (rating, review) => {
    set({
      buyerRatingGiven: rating,
      buyerReviewText: review,
    });
  },

  updateGrievanceStatus: (id, status) => {
    set((state) => ({
      grievances: state.grievances.map((g) => (g.id === id ? { ...g, status } : g)),
    }));
  },

  resetDemoFlow: () => {
    set({
      activeNegotiation: initialNegotiation,
      activeDeal: defaultInitialDeal,
      buyerRatingGiven: null,
      buyerReviewText: null,
      activePayment: {
        dealId: 'KS-2026-000182',
        grossAmount: 57500,
        transportFee: 2100,
        handlingCharges: 500,
        netRealization: 54900,
        status: 'processing',
        paymentMode: 'Direct Bank Transfer (NEFT/RTGS)',
        referenceNo: 'RBI-NEFT-20260905-99410',
      },
    });
  },
}));
