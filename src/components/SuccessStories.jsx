
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const stories = [
  { number: "01", color: "#0870E8" },
  { number: "02", color: "#071B3D" },
  { number: "03", color: "#071F70" },
];

export default function SuccessStories() {
  const [activeStory, setActiveStory] = useState(1);

  return (
    <section id="success-stories" className="w-full">
      {/* OUTER FRAME */}
      <div className="mx-auto w-full max-w-360 px-5  sm:px-8 lg:px-10 ">

        {/* INNER FRAME: 1360 × 733 AT 1440 VIEWPORT */}
       <div className="grid h-auto w-full grid-cols-1 overflow-hidden border border-[#eeeeee] lg:h-150 lg:grid-cols-[0.5fr_1fr]">

          {/* LEFT INTRODUCTION */}
          <div className="flex flex-col mt-10 bg-white px-7 py-16 sm:px-10 lg:px-7.5 lg:py-0">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-1.25 w-1.25 bg-[#0870E8]" />
              <span className="text-[9px] font-medium tracking-[0.5px] text-black">
                SUCCESS STORIES
              </span>
            </div>

            <h2 className="max-w-97.5 text-[40px] font-normal leading-[1.08] tracking-[-1.8px] text-black sm:text-[48px] lg:text-[54px]">
              Production Outcomes, Not Pilots.
            </h2>

            <p className="mt-5 max-w-97.5 text-[13px] leading-[1.65] text-[#888888]">
              From clinical AI to core banking to enterprise platforms.
              Systems serving millions of users, launched on time, running
              at scale.
            </p>

            {/* SQUARE-CORNER CTA */}
            <a
              href="#all-success-stories"
              className="group mt-10 inline-flex w-fit items-center gap-3 bg-[#17469B] py-1.75 pl-3 pr-1 text-[11px] text-white transition-colors duration-300 hover:bg-[#0066E8]"
            >
              All Success Stories
              <span className="flex h-6 w-6 items-center justify-center bg-white text-black">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </div>

          {/* RIGHT INTERACTIVE PANELS */}
          <div className="flex h-120 min-w-0 w-full overflow-hidden lg:h-full">
            {stories.map((story, index) => {
              const isActive = activeStory === index;
              const isImageCard = index === 1;

              return (
                <article
                  key={story.number}
                  tabIndex={0}
                  aria-label={`Success story ${story.number}`}
                  onMouseEnter={() => setActiveStory(index)}
                  onFocus={() => setActiveStory(index)}
                  onClick={() => setActiveStory(index)}
                  className={`group relative min-w-0 cursor-pointer overflow-hidden outline-none transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "flex-[2.2]" : "flex-[0.65]"
                  }`}
                  style={{ backgroundColor: story.color }}
                >
                  {/* CARD BACKGROUND */}
                  {isImageCard ? (
                    <>
                      <img
                        src="/story-bg.jpg"
                        alt=""
                        draggable="false"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                      />
                      <div
                        className={`absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-[#002Caa]/75 transition-opacity duration-500 ${
                          isActive ? "opacity-100" : "opacity-40"
                        }`}
                      />
                    </>
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: story.color }}
                    />
                  )}

                  {/* NUMBER — HIDDEN WHEN EXPANDED */}
                  <span
                    className={`absolute left-5 top-6 z-20 text-[16px] font-normal text-white transition-all duration-500 sm:left-6 sm:top-6 ${
                      isActive
                        ? "-translate-y-3 opacity-0"
                        : "translate-y-0 opacity-100"
                    }`}
                  >
                    {story.number}
                  </span>

                  {/* LOGO — BOTTOM VERTICAL / TOP HORIZONTAL */}
                  <img
                    src="/Logo.png"
                    alt="LGPSM"
                    draggable="false"
                    className={`absolute z-20 object-contain transition-all duration-700 ease-in-out ${
                      isActive
                        ? "left-5 top-5 h-9 w-31.25 translate-x-0 rotate-0 opacity-100 sm:left-6 sm:top-6 sm:h-10 sm:w-37.5"
                        : "bottom-12 left-1/4 h-7 w-22.5 -translate-x-1/2 -rotate-90 opacity-100 sm:h-8 sm:w-26.25"
                    }`}
                  />

                  {/* STORY CONTENT — CARD 02 ONLY */}
                  {isImageCard && (
                    <div
                      className={`absolute inset-x-5 bottom-6 z-20 transition-all duration-500 sm:inset-x-6 sm:bottom-7 ${
                        isActive
                          ? "visible translate-y-0 opacity-100 delay-150"
                          : "invisible translate-y-5 opacity-0"
                      }`}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <p className="text-[58px] font-normal leading-none tracking-[-4px] text-white sm:text-[76px] lg:text-[86px]">
                          94%
                        </p>

                        <div className="max-w-57.5 pb-1">
                          <p className="mb-4 text-[10px] leading-[1.6] text-white sm:text-[11px]">
                            On-Device Analysis &amp; Data Management
                            <br />
                            for Ear Infection Assessment
                          </p>

                          <a
                            href="#read-more"
                            onClick={(event) => event.stopPropagation()}
                            className="group/read inline-flex items-center gap-2 bg-white py-1 pl-2 pr-1 text-[11px] text-black transition-colors duration-300 hover:bg-[#e8efff]"
                          >
                            Read More
                            <span className="flex h-6 w-6 items-center justify-center bg-[#0870E8] text-white">
                              <ArrowUpRight
                                size={14}
                                className="transition-transform duration-200 group-hover/read:translate-x-0.5 group-hover/read:-translate-y-0.5"
                              />
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
