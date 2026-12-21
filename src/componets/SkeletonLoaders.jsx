import React from "react";

// Reusable base shimmer block styled for the dark purple glass theme
const Bone = ({ className = "", style }) => (
  <div
    style={style}
    className={`bg-gradient-to-r from-white/[0.06] via-[#9676ce]/15 to-white/[0.06] rounded-lg animate-pulse ${className}`}
  />
);

// Matches FeaturedProjectCard on /project
export function FeaturedProjectSkeleton() {
  return (
    <div className="w-full rounded-3xl border border-[#9676ce]/25 bg-white/[0.02] p-4 md:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <Bone className="w-full h-[16rem] md:h-[22rem] rounded-2xl" />
        </div>
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Bone className="h-6 w-32 rounded-full" />
            <Bone className="h-6 w-20 rounded-full" />
            <Bone className="h-4 w-12 rounded-md" />
          </div>
          <Bone className="h-8 w-4/5 rounded-md" />
          <div className="space-y-2">
            <Bone className="h-4 w-full rounded-md" />
            <Bone className="h-4 w-11/12 rounded-md" />
            <Bone className="h-4 w-3/4 rounded-md" />
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {[1, 2, 3, 4].map((i) => (
              <Bone key={i} className="h-6 w-16 rounded-full" />
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <Bone className="h-10 w-36 rounded-xl" />
            <Bone className="h-10 w-24 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Matches search, view toggle & category filter bar on /project
export function ProjectFilterSkeleton() {
  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/[0.02] p-4 flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <Bone className="h-9 flex-1 max-w-xl rounded-full" />
        <div className="flex items-center gap-3">
          <Bone className="h-4 w-20 rounded-md" />
          <Bone className="h-9 w-28 rounded-xl" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {[56, 92, 74, 84, 68].map((w, i) => (
          <Bone key={i} className="h-7 rounded-full" style={{ width: `${w}px` }} />
        ))}
      </div>
    </div>
  );
}

// Matches upgraded WorkSnippetCard (Home, Project, ReadProject)
export function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col justify-between h-full w-full max-w-[90vw] md:max-w-[35rem] rounded-3xl border border-white/10 bg-white/[0.02] p-3.5">
      <div>
        <div className="relative">
          <Bone className="rounded-2xl h-[18rem] md:h-[20rem] w-full" />
          <div className="absolute top-3 left-3 flex gap-2">
            <Bone className="h-5 w-20 rounded-full" />
            <Bone className="h-5 w-12 rounded-full" />
          </div>
        </div>
        <div className="mt-4 px-1">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 space-y-2">
              <Bone className="h-3 w-20 rounded-md" />
              <Bone className="h-7 w-3/4 rounded-md" />
            </div>
            <div className="flex gap-1.5 pt-1">
              <Bone className="h-9 w-9 rounded-xl" />
              <Bone className="h-9 w-9 rounded-xl" />
            </div>
          </div>
          <div className="space-y-1.5 mt-3">
            <Bone className="h-3.5 w-full rounded-md" />
            <Bone className="h-3.5 w-4/5 rounded-md" />
          </div>
        </div>
      </div>
      <div className="mt-4 px-1 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <Bone className="h-5 w-14 rounded-full" />
          <Bone className="h-5 w-16 rounded-full" />
          <Bone className="h-5 w-12 rounded-full" />
        </div>
        <Bone className="h-4 w-24 rounded-md" />
      </div>
    </div>
  );
}

// Matches blog list card on /blog
export function BlogCardSkeleton() {
  return (
    <div className="flex md:flex-row flex-col items-center w-full md:max-w-4xl justify-center border border-white/10 bg-white/[0.02] rounded-2xl mb-5">
      <div className="flex flex-col md:flex-row gap-5 p-5 items-center w-full">
        <div className="w-full md:w-[50%]">
          <Bone className="rounded-2xl h-[200px] w-full" />
        </div>
        <div className="flex flex-col w-full md:w-[50%] justify-center gap-3">
          <Bone className="h-6 w-28 rounded-md" />
          <Bone className="h-7 w-4/5 rounded-md" />
          <Bone className="h-4 w-full rounded-md" />
          <Bone className="h-4 w-11/12 rounded-md" />
          <Bone className="h-4 w-2/3 rounded-md" />
        </div>
      </div>
    </div>
  );
}

// Matches experience timeline card on /experience
export function ExperienceTimelineSkeleton() {
  return (
    <div className="group relative">
      <div className="absolute top-5 left-1 h-6 w-6 rounded-full bg-[#9676ce]/25 border border-[#aed2ff]/30 animate-pulse hidden md:block" />
      <div className="ml-0 md:ml-12 relative overflow-hidden rounded-xl p-6 border border-white/10 bg-white/[0.02] backdrop-blur-sm">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-5">
          <Bone className="h-8 w-3/5 rounded-md" />
          <Bone className="h-8 w-32 rounded-full" />
        </div>
        <Bone className="h-6 w-2/5 rounded-md mb-6" />
        <div className="space-y-3">
          {[100, 88, 70].map((w, i) => (
            <div key={i} className="flex items-center gap-3">
              <Bone className="h-1.5 w-1.5 rounded-full shrink-0" />
              <Bone className="h-4 rounded-md" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Full-page blog read skeleton matching ReadBlog layout
export function BlogArticleSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row w-full max-w-[90%] mx-auto gap-8 justify-center pt-4 pb-20">
      <div className="hidden lg:block min-w-[220px] shrink-0 pt-4 space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Bone className="h-0.5 w-10 rounded-full" />
            <Bone className="h-4 rounded-md" style={{ width: `${80 + (i % 3) * 28}px` }} />
          </div>
        ))}
      </div>
      <div className="flex-1 w-full">
        <div className="flex gap-2 items-center mb-6">
          <Bone className="h-4 w-14 rounded-md" />
          <Bone className="h-4 w-3 rounded-md" />
          <Bone className="h-4 w-40 rounded-md" />
        </div>
        <Bone className="rounded-2xl w-full mb-8" style={{ aspectRatio: "16/9" }} />
        <Bone className="h-9 w-5/6 rounded-md mb-4" />
        <div className="flex flex-wrap gap-3 mb-5">
          {[112, 96, 80, 64].map((w, i) => (
            <Bone key={i} className="h-4 rounded-full" style={{ width: `${w}px` }} />
          ))}
        </div>
        <div className="flex gap-2 mb-8">
          <Bone className="h-6 w-16 rounded-full" />
          <Bone className="h-6 w-20 rounded-full" />
          <Bone className="h-6 w-14 rounded-full" />
        </div>
        <div className="space-y-3 mb-12">
          {[100, 95, 100, 84, 98, 88, 76, 92, 60].map((w, i) => (
            <Bone key={i} className="h-4 rounded-md" style={{ width: `${w}%` }} />
          ))}
        </div>
        <Bone className="h-7 w-40 rounded-md mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[0, 1].map((i) => (
            <div key={i} className="flex flex-col gap-3 border border-white/10 bg-white/[0.02] rounded-2xl p-4">
              <Bone className="rounded-xl w-full" style={{ aspectRatio: "16/9" }} />
              <Bone className="h-5 w-3/4 rounded-md" />
              <Bone className="h-4 w-1/2 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Full-page project case study skeleton matching upgraded ReadProject layout
export function ProjectArticleSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row w-full max-w-[90%] mx-auto gap-6 lg:gap-8 justify-center pt-2 pb-12">
      <div className="hidden lg:block min-w-[200px] shrink-0 pt-2 space-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Bone className="h-0.5 w-10 rounded-full" />
            <Bone className="h-4 rounded-md" style={{ width: `${72 + (i % 3) * 24}px` }} />
          </div>
        ))}
      </div>
      <div className="flex-1 min-w-0 w-full">
        <div className="flex gap-2 items-center mb-4">
          <Bone className="h-4 w-16 rounded-md" />
          <Bone className="h-4 w-3 rounded-md" />
          <Bone className="h-4 w-44 rounded-md" />
        </div>
        <Bone className="rounded-2xl w-full mb-6" style={{ aspectRatio: "16/9" }} />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
          <div className="flex-1 space-y-2">
            <Bone className="h-9 w-3/4 rounded-md" />
            <Bone className="h-4 w-48 rounded-md" />
          </div>
          <div className="flex gap-3">
            <Bone className="h-10 w-28 rounded-xl" />
            <Bone className="h-10 w-28 rounded-xl" />
          </div>
        </div>
        {/* Snapshot Bar Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 space-y-2">
              <Bone className="h-3 w-16 rounded-md" />
              <Bone className="h-4 w-24 rounded-md" />
            </div>
          ))}
        </div>
        <div className="space-y-3 mb-8">
          {[100, 95, 100, 85, 96, 88, 72, 90, 64].map((w, i) => (
            <Bone key={i} className="h-4 rounded-md" style={{ width: `${w}%` }} />
          ))}
        </div>
        <Bone className="h-20 w-full rounded-2xl mb-10" />
        {/* Prev / Next Navigation Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-white/10 mb-8">
          <Bone className="h-20 rounded-2xl" />
          <Bone className="h-20 rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center pt-6 border-t border-white/10">
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
        </div>
      </div>
    </div>
  );
}

// Tech stack grid skeleton on Home
export function StackSkeleton() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <Bone className="h-10 w-48 rounded-md mx-auto mb-8" />
      <div className="flex flex-row flex-wrap justify-center gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <Bone key={i} className="h-16 w-28 rounded-2xl border border-white/10" />
        ))}
      </div>
    </div>
  );
}

// Inline pulsing dots for buttons
export function ButtonDotsLoader({ color = "#aed2ff" }) {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full animate-bounce"
          style={{
            backgroundColor: color,
            animationDelay: `${i * 150}ms`,
          }}
        />
      ))}
    </div>
  );
}
