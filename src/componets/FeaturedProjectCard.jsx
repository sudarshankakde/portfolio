import React from "react";
import { NavLink } from "react-router-dom";
import { extractYear, parseSkills, resolveProjectImg } from "./projectUtils";

export default function FeaturedProjectCard({ project }) {
  const isInternal = Boolean(project.has_case_study && project.slug);
  const imageSrc = resolveProjectImg(project.Thumbnail);
  const skillTags = parseSkills(project.skills).slice(0, 5);
  const year = extractYear(project.doneOn);

  return (
    <article className="group w-full rounded-3xl border border-[#9676ce]/35 bg-gradient-to-br from-[#9676ce]/10 via-[#12101a]/90 to-white/[0.02] p-4 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:border-[#9676ce]/65 transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-[#12101a]">
          {isInternal ? (
            <NavLink to={`/project/${project.slug}`} className="block">
              <img
                src={imageSrc}
                alt={project.name}
                loading="eager"
                className="w-full h-[16rem] md:h-[22rem] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </NavLink>
          ) : (
            <a
              href={project.link || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img
                src={imageSrc}
                alt={project.name}
                loading="eager"
                className="w-full h-[16rem] md:h-[22rem] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4 text-left">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#9676ce]/25 text-[#aed2ff] border border-[#9676ce]/40">
                Featured Project
              </span>
              {project.projectType && (
                <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-white/70 border border-white/10">
                  {project.projectType}
                </span>
              )}
              {year && (
                <span className="text-[11px] font-mono text-white/50">
                  {year}
                </span>
              )}
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">
              {project.name}
            </h3>
            {project.summary && (
              <p className="text-sm md:text-[15px] text-white/70 leading-relaxed line-clamp-4 mb-4">
                {project.summary}
              </p>
            )}

            {skillTags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {skillTags.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-[#aed2ff] border border-white/10 capitalize"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {isInternal && (
              <NavLink
                to={`/project/${project.slug}`}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#9676ce] to-[#7d57c1] text-white hover:opacity-90 transition-opacity duration-200"
              >
                Read Case Study →
              </NavLink>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors duration-200"
              >
                Live Demo
              </a>
            )}
            {project.github_link && (
              <a
                href={project.github_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/5 text-white/85 hover:bg-white/10 transition-colors duration-200"
              >
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
