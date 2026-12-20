"use client";

import { useState, useMemo } from "react";
import { ArrowRight } from "lucide-react";
import type { ProjectCategory, PropertyProject } from "@/types/homepage";
import { useConsultationModal } from "./ConsultationProvider";

const FILTER_TABS: ProjectCategory[] = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under construction",
];

const CITY_OPTIONS = ["Gurgaon", "All Cities", "Noida"];

interface FeaturedProjectsProps {
  projects: PropertyProject[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Newest");
  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const {
    openProjectModal,
    activeCityFilter,
    setActiveCityFilter,
    searchFilter,
    setSearchFilter,
  } = useConsultationModal();

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = project.categories.includes(activeCategory);
      const matchesSearch =
        !searchFilter ||
        project.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
        project.location.toLowerCase().includes(searchFilter.toLowerCase()) ||
        project.city.toLowerCase().includes(searchFilter.toLowerCase()) ||
        project.developerName.toLowerCase().includes(searchFilter.toLowerCase());

      // When default city is "Gurgaon" and user hasn't explicitly filtered to Noida only,
      // show all 4 curated featured cards (matching Figma), unless user switches to Noida
      // or types a search query.
      const matchesCity =
        activeCityFilter === "Gurgaon" || activeCityFilter === "All Cities"
          ? true
          : project.city === activeCityFilter;

      return matchesCategory && matchesSearch && matchesCity;
    });
  }, [projects, activeCategory, activeCityFilter, searchFilter]);

  const handleResetFilters = () => {
    setActiveCategory("Newest");
    setActiveCityFilter("All Cities");
    setSearchFilter("");
  };

  return (
    <section id="featured-projects" className="w-full bg-white pb-16 pt-14 sm:pb-20 sm:pt-20">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-5">
        {/* Header Row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <p className="text-sm font-medium text-[#E51A4B] sm:text-base">
              Feature Projects
            </p>
            <div className="relative mt-1 inline-flex items-center">
              <button
                type="button"
                onClick={() => setCityMenuOpen((prev) => !prev)}
                className="cursor-pointer text-left text-2xl font-semibold tracking-tight text-[#111111] sm:text-[26px] xl:whitespace-nowrap xl:text-[28px]"
                aria-expanded={cityMenuOpen}
              >
                Featured Project in{" "}
                <span className="whitespace-nowrap">
                  {activeCityFilter === "All Cities" ? "India" : activeCityFilter}
                  <svg
                    className={`ml-2 inline-block h-3.5 w-3.5 align-middle text-[#E51A4B] transition-transform ${
                      cityMenuOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 14 10"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7 10L0.5 0.5H13.5L7 10Z" />
                  </svg>
                </span>
              </button>

              {cityMenuOpen && (
                <div className="absolute left-0 top-full z-20 mt-2 w-44 rounded-lg border border-neutral-200 bg-white py-1.5 shadow-lg">
                  {CITY_OPTIONS.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setActiveCityFilter(city);
                        setCityMenuOpen(false);
                      }}
                      className={`block w-full cursor-pointer px-4 py-2 text-left text-sm transition hover:bg-neutral-50 ${
                        activeCityFilter === city
                          ? "font-semibold text-[#E51A4B]"
                          : "text-neutral-700"
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <p className="mt-1 text-xs text-[#717171] sm:text-sm">
              {searchFilter ? (
                <>
                  Showing matches for &ldquo;{searchFilter}&rdquo;{" "}
                  <button
                    type="button"
                    onClick={() => setSearchFilter("")}
                    className="ml-1 cursor-pointer font-medium text-[#E51A4B] underline"
                  >
                    Clear
                  </button>
                </>
              ) : (
                "Curated opportunities matching your search."
              )}
            </p>
          </div>

          {/* Filter Pills & View All */}
          <div className="flex flex-wrap items-center gap-2 xl:flex-nowrap xl:gap-2.5">
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`cursor-pointer whitespace-nowrap rounded-[4px] px-3 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? "bg-[#E51A4B] text-white shadow-xs"
                      : "border border-[#EBEDED] bg-white text-[#222222] hover:border-[#E51A4B]/50 hover:text-[#E51A4B]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleResetFilters}
              className="ml-1 inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#E51A4B] transition hover:underline"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
            <p className="text-base font-medium text-neutral-800">
              No featured projects match your current filter.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 cursor-pointer rounded-md bg-[#E51A4B] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#c91440]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProjects.map((project, index) => {
              const isFirst = index === 0;
              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
                >
                  {/* Card Top Image */}
                  <div className="relative h-[132px] w-full overflow-hidden bg-neutral-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/55 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Top-left Status Badge */}
                    <span className="absolute left-3.5 top-2.5 rounded-[5px] bg-white px-2.5 py-1 text-[11px] font-medium text-[#222222] shadow-xs">
                      {project.badge}
                    </span>

                    {/* Bottom-left Developer Logo Chip */}
                    {project.developerBadgeSrc && (
                      <div className="absolute bottom-2.5 left-3.5 flex h-6 items-center rounded-[3px] bg-white px-2 shadow-xs">
                        <img
                          src={project.developerBadgeSrc}
                          alt={project.developerName}
                          className="h-3.5 w-auto max-w-[46px] object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-[16px] font-semibold leading-snug text-[#111111]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#717171]">{project.location}</p>

                      <p className="mt-2.5 flex items-baseline gap-1.5">
                        <span className="text-[16px] font-semibold text-[#111111]">
                          {project.price}
                        </span>
                        <span className="text-[11px] text-[#717171]">Onwards</span>
                      </p>

                      <p className="mt-1.5 text-[11px] text-[#717171]">{project.config}</p>

                      <div className="mt-2.5 flex items-center justify-between gap-1.5">
                        <span className="whitespace-nowrap text-[9.5px] text-[#717171]">
                          {project.possession}
                        </span>
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#198838] bg-[#F3F3DF]/50 px-2 py-0.5 text-[9px] font-medium text-[#198838]">
                          Increment Score : {project.incrementScore}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className={`mt-3.5 flex h-8 w-full cursor-pointer items-center justify-between rounded-[2px] px-3 text-xs font-medium text-white transition ${
                        isFirst
                          ? "bg-[#E51A4B] hover:bg-[#c91440]"
                          : "bg-[#9C9C9C] group-hover:bg-[#E51A4B] hover:bg-[#E51A4B]"
                      }`}
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
