export interface HistoricalAndForecastPricePoint {
  dayLabel: string;
  actualPrice?: number;
  forecastPrice?: number;
  predictedMin?: number;
  predictedMax?: number;
  isForecast?: boolean;
}

export interface PriceForecastSummary {
  crop: string;
  currentMarketPrice: number;
  sevenDayTrendPercent: number;
  trendDirection: 'Rising' | 'Stable' | 'Falling';
  predictedShortTermRange: {
    min: number;
    max: number;
  };
  confidence: 'Moderate' | 'High';
  disclaimer: string;
  dataPoints: HistoricalAndForecastPricePoint[];
}

export const getTomatoPriceForecast = (): PriceForecastSummary => {
  return {
    crop: 'Tomato (Hybrid / Local)',
    currentMarketPrice: 28.0,
    sevenDayTrendPercent: 16.7,
    trendDirection: 'Rising',
    predictedShortTermRange: {
      min: 27.0,
      max: 29.0,
    },
    confidence: 'Moderate',
    disclaimer: 'Predictions are indicative and may differ from actual spot market arrivals.',
    dataPoints: [
      { dayLabel: 'Day -6', actualPrice: 24.0 },
      { dayLabel: 'Day -5', actualPrice: 24.8 },
      { dayLabel: 'Day -4', actualPrice: 25.5 },
      { dayLabel: 'Day -3', actualPrice: 26.0 },
      { dayLabel: 'Day -2', actualPrice: 26.4 },
      { dayLabel: 'Yesterday', actualPrice: 27.2 },
      { dayLabel: 'Today', actualPrice: 28.0, forecastPrice: 28.0, predictedMin: 27.5, predictedMax: 28.5 },
      { dayLabel: '+1 Day', forecastPrice: 28.4, predictedMin: 27.2, predictedMax: 29.0, isForecast: true },
      { dayLabel: '+2 Days', forecastPrice: 28.6, predictedMin: 27.0, predictedMax: 29.2, isForecast: true },
      { dayLabel: '+3 Days', forecastPrice: 28.8, predictedMin: 27.0, predictedMax: 29.5, isForecast: true },
    ],
  };
};

export const getCropForecast = (crop: string): PriceForecastSummary => {
  const isTomato = crop.toLowerCase().includes('tomato');
  if (isTomato) {
    return getTomatoPriceForecast();
  }

  // Generic realistic fallback for Onion / Soybean / etc.
  const base = crop.toLowerCase().includes('onion') ? 18.0 : 42.0;
  return {
    crop,
    currentMarketPrice: base,
    sevenDayTrendPercent: 4.5,
    trendDirection: 'Stable',
    predictedShortTermRange: {
      min: base * 0.96,
      max: base * 1.05,
    },
    confidence: 'Moderate',
    disclaimer: 'Predictions are indicative and based on district seasonal arrivals.',
    dataPoints: [
      { dayLabel: 'Day -6', actualPrice: base * 0.95 },
      { dayLabel: 'Day -5', actualPrice: base * 0.96 },
      { dayLabel: 'Day -4', actualPrice: base * 0.98 },
      { dayLabel: 'Day -3', actualPrice: base * 0.99 },
      { dayLabel: 'Day -2', actualPrice: base * 0.99 },
      { dayLabel: 'Yesterday', actualPrice: base * 1.0 },
      { dayLabel: 'Today', actualPrice: base, forecastPrice: base, predictedMin: base * 0.98, predictedMax: base * 1.02 },
      { dayLabel: '+1 Day', forecastPrice: base * 1.01, predictedMin: base * 0.97, predictedMax: base * 1.03, isForecast: true },
      { dayLabel: '+2 Days', forecastPrice: base * 1.02, predictedMin: base * 0.96, predictedMax: base * 1.04, isForecast: true },
      { dayLabel: '+3 Days', forecastPrice: base * 1.03, predictedMin: base * 0.95, predictedMax: base * 1.05, isForecast: true },
    ],
  };
};
