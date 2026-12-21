export type SearchMode = "Buy" | "Rent" | "AI";

export type ProjectCategory =
  | "Newest"
  | "Highest ROI"
  | "Luxury"
  | "Ready To Move"
  | "Under construction";

export interface DeveloperLogo {
  id: string;
  name: string;
  logoSrc: string;
  width: number;
  height: number;
}

export interface PropertyProject {
  id: string;
  title: string;
  location: string;
  city: "Gurgaon" | "Noida" | "Mumbai" | "Pune" | "Bangalore";
  price: string;
  config: string;
  possession: string;
  incrementScore: string;
  badge: string;
  categories: ProjectCategory[];
  developerName: string;
  developerBadgeSrc?: string;
  developerBadgeText?: string;
  image: string;
  listingType: "Buy" | "Rent";
  propertyType: "Residential" | "Commercial" | "Plots";
}

export interface ApiProjectItem {
  id: string;
  name: string;
  builder: {
    id: string;
    name: string;
    logo?: string | null;
  };
  city: PropertyProject["city"];
  location: string;
  type: "residential" | "commercial" | "plot";
  priceLabel: string;
  configLabel: string;
  status: "new_launch" | "under_construction" | "ready_to_move";
  possessionLabel: string;
  roiScore: number;
  tags: string[];
  tagLabel: string | null;
  image: string;
}

export interface ProjectsApiResponse {
  data: ApiProjectItem[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
  };
}

export interface MarketCity {
  id: string;
  name: string;
  avgPrice: string;
  image: string;
}

export interface MarketInsight {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  publicationName: string;
  publicationLogo: string;
  readTime: string;
  fullSummary: string;
}

export interface AwardItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  source: string;
  sourceIcon?: string;
  image: string;
}

export interface WhyFeature {
  id: string;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
  iconType: "shield" | "rupee" | "trend" | "handshake";
}

export interface OfficeLocation {
  id: string;
  city: string;
  type: "Head Office" | "Experience Centre";
  address: string;
  hours: string;
  phone: string;
  email: string;
  image: string;
  mapsQuery: string;
}

export interface VideoTestimonial {
  id: string;
  name: string;
  subtitle: string;
  locationLabel: string;
  quote: string;
  image: string;
  duration: string;
}

export interface PastEvent {
  id: string;
  title: string;
  city: string;
  attendees: string;
  image: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  iconType: "search" | "expert" | "visit" | "loan" | "book" | "support";
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconType: "integrity" | "accountability" | "commitment" | "excellence";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HomepageData {
  developers: DeveloperLogo[];
  projects: PropertyProject[];
  cities: MarketCity[];
  insights: MarketInsight[];
  awards: AwardItem[];
  whyFeatures: WhyFeature[];
  offices: OfficeLocation[];
  testimonials: VideoTestimonial[];
  events: PastEvent[];
  journeySteps: JourneyStep[];
  coreValues: CoreValue[];
  faqs: FaqItem[];
  generatedAtIso: string;
}

export type ModalState =
  | { type: "closed" }
  | { type: "consultation"; subject?: string; city?: string }
  | { type: "project"; project: PropertyProject }
  | { type: "insight"; insight: MarketInsight }
  | { type: "video"; testimonial: VideoTestimonial };

export interface ConsultationFormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
}

