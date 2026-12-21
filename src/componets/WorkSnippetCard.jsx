import React from "react";
import { NavLink } from "react-router-dom";
import { extractYear, parseSkills, resolveProjectImg } from "./projectUtils";

function GithubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="currentColor"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="18"
      height="18"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function WorkSnippetCard({
  slug,
  has_case_study,
  Thumbnail,
  title,
  link,
  github_link,
  skills,
  projectType,
  summary,
  doneOn,
}) {
  const isInternal = Boolean(has_case_study && slug);
  const primaryPath = isInternal ? `/project/${slug}` : link || "#";
  const imageSrc = resolveProjectImg(Thumbnail);
  const skillTags = parseSkills(skills);
  const visibleSkills = skillTags.slice(0, 3);
  const extraSkillCount = Math.max(0, skillTags.length - visibleSkills.length);
  const year = extractYear(doneOn);

  const imageContent = (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#12101a]">
      <img
        src={imageSrc}
        alt={title}
        loading="lazy"
        className="w-full h-[18rem] md:h-[20rem] object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
        {has_case_study && (
          <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#12101a]/85 text-[#aed2ff] border border-[#9676ce]/50 backdrop-blur-md">
            Case Study
          </span>
        )}
        {year && (
          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-black/65 text-white/80 border border-white/15 backdrop-blur-md">
            {year}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <article className="group workCard flex flex-col justify-between h-full w-full max-w-[90vw] md:max-w-[35rem] rounded-3xl border border-white/10 bg-white/[0.02] p-3.5 hover:border-[#9676ce]/50 hover:bg-white/[0.04] transition-all duration-300 shadow-lg">
      <div>
        {isInternal ? (
          <NavLink to={primaryPath} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9676ce] rounded-2xl">
            {imageContent}
          </NavLink>
        ) : (
          <a
            href={primaryPath}
            target="_blank"
            rel="noopener noreferrer"
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9676ce] rounded-2xl"
          >
            {imageContent}
          </a>
        )}

        <div className="mt-4 px-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {projectType && (
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#9676ce] mb-1">
                  {projectType}
                </p>
              )}
              <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug truncate">
                {title}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 pt-1">
              {github_link && (
                <a
                  href={github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} source code on GitHub`}
                  title="GitHub Repository"
                  className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-white/75 flex items-center justify-center hover:text-white hover:border-[#9676ce]/50 hover:bg-white/10 transition-colors duration-200"
                >
                  <GithubIcon />
                </a>
              )}
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${title} live demo`}
                  title="Live Demo"
                  className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-white/75 flex items-center justify-center hover:text-white hover:border-[#9676ce]/50 hover:bg-white/10 transition-colors duration-200"
                >
                  <ExternalIcon />
                </a>
              )}
            </div>
          </div>

          {summary && (
            <p className="mt-2 text-sm text-white/65 leading-relaxed line-clamp-2">
              {summary}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 px-1 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleSkills.map((skill) => (
            <span
              key={skill}
              className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#9676ce]/15 text-[#aed2ff] border border-[#9676ce]/25 capitalize"
            >
              {skill}
            </span>
          ))}
          {extraSkillCount > 0 && (
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
              +{extraSkillCount}
            </span>
          )}
        </div>

        {isInternal && (
          <NavLink
            to={primaryPath}
            className="text-xs font-mono text-[#aed2ff] hover:text-white transition-colors duration-200 flex items-center gap-1 shrink-0"
          >
            Read case study <span aria-hidden="true">→</span>
          </NavLink>
        )}
      </div>
    </article>
  );
}
