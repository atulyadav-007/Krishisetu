/**
 * Indian Rupee and Metric formatters for KrishiSetu
 * Strictly follows Indian numbering conventions (Lakhs, Crores, Thousands)
 */

export const formatINR = (amount: number, includeDecimals = false): string => {
  if (isNaN(amount)) return '₹0';
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: includeDecimals ? 2 : 0,
    minimumFractionDigits: includeDecimals ? 2 : 0,
  });
  return formatter.format(amount);
};

export const formatRate = (ratePerKg: number): string => {
  if (isNaN(ratePerKg)) return '₹0.00/kg';
  return `₹${ratePerKg.toFixed(2)}/kg`;
};

export const formatWeight = (kg: number): string => {
  if (isNaN(kg)) return '0 kg';
  if (kg >= 1000) {
    const tonnes = kg / 1000;
    if (Number.isInteger(tonnes)) {
      return `${kg.toLocaleString('en-IN')} kg (${tonnes} T)`;
    }
    return `${kg.toLocaleString('en-IN')} kg (${tonnes.toFixed(1)} T)`;
  }
  return `${kg.toLocaleString('en-IN')} kg`;
};

export const formatWeightCompact = (kg: number): string => {
  if (isNaN(kg)) return '0 kg';
  if (kg >= 100000) {
    return `${(kg / 100000).toFixed(1)} Lakh kg`;
  }
  if (kg >= 1000) {
    return `${(kg / 1000).toFixed(1)} Tonnes`;
  }
  return `${kg.toLocaleString('en-IN')} kg`;
};

export const formatDistance = (km: number): string => {
  if (isNaN(km)) return '0 km';
  return `${km} km away`;
};

export const formatPercentage = (val: number): string => {
  if (isNaN(val)) return '0%';
  return `${Math.round(val)}%`;
};

export const formatShortDate = (isoOrDateStr: string): string => {
  try {
    const d = new Date(isoOrDateStr);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoOrDateStr;
  }
};

export const formatDateTime = (isoOrDateStr: string): string => {
  try {
    const d = new Date(isoOrDateStr);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return isoOrDateStr;
  }
};
