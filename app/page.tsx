import React from 'react';
import Link from 'next/link';
import PublicHeader from '@/components/layout/PublicHeader';
import PublicFooter from '@/components/layout/PublicFooter';
import HeroSection from '@/components/home/HeroSection';
import Logo from '@/components/brand/Logo';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import NearbyMarketComparison from '@/components/dashboard/NearbyMarketComparison';
import {
  TrendingUp,
  Target,
  Truck,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Scale,
  Warehouse,
  Receipt,
  Users,
  Building2,
  BarChart3,
  FileCheck2,
  Calendar,
  Layers,
} from 'lucide-react';
import { formatINR } from '@/utils/formatters';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#17231D] flex flex-col selection:bg-[#E8F2EC] selection:text-[#164A32]">
      {/* Public Header */}
      <PublicHeader />

      {/* Modern Hero Section with Live Mandi Ticker & Interactive Opportunity Engine */}
      <HeroSection />

      {/* Section 2: "One platform. Every step from farm to market." */}
      <section className="px-4 sm:px-8 py-16 bg-white border-y border-[#E5E7E2]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
              One platform. Every step from farm to market.
            </h2>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-2">
              Transforming fragmented agricultural supply chains into structured, transparent,
              and verifiable commercial channels.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Market Intelligence',
                desc: 'Real-time APMC mandi modal rates, arrivals, and 7-day price trajectory analytics across Maharashtra.',
                icon: BarChart3,
              },
              {
                title: 'Buyer Matching',
                desc: 'Intelligent requirement matching connecting farmers directly with food processors, retailers, and exporters.',
                icon: Users,
              },
              {
                title: 'Smart Recommendations',
                desc: 'Multi-variable scoring that ranks channels by true net return, distance efficiency, and buyer reliability.',
                icon: Target,
              },
              {
                title: 'Logistics Integration',
                desc: 'On-demand transport booking with verified local carriers, fixed transparent rates, and live vehicle tracking.',
                icon: Truck,
              },
              {
                title: 'Cold Storage Linkages',
                desc: 'Real-time room availability and booking at district cold chains to prevent distress sales during price dips.',
                icon: Warehouse,
              },
              {
                title: 'Digital Transactions',
                desc: 'Legally structured digital deal contracts with weighbridge receipts and guaranteed escrow settlements.',
                icon: Receipt,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="p-6 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl hover:border-[#1F6B45] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#E8F2EC] text-[#1F6B45] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#17231D]">{card.title}</h3>
                  <p className="text-xs text-[#6B746D] mt-2 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: "Price is only one part of the decision." */}
      <section id="net-realization" className="px-4 sm:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mb-8 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C78A24]">
            Market Inefficiency Analysis
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#17231D]">
            Price is only one part of the decision.
          </h2>
          <p className="text-sm text-[#6B746D] leading-relaxed">
            Conventional apps only report headline prices. But <strong>Highest Headline Price ≠ Highest Profit</strong>.
            When transit distance, diesel costs, toll, and transit shrink are factored in, closer markets often deliver superior net realization.
          </p>
        </div>

        <NearbyMarketComparison />
      </section>

      {/* Section 4: "How KrishiSetu works" */}
      <section id="how-it-works" className="px-4 sm:px-8 py-16 bg-white border-y border-[#E5E7E2]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
              How KrishiSetu works
            </h2>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-2">
              A transparent, 7-stage workflow from harvest to digital settlement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {[
              { step: '1', title: 'List Produce', desc: 'Crop, variety, quantity & harvest date.' },
              { step: '2', title: 'Analyze Markets', desc: 'Scan APMC rates, buyer bids & transport.' },
              { step: '3', title: 'Find Opportunities', desc: 'Rank options by highest net return.' },
              { step: '4', title: 'Match Buyers', desc: 'Direct corporate & institutional matching.' },
              { step: '5', title: 'Negotiate', desc: 'In-app chat & binding counter-offers.' },
              { step: '6', title: 'Arrange Logistics', desc: 'Book verified trucks with live tracking.' },
              { step: '7', title: 'Complete Sale', desc: 'Weighbridge signoff & instant escrow.' },
            ].map((item) => (
              <div
                key={item.step}
                className="p-4 bg-[#FAFAF7] border border-[#E5E7E2] rounded-xl flex flex-col justify-between"
              >
                <div>
                  <span className="w-6 h-6 rounded-md bg-[#1F6B45] text-white text-xs font-bold flex items-center justify-center mb-2">
                    {item.step}
                  </span>
                  <h4 className="text-xs font-bold text-[#17231D]">{item.title}</h4>
                  <p className="text-[11px] text-[#6B746D] mt-1 leading-tight">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Intelligence & Analytics Capabilities */}
      <section id="capabilities" className="px-4 sm:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17231D]">
            Market Intelligence Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-[#6B746D] mt-2">
            Data-backed signals that empower producers to make confident commercial choices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Price Trend Prediction',
              desc: '7-day historical modal auction trends combined with 3-day projection ranges to avoid selling at sudden market troughs.',
            },
            {
              title: 'Demand Forecasting',
              desc: 'Continuous aggregation of processor requirements to highlight upcoming procurement spikes in nearby MIDC hubs.',
            },
            {
              title: 'Buyer Matching Algorithms',
              desc: 'Multivariate scoring based on quantity absorption, distance, reliability history, and payment speed.',
            },
            {
              title: 'Opportunity Ranking',
              desc: 'Transparent 0–100 score breakdown evaluating price competitiveness, distance efficiency, and contract security.',
            },
            {
              title: 'Quality Verification Assistance',
              desc: 'Objective grading classifications (Grade A, B, FAQ) that eliminate arbitrary deduction disputes at delivery docks.',
            },
            {
              title: 'Sale-Window Recommendations',
              desc: 'Data advisory indicating whether selling immediately or utilizing district cold storage yields higher profits.',
            },
          ].map((c) => (
            <div key={c.title} className="p-5 bg-white border border-[#E5E7E2] rounded-xl shadow-xs">
              <h3 className="text-sm font-bold text-[#17231D]">{c.title}</h3>
              <p className="text-xs text-[#6B746D] mt-2 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6 & 7: Stakeholder Portals (Farmers, Buyers, FPOs) */}
      <section id="stakeholders" className="px-4 sm:px-8 py-16 bg-[#F7F5EF] border-y border-[#E5E7E2]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* For Farmers */}
          <div className="bg-white border border-[#E5E7E2] rounded-2xl p-6 sm:p-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F6B45]">
              Empowering Producers
            </span>
            <h3 className="text-2xl font-extrabold text-[#17231D]">For Farmers</h3>
            <p className="text-xs text-[#6B746D] leading-relaxed">
              Stop relying solely on middlemen and local mandi distress auctions. Discover certified
              buyers with doorstep pickup, compare real transport costs, and negotiate contracts directly.
            </p>
            <ul className="space-y-2 text-xs text-[#4A534D]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />
                Calculate exact net return before dispatching a vehicle
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />
                Direct digital escrow disbursement directly to bank account
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />
                Zero unagreed quality deductions via digital weighbridge signoffs
              </li>
            </ul>
            <div className="pt-3">
              <Link href="/farmer/dashboard">
                <Button variant="primary" size="md">
                  Enter Farmer Dashboard
                </Button>
              </Link>
            </div>
          </div>

          {/* For Buyers & FPOs */}
          <div className="bg-white border border-[#E5E7E2] rounded-2xl p-6 sm:p-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C78A24]">
              Enterprise & Aggregators
            </span>
            <h3 className="text-2xl font-extrabold text-[#17231D]">For Buyers & FPOs</h3>
            <p className="text-xs text-[#6B746D] leading-relaxed">
              Food processors, modern retailers, and FPO cooperatives can pool bulk volumes,
              source traceable quality crops, and fulfill large commercial quotas seamlessly.
            </p>
            <ul className="space-y-2 text-xs text-[#4A534D]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />
                FPO aggregation: Pool 25+ farmers into 15,000 kg collective lots
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />
                Automated matching against posted procurement requirements
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F6B45]" />
                Verified legal contracts and digital audit trails
              </li>
            </ul>
            <div className="pt-3 flex items-center gap-3">
              <Link href="/buyer/dashboard">
                <Button variant="secondary" size="md">
                  Buyer Portal
                </Button>
              </Link>
              <Link href="/fpo/dashboard">
                <Button variant="secondary" size="md">
                  FPO Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Government Analytics & Decision Support */}
      <section id="government" className="px-4 sm:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="bg-[#17231D] text-white rounded-2xl p-6 sm:p-10 border border-[#2A3830]">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2A3830] mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C78A24] block">
                Decision-Support Infrastructure
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
                Maharashtra Agricultural Market Intelligence
              </h3>
              <p className="text-xs text-[#E8F2EC]/80 mt-1">
                Statewide real-time visibility across arrivals, price spreads, and citizen grievances.
              </p>
            </div>

            <Link href="/admin/dashboard">
              <Button variant="soft" size="md" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                Open Admin Intelligence Portal
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            <div className="bg-[#1F2C24] p-4 rounded-xl border border-[#2A3830]">
              <span className="text-[11px] text-[#E8F2EC]/70 uppercase block">Registered Farmers</span>
              <span className="text-2xl font-extrabold text-white mt-1 block">24,520</span>
            </div>
            <div className="bg-[#1F2C24] p-4 rounded-xl border border-[#2A3830]">
              <span className="text-[11px] text-[#E8F2EC]/70 uppercase block">Active FPOs</span>
              <span className="text-2xl font-extrabold text-white mt-1 block">340</span>
            </div>
            <div className="bg-[#1F2C24] p-4 rounded-xl border border-[#2A3830]">
              <span className="text-[11px] text-[#E8F2EC]/70 uppercase block">Verified Buyers</span>
              <span className="text-2xl font-extrabold text-white mt-1 block">1,280</span>
            </div>
            <div className="bg-[#1F2C24] p-4 rounded-xl border border-[#2A3830]">
              <span className="text-[11px] text-[#E8F2EC]/70 uppercase block">Transactions</span>
              <span className="text-2xl font-extrabold text-white mt-1 block">4,820</span>
            </div>
            <div className="bg-[#1F2C24] p-4 rounded-xl border border-[#2A3830]">
              <span className="text-[11px] text-[#E8F2EC]/70 uppercase block">Produce Listed</span>
              <span className="text-2xl font-extrabold text-[#C78A24] mt-1 block">8.2 Lakh kg</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: CTA Section */}
      <section className="px-4 sm:px-8 py-16 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17231D]">
          Ready to Strengthen Agricultural Market Linkages?
        </h2>
        <p className="text-sm text-[#6B746D] max-w-xl mx-auto">
          Explore the interactive frontend demonstration. Experience the complete journey from
          farmer harvest listing to verified buyer payment realization.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/farmer/dashboard">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              Launch Farmer Platform
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary" size="lg">
              Sign In with Mobile & OTP
            </Button>
          </Link>
        </div>
      </section>

      {/* Public Footer */}
      <PublicFooter />
    </div>
  );
}
