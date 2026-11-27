import React from 'react';
import Card, { CardHeader } from '@/components/ui/Card';
import {
  MessageSquare,
  TrendingUp,
  Truck,
  CalendarCheck,
  Clock,
  CheckCircle2,
} from 'lucide-react';

export const ActivityTimeline: React.FC = () => {
  const events = [
    {
      id: 'e1',
      title: 'Offer received',
      desc: 'Agro Foods Pvt. Ltd. offered ₹28.50/kg for 2,000 kg Grade A Tomato',
      time: 'Today, 10:15 AM',
      icon: MessageSquare,
      isDone: true,
      color: 'bg-[#E8F2EC] text-[#1F6B45]',
    },
    {
      id: 'e2',
      title: 'Offer negotiated',
      desc: 'Counter-offer accepted! Price updated to ₹28.75/kg (+₹500 net gain)',
      time: 'Today, 10:28 AM',
      icon: TrendingUp,
      isDone: true,
      color: 'bg-[#E8F2EC] text-[#1F6B45]',
    },
    {
      id: 'e3',
      title: 'Transport booked',
      desc: 'Mahadev Transport assigned vehicle MH-15-EG-4412 for tomorrow pickup',
      time: 'Today, 11:40 AM',
      icon: Truck,
      isDone: true,
      color: 'bg-[#E8F2EC] text-[#1F6B45]',
    },
    {
      id: 'e4',
      title: 'Delivery scheduled',
      desc: 'Gate-in expected at Agro Foods Ambad processing dock at 08:30 AM',
      time: 'Scheduled for Tomorrow',
      icon: CalendarCheck,
      isDone: false,
      color: 'bg-[#F7F5EF] text-[#4A534D]',
    },
    {
      id: 'e5',
      title: 'Payment pending',
      desc: 'Escrow lock active: ₹54,900 net auto-release upon weighment signoff',
      time: 'Estimated Tomorrow',
      icon: Clock,
      isDone: false,
      color: 'bg-[#FDF6E2] text-[#976008]',
    },
  ];

  return (
    <Card>
      <CardHeader
        title="Recent Activity"
        subtitle="Live state progression of active lot KS-2026-000182"
      />

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E5E7E2]">
        {events.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="relative group">
              {/* Dot / Icon */}
              <div
                className={`absolute -left-6 top-0 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white ${item.color} shadow-xs`}
              >
                <Icon className="w-3 h-3" />
              </div>

              {/* Text content */}
              <div>
                <div className="flex items-center justify-between text-xs mb-0.5">
                  <span className="font-bold text-[#17231D]">{item.title}</span>
                  <span className="text-[11px] text-[#6B746D]">{item.time}</span>
                </div>
                <p className="text-xs text-[#4A534D] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default ActivityTimeline;
