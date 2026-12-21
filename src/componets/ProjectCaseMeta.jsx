import React from "react";
import { NavLink } from "react-router-dom";
import { extractYear } from "./projectUtils";

export function ProjectSnapshotBar({ project, skillsCount, toolsCount }) {
  const year = extractYear(project.doneOn);
  const stackTotal = toolsCount > 0 ? toolsCount : skillsCount;

  const items = [
    { label: "Type", value: project.projectType || "Project" },
    { label: "Completed", value: year || "Shipped" },
    { label: "Tech Stack", value: stackTotal > 0 ? `${stackTotal} tools` : "Web Stack" },
    { label: "Format", value: project.case_study ? "Full Case Study" : "Project Summary" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left"
        >
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#9676ce]">
            {item.label}
          </p>
          <p className="text-sm font-semibold text-white mt-0.5 truncate capitalize">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ProjectPrevNextNav({ prevProject, nextProject }) {
  if (!prevProject && !nextProject) return null;

  const linkFor = (proj) =>
    proj.has_case_study && proj.slug ? `/project/${proj.slug}` : proj.link;

  const renderCard = (proj, direction) => {
    const isPrev = direction === "prev";
    const isInternal = Boolean(proj.has_case_study && proj.slug);
    const content = (
      <div
        className={`h-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-[#9676ce]/50 hover:bg-white/[0.05] transition-all duration-300 ${
          isPrev ? "text-left" : "text-right"
        }`}
      >
        <p className="text-[10px] font-mono uppercase tracking-widest text-[#aed2ff] mb-1">
          {isPrev ? "← Previous Project" : "Next Project →"}
        </p>
        <p className="text-base font-semibold text-white truncate">{proj.name}</p>
        {proj.projectType && (
          <p className="text-xs font-mono text-white/50 mt-0.5 capitalize">
            {proj.projectType}
          </p>
        )}
      </div>
    );

    if (isInternal) {
      return (
        <NavLink to={linkFor(proj)} className="block flex-1 min-w-0">
          {content}
        </NavLink>
      );
    }

    return (
      <a
        href={linkFor(proj) || "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="block flex-1 min-w-0"
      >
        {content}
      </a>
    );
  };

  return (
    <nav
      aria-label="Project navigation"
      className="flex flex-col sm:flex-row gap-4 w-full mt-10 pt-8 border-t border-white/10"
    >
      {prevProject ? renderCard(prevProject, "prev") : <div className="flex-1" />}
      {nextProject ? renderCard(nextProject, "next") : <div className="flex-1" />}
    </nav>
  );
}
