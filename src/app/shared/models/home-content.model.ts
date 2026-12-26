export interface StepItem {
  title: string;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

export interface PlanComparisonRow {
  feature: string;
  values: string[];
}

export interface ContactAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface ContactCard {
  id: string;
  title: string;
  description: string;
  note?: string;
  actions: ContactAction[];
}
