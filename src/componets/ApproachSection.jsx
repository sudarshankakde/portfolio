import React, { useState } from "react";
import CardSwap, { Card } from "./CardSwap";
import { APPROACH_STEPS } from "./approachSteps";

function ApproachSection({ isMobile }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pinnedIndex, setPinnedIndex] = useState(null);
  const [frontIndex, setFrontIndex] = useState(0);

  const controlledIndex = hoveredIndex !== null ? hoveredIndex : pinnedIndex;
  const highlightedIndex = controlledIndex !== null ? controlledIndex : frontIndex;

  const handleToggleStep = (index) => {
    setPinnedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="my-24 w-[90%] max-w-7xl mx-auto z-10 relative">
      <h2 className="md:text-6xl text-5xl mb-4 font-Kalnia z-50 select-none">
        My Approach to Work
      </h2>
      <p className="text-[#dadada]/65 text-sm md:text-base font-mono mb-12 md:mb-16 max-w-2xl mx-auto">
        How I turn complex ideas into scalable, beautiful digital products
        step-by-step
      </p>

      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[500px]"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {/* Left Column: Interactive Step List synced with CardSwap */}
        <div className="flex flex-col gap-5 text-left order-2 lg:order-1">
          {APPROACH_STEPS.map((step, index) => {
            const isActive = highlightedIndex === index;
            const isPinned = pinnedIndex === index;

            return (
              <button
                key={step.id}
                type="button"
                onMouseEnter={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => handleToggleStep(index)}
                aria-pressed={isPinned}
                className={`group w-full text-left p-5 md:p-6 rounded-2xl border backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9676ce] ${
                  isActive
                    ? "border-[#9676ce]/70 bg-[#9676ce]/10 lg:translate-x-2 shadow-[0_12px_32px_rgba(150,118,206,0.18)]"
                    : "border-[#ffffff]/10 bg-[#ffffff]/[0.03] hover:border-[#9676ce]/40"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`text-xs font-mono tracking-widest uppercase font-bold transition-colors duration-300 ${
                        isActive ? "text-[#aed2ff]" : "text-[#9676ce]"
                      }`}
                    >
                      {step.label}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-[#ffffff] mt-1 mb-2">
                      {step.heading}
                    </h3>
                    <p className="text-sm text-[#dadada]/75 leading-relaxed font-sans">
                      {step.summary}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-full border text-sm transition-all duration-300 shrink-0 ${
                      isActive
                        ? "border-[#9676ce] bg-[#9676ce]/25 text-[#ffffff] translate-x-0.5"
                        : "border-[#ffffff]/15 text-[#dadada]/50"
                    }`}
                  >
                    →
                  </span>
                </div>

                {isPinned && (
                  <span className="mt-2.5 inline-block text-[10px] font-mono uppercase tracking-widest text-[#aed2ff]/80">
                    Pinned · click to resume auto
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column: Original CardSwap animation controlled by step hover */}
        <div className="relative w-full h-[450px] flex items-center justify-center overflow-visible order-1 lg:order-2">
          <CardSwap
            width={340}
            height={380}
            cardDistance={35}
            verticalDistance={45}
            delay={isMobile ? 3500 : 4500}
            pauseOnHover={true}
            skewAmount={4}
            activeIndex={controlledIndex}
            onActiveChange={setFrontIndex}
          >
            {APPROACH_STEPS.map((step, index) => (
              <Card
                key={step.id}
                onClick={() => handleToggleStep(index)}
                className="p-6 flex flex-col justify-between border border-[#9676ce]/30 bg-[#12101a] rounded-2xl shadow-2xl cursor-pointer"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#9676ce]/20 flex items-center justify-center text-2xl mb-4">
                    {step.icon}
                  </div>
                  <span className="text-xs font-mono text-[#9676ce] tracking-widest uppercase font-bold">
                    Step {step.number}
                  </span>
                  <h3 className="text-2xl font-bold text-[#ffffff] mt-1 mb-3">
                    {step.shortTitle}
                  </h3>
                  <p className="text-sm text-[#dadada]/75 leading-relaxed">
                    {step.cardSummary}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-[#ffffff]/10 text-xs font-mono text-[#dadada]/50">
                  {step.tags.map((tag, tagIdx) => (
                    <React.Fragment key={tag}>
                      {tagIdx > 0 && <span>&bull;</span>}
                      <span>{tag}</span>
                    </React.Fragment>
                  ))}
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
}

export default ApproachSection;
