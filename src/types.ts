
export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  location?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  note?: string;
}

export interface Testimonial {
  id: string;
  content: string;
  author: string;
  role: string;
  business: string;
  rating: number;
}
