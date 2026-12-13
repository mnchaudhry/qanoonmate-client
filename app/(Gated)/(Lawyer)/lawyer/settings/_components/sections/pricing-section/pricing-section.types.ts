export interface PricingPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  duration: number;
  features: string[];
  isPopular: boolean;
  consultationMode: string;
}
