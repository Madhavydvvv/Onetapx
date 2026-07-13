export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  specs: string;
  color: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  benefits: string;
  ctaText: string;
}

export interface Industry {
  id: string;
  name: string;
  icon: string;
  description: string;
  useCase: string;
  reviewsGoal: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  industry: string;
  device: "macbook" | "iphone" | "ipad";
  color: string;
  mockupContent: {
    heroText: string;
    subText: string;
    rating: string;
    reviewsCount: string;
    badgeText?: string;
  };
}

export interface AuditResult {
  completeness: number;
  localSEO: number;
  reviewCount: number;
  reviewRating: number;
  businessName: string;
  city: string;
  category: string;
  websiteStatus: string;
  profileStatus: string;
  photosStatus: string;
  recommendations: string[];
  keywords: Array<{
    keyword: string;
    volume: string;
    currentRank: number;
    potentialRank: number;
  }>;
  growthMultiplier: number;
  verifiedViaMaps?: boolean;
  mapsSources?: Array<{ title: string; uri: string; placeId?: string }>;
  formattedAddress?: string;
  latitude?: number;
  longitude?: number;
}
