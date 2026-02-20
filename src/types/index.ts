export interface MarketOpportunity {
  id: string;
  domain: string;
  lossAmount: number;
  lossUnit: 'trillions' | 'billions' | 'millions';
  description: string;
  solutions: Solution[];
  marketPotential: MarketPotential;
  icon: string;
}

export interface Solution {
  id: string;
  title: string;
  description: string;
  implementation: string;
  expectedImpact: string;
  timeframe: string;
  requiredResources: string[];
}

export interface MarketPotential {
  totalMarketSize: number;
  growthRate: number;
  competitorCount: number;
  barriersToEntry: string[];
  targetAudience: string;
  keySuccessFactors: string[];
}
