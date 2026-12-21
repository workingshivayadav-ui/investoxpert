import axios from "axios";
import { cacheLife } from "next/cache";
import { HOMEPAGE_STATIC_DATA } from "@/data/homepage";
import type {
  ApiProjectItem,
  HomepageData,
  ProjectCategory,
  ProjectsApiResponse,
  PropertyProject,
} from "@/types/homepage";

const PROJECTS_API_URL = "https://investoxpert-mock-api.vercel.app/api/projects";

function mapPropertyType(type: ApiProjectItem["type"]): PropertyProject["propertyType"] {
  if (type === "commercial") return "Commercial";
  if (type === "plot") return "Plots";
  return "Residential";
}

function mapStatusToBadge(status: ApiProjectItem["status"]): string {
  if (status === "ready_to_move") return "Ready To Move";
  if (status === "under_construction") return "Under Construction";
  return "New Launch";
}

function mapCategories(item: ApiProjectItem): ProjectCategory[] {
  const categories = new Set<ProjectCategory>(["Newest"]);

  if (item.status === "under_construction") {
    categories.add("Under construction");
  }
  if (item.status === "ready_to_move") {
    categories.add("Ready To Move");
  }
  if (item.tags.includes("high_roi") || item.roiScore >= 9.0) {
    categories.add("Highest ROI");
  }
  if (item.tags.includes("luxury") || item.tags.includes("premium")) {
    categories.add("Luxury");
  }

  return Array.from(categories);
}

function mapApiProjectToPropertyProject(item: ApiProjectItem): PropertyProject {
  return {
    id: item.id,
    title: item.name,
    location: item.location,
    city: item.city,
    price: item.priceLabel,
    config: item.configLabel,
    possession: `Possession: ${item.possessionLabel}`,
    incrementScore: `${item.roiScore}/10`,
    badge: item.tagLabel || mapStatusToBadge(item.status),
    categories: mapCategories(item),
    developerName: item.builder.name,
    developerBadgeSrc: item.builder.logo || undefined,
    image: item.image,
    listingType: "Buy",
    propertyType: mapPropertyType(item.type),
  };
}

async function fetchProjectsFromApi(): Promise<PropertyProject[]> {
  try {
    const response = await axios.get<ProjectsApiResponse>(PROJECTS_API_URL, {
      params: { limit: 24 },
      timeout: 5000,
    });
    const items = response.data?.data;
    if (!Array.isArray(items) || items.length === 0) {
      return HOMEPAGE_STATIC_DATA.projects;
    }
    return items.map(mapApiProjectToPropertyProject);
  } catch {
    return HOMEPAGE_STATIC_DATA.projects;
  }
}

/**
 * Server-side data loader for the InvestoXpert homepage.
 *
 * Fetches featured projects via Axios on the server and caches the assembled
 * payload using Next.js 16 Cache Components (`'use cache'` + `cacheLife`),
 * gracefully falling back to static curated data if the upstream API is unreachable.
 */
export async function getHomepageData(): Promise<HomepageData> {
  "use cache";
  cacheLife("hours");

  const projects = await fetchProjectsFromApi();

  return {
    ...HOMEPAGE_STATIC_DATA,
    projects,
    generatedAtIso: new Date().toISOString(),
  };
}
