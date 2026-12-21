import React, { useEffect } from "react";
import Stack from "../Stack";
import WorkSnippetCard from "../WorkSnippetCard";
import AboutMeCard from "../AboutMeCard";
import CircularGallery from "../CircularGallery";
import { PageSeo } from "../Seo";
import Background from "../Background";
import { NavLink } from "react-router-dom";
import { ApiBaseURL } from "../..";
import { gsap, CSSPlugin, Expo } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useQuery } from "@tanstack/react-query";
import { ProjectCardSkeleton, StackSkeleton } from "../SkeletonLoaders";

gsap.registerPlugin(CSSPlugin, ScrollTrigger);

export default function Home() {
  // projects load
  const projectsQuery = useQuery({
    queryKey: ["Projects"],
    queryFn: () =>
      fetch(`${ApiBaseURL}api/projects`).then((res) => {
        if (!res.ok) throw new Error("Failed to load projects");
        return res.json();
      }),
  });
  const projects = Array.isArray(projectsQuery.data)
    ? projectsQuery.data
    : Array.isArray(projectsQuery.data?.data)
    ? projectsQuery.data.data
    : [];

  // stack Load
  const stackQuery = useQuery({
    queryKey: ["Stack"],
    queryFn: () =>
      fetch(`${ApiBaseURL}api/stack`).then((res) => {
        if (!res.ok) throw new Error("Failed to load stack");
        return res.json();
      }),
  });
  const stack = Array.isArray(stackQuery.data)
    ? stackQuery.data
    : Array.isArray(stackQuery.data?.data)
    ? stackQuery.data.data
    : [];

  const { data: galleryData } = useQuery({
    queryKey: ["GalleryImages"],
    queryFn: () =>
      fetch(`${ApiBaseURL}api/gallery`)
        .then((res) => res.json())
        .then((json) => json.data ?? []),
    staleTime: 1000 * 30,
  });

  const { data: aboutData } = useQuery({
    queryKey: ["AboutData"],
    queryFn: () =>
      fetch(`${ApiBaseURL}api/about`)
        .then((res) => res.json())
        .then((json) => json ?? {}),
    staleTime: 1000 * 30,
  });

  const galleryItems = Array.isArray(galleryData) && galleryData.length > 0 ? galleryData : undefined;

  useEffect(() => {
    window.scrollTo(0,0);
    document.title = "Sudarshan Kakde";
    const t1 = gsap.timeline({
      onComplete: () => {},
    });
    t1.to(".SubHero", {
      opacity: 1,
      stagger: 0.15,
      ease: Expo.easeInOut,
      duration: 0.6,
    });
  }, []);

  return (
    <div data-scroll-section >
      <PageSeo
        title="Home"
        description="Hi, I'm Sudarshan — a Full Stack Developer crafting web and cross-platform experiences. Explore my projects, blog and contact me for freelance work."
      />
      {/* hero */}
      <div className="flex flex-col h-[80vh]  md:h-screen items-center justify-center w-full  ">
        <Background />
        <div
          className="flex flex-col items-center justify-center w-full "
          id="hero"
        >
          <div className="flex flex-row p-3 gap-2 justify-center items-center md:cursor-pointer z-10 SubHero">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path
                d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"
                stroke="#9B96B0"
                fill="none"
                strokeWidth="2px"
              ></path>
              <path
                d="M5 3v4"
                stroke="#9B96B0"
                fill="none"
                strokeWidth="2px"
              ></path>
              <path
                d="M19 17v4"
                stroke="#9B96B0"
                fill="none"
                strokeWidth="2px"
              ></path>
              <path
                d="M3 5h4"
                stroke="#9B96B0"
                fill="none"
                strokeWidth="2px"
              ></path>
              <path
                d="M17 19h4"
                stroke="#9B96B0"
                fill="none"
                strokeWidth="2px"
              ></path>
            </svg>
            <p className="text-2xl font-semibold text-[#9B96B0]">
              Hello I'm Sudarshan,
            </p>
          </div>
          <div
            className="text-4xl md:text-7xl md:w-[60%] text-center z-10 font-semibold mb-5 SubHero"
            id="heroText"
          >
            <span className="Hero2-1">
              Making <span id="CodeHeroText">code</span> and{" "}
              <span id="PixelHeroText">pixel</span>
            </span>
            <span className="Hero2-2">dance in harmony.</span>
          </div>
          <div className="flex flex-row justify-center gap-10 capitalize z-10 Hero3 SubHero">
            <NavLink to="blog" className="btn">
              <span>blogs</span>
              <svg version="1.1" viewBox="0 0 152.9 43.4">
                <path d="M151.9,13.6c0,0,3.3-9.5-85-8.3c-97,1.3-58.3,29-58.3,29s9.7,8.1,69.7,8.1c68.3,0,69.3-23.1,69.3-23.1 s1.7-10.5-14.7-18.4" />
              </svg>
            </NavLink>
            <NavLink to="about" className="btn">
              about me
            </NavLink>
          </div>
          <div className="SubHero">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-bounce mt-10 text-white"
            >
              <line
                x1="12"
                x2="12"
                y1="5"
                y2="19"
                stroke="#9B96B0"
                fill="none"
                strokeWidth="2px"
              ></line>
              <polyline
                points="19 12 12 19 5 12"
                stroke="#9B96B0"
                fill="none"
                strokeWidth="2px"
              ></polyline>
            </svg>
          </div>
        </div>
      </div>

      {/* work */}
      <div
        className="flex flex-col items-center justify-center gap-7  z-10 my-24"
        id="work"
      >
        <h2 className="text-5xl md:text-6xl relative font-semibold md:text-center md:px-0 text-start px-10 SubHeadText ">
          <span>WORK SNIPPETS.</span>
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl px-4 justify-items-center"
          id="portfolio"
        >
          {!projectsQuery.isLoading ? (
            projects.slice(0, 4).map((project) => (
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
            ))
          ) : (
            <>
              {Array.from({ length: 4 }).map((_, i) => (
                <ProjectCardSkeleton key={i} />
              ))}
            </>
          )}
        </div>
        <NavLink
          to="project"
          className="my-10 marker flex flex-row justify-center items-center gap-2 border-2 p-2 bg-transparent  group relative "
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-target transition-all duration-300 ease-in-out group-hover:-rotate-12 fill-[var(--text-color)] group-hover:fill-slate-300  absolute -top-4 -right-4 bg-[var(--bg-purple)]"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="#9B96B0"
              fill="none"
              strokeWidth="2px"
            ></circle>
            <circle
              cx="12"
              cy="12"
              r="6"
              stroke="#9B96B0"
              fill="none"
              strokeWidth="2px"
            ></circle>
            <circle
              cx="12"
              cy="12"
              r="2"
              stroke="#9B96B0"
              fill="none"
              strokeWidth="2px"
            ></circle>
          </svg>{" "}
          See Other Projects
        </NavLink>
      </div>
      {/* stack */}
      <div className="flex flex-col items-center justify-start w-full z-10   min-h-auto my-24">
        {!stackQuery.isLoading ? (
          <Stack stack={stack} />
        ) : (
          <StackSkeleton />
        )}
      </div>

      {/* About Me & Gallery */}
      <div className="flex flex-col items-center justify-center w-full z-10 py-10 min-h-[80vh]">
        {/* Top Borderless Auto-Rotating Circular Gallery */}
        <div className="w-full h-[480px] md:h-[550px] relative z-10 overflow-hidden pt-2 mb-4">
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.03}
            autoRotate={true}
            autoRotateSpeed={0.05}
          />
        </div>

        <div className="w-full">
          <AboutMeCard
            title="About Me."
            aboutText={aboutData?.about_me}
            titleClasses="text-5xl md:text-6xl font-semibold w-full md:text-center md:px-0 text-start px-10 SubHeadText"
          />
        </div>
        <NavLink
          to="about"
          className="bg-purple-600  border px-3 py-2 rounded  font-bold hover:bg-purple-950"
        >
          More about me
        </NavLink>
      </div>
    </div>
  );
}
