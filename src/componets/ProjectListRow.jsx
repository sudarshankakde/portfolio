import React from "react";
import { NavLink } from "react-router-dom";
import { extractYear, parseSkills, resolveProjectImg } from "./projectUtils";

export default function ProjectListRow({ project }) {
  const isInternal = Boolean(project.has_case_study && project.slug);
  const imageSrc = resolveProjectImg(project.Thumbnail);
  const skillTags = parseSkills(project.skills).slice(0, 4);
  const year = extractYear(project.doneOn);

  const rowInner = (
    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
      <div className="w-full md:w-36 h-40 md:h-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#12101a]">
        <img
          src={imageSrc}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex-1 min-w-0 text-left">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="text-lg md:text-xl font-semibold text-white truncate">
            {project.name}
          </h3>
          {project.has_case_study && (
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#9676ce]/20 text-[#aed2ff] border border-[#9676ce]/30">
              Case Study
            </span>
          )}
        </div>
        {project.summary && (
          <p className="text-sm text-white/60 line-clamp-2 mb-2">
            {project.summary}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {project.projectType && (
            <span className="text-xs font-mono text-[#9676ce] uppercase">
              {project.projectType}
            </span>
          )}
          {year && (
            <span className="text-xs font-mono text-white/40">&middot; {year}</span>
          )}
          {skillTags.map((skill) => (
            <span
              key={skill}
              className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/75 border border-white/10 capitalize"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 md:justify-end">
        {isInternal && (
          <NavLink
            to={`/project/${project.slug}`}
            className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#9676ce]/20 border border-[#9676ce]/40 text-[#aed2ff] hover:bg-[#9676ce]/30 transition-colors duration-200"
          >
            Case Study
          </NavLink>
        )}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} live demo`}
            className="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/5 border border-white/15 text-white/85 hover:bg-white/10 transition-colors duration-200"
          >
            Live ↗
          </a>
        )}
        {project.github_link && (
          <a
            href={project.github_link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} repository`}
            className="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/5 border border-white/15 text-white/85 hover:bg-white/10 transition-colors duration-200"
          >
            Code
          </a>
        )}
      </div>
    </div>
  );

  return (
    <article className="group w-full rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-[#9676ce]/50 hover:bg-white/[0.04] transition-all duration-300">
      {rowInner}
    </article>
  );
}
