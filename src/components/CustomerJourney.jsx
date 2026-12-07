
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Diagnose",
    description:
      "Identify business challenges, uncover opportunities, and define a clear roadmap for digital transformation.",
  },
  {
    number: "02",
    title: "Pilot & Prototype",
    description:
      "Validate ideas through rapid prototyping, user testing, and iterative feedback before full implementation.",
  },
  {
    number: "03",
    title: "Build & Maintain",
    description:
      "Develop reliable digital solutions, ensure seamless performance, and provide continuous support and improvements.",
  },
  {
    number: "04",
    title: "Scale",
    description:
      "Expand capabilities, optimize operations, and confidently grow your business with scalable technology solutions.",
  },
];

export default function CustomerJourney() {
  const sectionRef = useRef(null);
  const boxRefs = useRef([]);
  const lineRefs = useRef([]);
  const leftDiamondRefs = useRef([]);
  const rightDiamondRefs = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const boxes = boxRefs.current.filter(Boolean);
      const lines = lineRefs.current.filter(Boolean);
      const leftDiamonds = leftDiamondRefs.current.filter(Boolean);
      const rightDiamonds = rightDiamondRefs.current.filter(Boolean);

      gsap.set(boxes, { opacity: 0.15 });
      gsap.set(lines, {
        scaleX: 0,
        transformOrigin: "left center",
      });
      gsap.set([...leftDiamonds, ...rightDiamonds], {
        opacity: 0,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 80%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      steps.forEach((_, index) => {
        timeline.to(boxRefs.current[index], {
          opacity: 1,
          duration: 0.6,
        });

        timeline.to(
          lineRefs.current[index],
          {
            scaleX: 1,
            duration: 0.8,
          },
          "<0.15"
        );

        timeline.to(
          [
            leftDiamondRefs.current[index],
            rightDiamondRefs.current[index],
          ],
          {
            opacity: 1,
            duration: 0.2,
          },
          "<0.5"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Side vertical borders */}
      <div className="pointer-events-none absolute inset-y-0 left-5 w-px bg-[#EEEEEE] sm:left-8 lg:left-10" />
      <div className="pointer-events-none absolute inset-y-0 right-5 w-px bg-[#EEEEEE] sm:right-8 lg:right-10" />

      {/* Top horizontal border - stops at side lines */}
      <div className="pointer-events-none absolute left-5 right-5 top-0 h-px bg-[#EEEEEE] sm:left-8 sm:right-8 lg:left-10 lg:right-10" />

      {/* Bottom horizontal border - stops at side lines */}
      <div className="pointer-events-none absolute bottom-0 left-5 right-5 h-px bg-[#EEEEEE] sm:left-8 sm:right-8 lg:left-10 lg:right-10" />

      {/* Main container */}
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-10">
        {/* Extra spacing between content and vertical borders */}
        <div className="px-4 sm:px-5 lg:px-6">
          {/* Heading */}
          <div className="mb-12 sm:mb-14 lg:mb-10">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1 w-1 bg-[#0870E8]" />
              <span className="text-[10px] font-medium uppercase tracking-wide text-black">
                Customer Journey
              </span>
            </div>

            <h2 className="font-sans text-4xl font-normal leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-[40px]">
              From First Conversation
              <br />
              To Production.
            </h2>
          </div>

          {/* Desktop timeline */}
          <div className="hidden lg:block">
            {/* Boxes and connecting lines */}
            <div className="grid grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.number} className="relative h-12 min-w-0">
                  {/* Number box */}
                  <div
                    ref={(el) => (boxRefs.current[index] = el)}
                    className="relative z-10 flex h-8 w-7.5 items-center justify-center bg-black font-sans text-xs font-normal text-white"
                  >
                    {step.number}
                  </div>

                  {/* Line with diamond markers on both ends */}
                  <div className="absolute left-8.5 right-0 top-4 flex h-px items-center">
                    <span
                      ref={(el) => (leftDiamondRefs.current[index] = el)}
                      className="absolute left-0 z-10 h-1 w-1 rotate-45 bg-black"
                    />

                    <div
                      ref={(el) => (lineRefs.current[index] = el)}
                      className="h-px w-full bg-[#333333]"
                    />

                    <span
                      ref={(el) => (rightDiamondRefs.current[index] = el)}
                      className="absolute right-0 z-10 h-1 w-1 rotate-45 bg-black"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Descriptions */}
            <div className="mt-16 grid grid-cols-4 gap-0">
              {steps.map((step) => (
                <div key={step.number} className="max-w-60 pr-5">
                  <h3 className="font-sans text-sm font-medium text-black xl:text-base">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-normal text-[#888888] xl:text-xs">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile and tablet timeline */}
          <div className="lg:hidden">
            {steps.map((step, index) => (
              <div key={step.number} className="flex gap-5">
                <div className="flex w-7.5 shrink-0 flex-col items-center">
                  <div className="flex h-8 w-7.5 shrink-0 items-center justify-center bg-black font-sans text-xs text-white">
                    {step.number}
                  </div>

                  {index !== steps.length - 1 && (
                    <div className="relative my-2 h-20 w-px bg-[#333333]">
                      <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-black" />
                    </div>
                  )}
                </div>

                <div className="pb-10 pt-1">
                  <h3 className="font-sans text-base font-medium text-black">
                    {step.title}
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#888888] sm:text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
