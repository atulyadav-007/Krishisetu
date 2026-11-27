import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { LucideIcon } from 'lucide-react';

export interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  highlight?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  subtext,
  icon: Icon,
  trend,
  highlight = false,
}) => {
  return (
    <Card
      variant={highlight ? 'highlight' : 'default'}
      className="relative overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#6B746D]">
            {label}
          </span>
          {Icon && (
            <div
              className={`p-2 rounded-lg ${
                highlight ? 'bg-[#E8F2EC] text-[#1F6B45]' : 'bg-[#F7F5EF] text-[#4A534D]'
              }`}
            >
              <Icon className="w-4 h-4" />
            </div>
          )}
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight font-sans">
            {value}
          </span>
          {trend && (
            <Badge
              variant={trend.isPositive ? 'success' : 'danger'}
              size="sm"
            >
              {trend.value}
            </Badge>
          )}
        </div>
      </div>

      {subtext && (
        <p className="text-xs text-[#6B746D] mt-3 pt-3 border-t border-[#E5E7E2]/70 font-medium">
          {subtext}
        </p>
      )}
    </Card>
  );
};

export default MetricCard;
