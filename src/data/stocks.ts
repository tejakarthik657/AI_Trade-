// src/data/stocks.ts

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  logoUrl: string;
  aiPrediction: {
    trend: 'UP' | 'DOWN' | 'SIDEWAYS';
    confidence: number; // 0 to 1
    rationale: string;
  };
}

export const stockData: Stock[] = [
  {
    symbol: 'APPL',
    name: 'Apple Inc.',
    price: 172.25,
    change24h: 1.45,
    logoUrl: '/logos/apple.svg',
    aiPrediction: {
      trend: 'UP',
      confidence: 0.78,
      rationale: 'Strong quarterly earnings and new product announcements are expected to drive positive momentum.',
    },
  },
  {
    symbol: 'GOGL',
    name: 'Google LLC',
    price: 139.83,
    change24h: -0.21,
    logoUrl: '/logos/google.svg',
    aiPrediction: {
      trend: 'SIDEWAYS',
      confidence: 0.65,
      rationale: 'Market is currently consolidating. Awaiting new catalysts for a significant move in either direction.',
    },
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 245.01,
    change24h: 5.76,
    logoUrl: '/logos/tesla.svg',
    aiPrediction: {
      trend: 'UP',
      confidence: 0.85,
      rationale: 'High delivery numbers and advancements in FSD technology are creating strong bullish sentiment.',
    },
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com',
    price: 134.33,
    change24h: -1.12,
    logoUrl: '/logos/amazon.svg',
    aiPrediction: {
      trend: 'DOWN',
      confidence: 0.6,
      rationale: 'Increased competition in the cloud sector and regulatory concerns may apply downward pressure short-term.',
    },
  },
];