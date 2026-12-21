import React, { useEffect, useMemo, useState } from "react";
import { ApiBaseURL } from "../..";
import Background from "../Background";
import WorkSnippetCard from "../WorkSnippetCard";
import FeaturedProjectCard from "../FeaturedProjectCard";
import ProjectListRow from "../ProjectListRow";
import {
  FeaturedProjectSkeleton,
  ProjectCardSkeleton,
  ProjectFilterSkeleton,
} from "../SkeletonLoaders";
import TallyForm from "../TallyForm";
import { useQuery } from "@tanstack/react-query";
import { PageSeo } from "../Seo";
import { filterProjects, getProjectCategories } from "../projectUtils";

function Project() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [viewMode, setViewMode] = useState("grid");

  const { isLoading, isError, data } = useQuery({
    queryKey: ["Projects"],
    queryFn: () =>
      fetch(`${ApiBaseURL}api/projects`).then((res) => {
        if (!res.ok) throw new Error("Failed to load projects");
        return res.json();
      }),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Projects";
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const projectsList = useMemo(() => {
    if (Array.isArray(data)) return data;
    return Array.isArray(data?.data) ? data.data : [];
  }, [data]);

  const categories = useMemo(
    () => getProjectCategories(projectsList),
    [projectsList]
  );

  const filteredProjects = useMemo(
    () => filterProjects(projectsList, debouncedQuery, activeCategory, sortBy),
    [projectsList, debouncedQuery, activeCategory, sortBy]
  );

  const showFeatured =
    activeCategory === "All" &&
    !debouncedQuery &&
    sortBy === "default" &&
    filteredProjects.length > 0;
  const featuredProject = showFeatured
    ? filteredProjects.find((p) => p.has_case_study) || filteredProjects[0]
    : null;
  const listingProjects = featuredProject
    ? filteredProjects.filter((p) => p.slug !== featuredProject.slug)
    : filteredProjects;

  const handleResetFilters = () => {
    setSearchInput("");
    setDebouncedQuery("");
    setActiveCategory("All");
    setSortBy("default");
  };

  return (
    <div>
      <PageSeo
        title="Projects"
        description="A showcase of projects crafted by Sudarshan — web, apps, AI/LLM systems and experiments."
      />
      <div className="flex flex-col items-center justify-center w-full mb-36">
        <Background />
        <div className="flex flex-col justify-center items-center gap-y-8 z-10 w-full max-w-7xl px-4 md:px-6">
          <div className="my-2 flex flex-col justify-center items-center gap-y-3 text-center">
            <h2 className="md:text-6xl text-5xl font-Kalnia">Projects</h2>
            <p className="md:text-lg tracking-widest font-semibold opacity-75">
              Crafted With Love &amp; Purpose
            </p>
          </div>

          {/* Search, Category Filter & View Toggle Bar */}
          {!isLoading && !isError && projectsList.length > 0 && (
            <div className="w-full flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-4">
              <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
                <div className="relative flex-1 max-w-xl">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9676ce]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </span>
                  <input
                    id="project-search"
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search projects, skills, or type..."
                    className="w-full rounded-full border border-white/15 bg-white/[0.04] pl-10 pr-10 py-2 text-sm text-white placeholder-white/40 focus:border-[#9676ce] focus:outline-none transition-colors duration-200"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => setSearchInput("")}
                      aria-label="Clear project search"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-2.5">
                  <span className="text-xs font-mono text-white/50">
                    {filteredProjects.length}{" "}
                    {filteredProjects.length === 1 ? "project" : "projects"}
                  </span>

                  <select
                    aria-label="Sort projects"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-xl border border-white/15 bg-[#12101a] px-3 py-1.5 text-xs font-mono text-white/85 focus:border-[#9676ce] focus:outline-none cursor-pointer"
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="newest">Sort: Newest</option>
                    <option value="case-study">Sort: Case Studies</option>
                    <option value="az">Sort: A–Z</option>
                  </select>

                  <div
                    role="group"
                    aria-label="Project layout view"
                    className="inline-flex rounded-xl border border-white/15 bg-white/5 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      aria-pressed={viewMode === "grid"}
                      className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors duration-200 ${
                        viewMode === "grid"
                          ? "bg-[#9676ce] text-white"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      Grid
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      aria-pressed={viewMode === "list"}
                      className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors duration-200 ${
                        viewMode === "list"
                          ? "bg-[#9676ce] text-white"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      List
                    </button>
                  </div>
                </div>
              </div>

              {categories.length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {categories.map(({ label, count }) => {
                      const isActive = activeCategory === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setActiveCategory(label)}
                          aria-pressed={isActive}
                          className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 border flex items-center gap-1.5 ${
                            isActive
                              ? "border-[#9676ce] bg-[#9676ce]/25 text-white"
                              : "border-white/10 bg-white/[0.03] text-white/65 hover:border-[#9676ce]/40 hover:text-white"
                          }`}
                        >
                          <span>{label}</span>
                          <span
                            className={`text-[10px] ${
                              isActive ? "text-[#aed2ff]" : "text-white/35"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {(debouncedQuery || activeCategory !== "All" || sortBy !== "default") && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="text-xs font-mono text-[#aed2ff] hover:text-white underline transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Featured Spotlight */}
          {!isLoading && !isError && featuredProject && (
            <FeaturedProjectCard project={featuredProject} />
          )}

          {/* Projects Listing */}
          {!isLoading ? (
            isError ? (
              <p className="font-[400] tracking-tight text-center mb-5 mt-3 opacity-90 px-2 text-lg">
                Something interrupted while loading projects
              </p>
            ) : filteredProjects.length === 0 ? (
              <div className="py-16 text-center flex flex-col items-center gap-3">
                <p className="text-white/60 font-mono text-sm">
                  No projects match your current filter.
                </p>
                {(debouncedQuery || activeCategory !== "All") && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-xl text-xs font-mono border border-[#9676ce]/50 bg-[#9676ce]/15 text-[#aed2ff] hover:bg-[#9676ce]/25 transition-colors"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            ) : listingProjects.length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full justify-items-center">
                  {listingProjects.map((project) => (
                    <WorkSnippetCard
                      key={project.slug || project.name}
                      slug={project.slug}
                      has_case_study={project.has_case_study}
                      Thumbnail={project.Thumbnail}
                      title={project.name}
                      link={project.link}
                      github_link={project.github_link}
                      skills={project.skills}
                      projectType={project.projectType}
                      summary={project.summary}
                      doneOn={project.doneOn}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4 w-full">
                  {listingProjects.map((project) => (
                    <ProjectListRow
                      key={project.slug || project.name}
                      project={project}
                    />
                  ))}
                </div>
              )
            ) : null
          ) : (
            <div className="w-full flex flex-col gap-8">
              <ProjectFilterSkeleton />
              <FeaturedProjectSkeleton />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full justify-items-center">
                {Array.from({ length: 4 }).map((_, i) => (
                  <ProjectCardSkeleton key={i} />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="md:py-40 py-20"></div>
        <TallyForm />
      </div>
    </div>
  );
}

export default Project;
