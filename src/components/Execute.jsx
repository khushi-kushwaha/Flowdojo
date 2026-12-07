
// import { useState, useEffect, useRef, useLayoutEffect } from "react";
// import { ArrowUpRight } from "lucide-react";
// import gsap from "gsap";

// const disciplines = [
//   {
//     title: "AI & Machine Learning",
//     description:
//       "Production-grade ML pipelines, LLM integration, computer vision, and intelligent automation.",
//     nodes: [
//       "data.corpus",
//       "data.corpus",
//       "rag.pipeline",
//       "train.loop",
//       "evals.live",
//       "agent.router",
//       "registry",
//       "guardrails",
//     ],
//     activeNode: 2,
//   },
//   {
//     title: "Edge & Embedded",
//     description:
//       "Reliable embedded systems, edge computing, real-time processing, and connected devices.",
//     nodes: [
//       "device.core",
//       "edge.node",
//       "edge.runtime",
//       "sensor.loop",
//       "device.sync",
//       "system.router",
//       "firmware",
//       "telemetry",
//     ],
//     activeNode: 1,
//   },
//   {
//     title: "Cloud engineering",
//     description:
//       "Scalable cloud infrastructure, distributed systems, deployment pipelines, and platform engineering.",
//     nodes: [
//       "cloud.data",
//       "cloud.store",
//       "cloud.platform",
//       "build.loop",
//       "deploy.live",
//       "service.mesh",
//       "registry",
//       "monitoring",
//     ],
//     activeNode: 2,
//   },
//   {
//     title: "Open source & devtools",
//     description:
//       "Developer-first tooling, open source ecosystems, automation, and engineering workflows.",
//     nodes: [
//       "source.code",
//       "package.core",
//       "dev.pipeline",
//       "test.loop",
//       "docs.live",
//       "tool.router",
//       "registry",
//       "extensions",
//     ],
//     activeNode: 2,
//   },
//   {
//     title: "System & Embedded",
//     description:
//       "Systems-level engineering, hardware integration, performance optimization, and robust architecture.",
//     nodes: [
//       "system.core",
//       "system.data",
//       "runtime.engine",
//       "process.loop",
//       "metrics.live",
//       "kernel.router",
//       "registry",
//       "controls",
//     ],
//     activeNode: 2,
//   },
//   {
//     title: "GIS & geospatial engineering",
//     description:
//       "Geospatial data platforms, mapping systems, spatial intelligence, and location-based applications.",
//     nodes: [
//       "geo.data",
//       "map.store",
//       "gis.pipeline",
//       "spatial.loop",
//       "tiles.live",
//       "geo.router",
//       "registry",
//       "layers",
//     ],
//     activeNode: 2,
//   },
// ];

// const positions = [
//   { x: 22, y: 15 },
//   { x: 78, y: 15 },
//   { x: 50, y: 33 },
//   { x: 22, y: 52 },
//   { x: 78, y: 52 },
//   { x: 50, y: 73 },
//   { x: 22, y: 90 },
//   { x: 78, y: 90 },
// ];

// function ArchitectureDiagram({ discipline }) {
//   const connections = [
//     "M 22 15 H 39 Q 50 15 50 27",
//     "M 78 15 H 61 Q 50 15 50 27",
//     "M 22 52 H 39 Q 50 52 50 39",
//     "M 78 52 H 61 Q 50 52 50 39",
//     "M 50 39 V 67",
//     "M 22 90 H 39 Q 50 90 50 79",
//     "M 78 90 H 61 Q 50 90 50 79",
//   ];

//   return (
//     <div className="relative aspect-[1.72/1] w-full overflow-hidden border border-[#24242D] bg-[#030405]">
//       <svg
//         viewBox="0 0 100 100"
//         preserveAspectRatio="none"
//         className="absolute inset-0 h-full w-full"
//       >
//         {connections.map((path, index) => (
//           <path
//             key={index}
//             d={path}
//             fill="none"
//             stroke="#343943"
//             strokeWidth="0.18"
//             strokeDasharray="0.2 0.4"
//           />
//         ))}

//         <path
//           d="M 22 15 H 50 V 33 M 22 52 H 50 V 33 M 50 33 V 73 H 22"
//           fill="none"
//           stroke="#2878F0"
//           strokeWidth="0.2"
//           opacity="0.55"
//         />

//         <path
//           d="M 50 33 H 78 M 50 73 H 78"
//           fill="none"
//           stroke="#2878F0"
//           strokeWidth="0.2"
//           opacity="0.55"
//         />
//       </svg>

//       {discipline.nodes.map((node, index) => {
//         const position = positions[index];
//         const isActive = index === discipline.activeNode;

//         return (
//           <div
//             key={`${discipline.title}-${index}`}
//             className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap border px-2 py-1 text-[8px] transition-all duration-500 sm:px-3 sm:py-1.5 sm:text-[10px] ${
//               isActive
//                 ? "border-[#2878F0] bg-gradient-to-r from-[#2878F0] to-[#17115C] text-white"
//                 : "border-[#34343E] bg-[#08090D] text-[#E1E1E8]"
//             }`}
//             style={{
//               left: `${position.x}%`,
//               top: `${position.y}%`,
//             }}
//           >
//             {isActive && (
//               <span className="mr-1.5 h-1 w-1 shrink-0 bg-white" />
//             )}
//             {node}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// function DecorativeLines() {
//   return (
//     <div className="mt-5 w-full overflow-hidden">
//       <svg
//         viewBox="0 0 1000 55"
//         preserveAspectRatio="none"
//         className="block h-[38px] w-full"
//         fill="none"
//       >
//         <g stroke="#7896C4" strokeWidth="0.8" strokeLinecap="butt">
//           <path d="M0 4 H1000" />
//           <path d="M0 15 H1000" />
//           <path d="M0 26 H1000" />
//           <path d="M0 37 H1000" />
//           <path d="M0 48 H1000" />
//         </g>
//       </svg>
//     </div>
//   );
// }

// export default function Execute() {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const contentRef = useRef(null);
//   const isAnimating = useRef(false);
//   const mountedRef = useRef(false);

//   const activeDiscipline = disciplines[activeIndex];

//   useLayoutEffect(() => {
//     if (!mountedRef.current) {
//       mountedRef.current = true;
//       return;
//     }

//     gsap.fromTo(
//       contentRef.current,
//       { opacity: 0, y: 8 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.35,
//         ease: "power2.out",
//         onComplete: () => {
//           isAnimating.current = false;
//         },
//       }
//     );
//   }, [activeIndex]);

//   const changeTab = (index) => {
//     if (index === activeIndex || isAnimating.current) return;

//     isAnimating.current = true;

//     gsap.to(contentRef.current, {
//       opacity: 0,
//       y: -8,
//       duration: 0.2,
//       ease: "power2.in",
//       onComplete: () => {
//         setActiveIndex(index);
//       },
//     });
//   };

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       changeTab((activeIndex + 1) % disciplines.length);
//     }, 5000);

//     return () => clearTimeout(timer);
//   }, [activeIndex]);

//   return (
//     <section className="w-full bg-white text-black">
//       <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-10">
//         <div className="grid grid-cols-1 border-x border-[#eeeeee]">
//           {/* Heading Section */}
//           <div className="grid grid-cols-1 gap-5 border-b border-[#eeeeee] px-6 py-10 sm:px-8 sm:py-12 md:grid-cols-[1.2fr_0.8fr] md:items-end lg:px-7.5 lg:py-14">
//             <div>
//               <div className="mb-3 flex items-center gap-2">
//                 <span className="h-1 w-1 bg-[#2878F0]" />
//                 <span className="font-mono text-[10px] uppercase tracking-[0.5px] text-black">
//                   WHAT WE EXECUTE
//                 </span>
//               </div>

//               <h2 className="max-w-[650px] font-sans text-[34px] font-normal leading-[1.02] tracking-[-1.5px] sm:text-[42px] md:text-[46px] lg:text-[52px]">
//                 Six Disciplines. One
//                 <br className="hidden sm:block" />
//                 Engineering Standard.
//               </h2>
//             </div>

//             <p className="max-w-[370px] text-[11px] leading-[1.7] text-[#858585] sm:text-[12px] md:justify-self-end">
//               AI and ML, data, platform, cloud, open source, and systems
//               engineering. We bring the systems-level depth that
//               mission-critical software requires.
//             </p>
//           </div>

//           {/* Main Content */}
//           <div className="grid grid-cols-1 md:grid-cols-[310px_minmax(0,1fr)] lg:grid-cols-[350px_minmax(0,1fr)]">
//             {/* Left Side */}
//             <div className="border-b border-[#eeeeee] px-6 py-7 sm:px-8 md:border-b-0 md:border-r md:py-9 lg:px-7.5">
//               {disciplines.map((item, index) => {
//                 const isActive = activeIndex === index;

//                 return (
//                   <button
//                     key={item.title}
//                     type="button"
//                     onClick={() => changeTab(index)}
//                     className="group block w-full text-left"
//                   >
//                     <div className="flex items-center justify-between gap-2 py-2.5">
//                       <div className="flex min-w-0 items-center gap-2">
//                         <span
//                           className={`h-1 w-1 shrink-0 ${
//                             isActive ? "bg-[#2878F0]" : "bg-transparent"
//                           }`}
//                         />
//                         <span
//                           className={`text-[12px] transition-colors duration-300 sm:text-[13px] ${
//                             isActive
//                               ? "font-medium text-[#171717]"
//                               : "text-[#A7A7A7] group-hover:text-[#555]"
//                           }`}
//                         >
//                           {item.title}
//                         </span>
//                       </div>

//                       {isActive && (
//                         <ArrowUpRight
//                           size={13}
//                           strokeWidth={1.5}
//                           className="shrink-0 text-[#2878F0]"
//                         />
//                       )}
//                     </div>

//                     {isActive && (
//                       <div className="ml-3 pb-2">
//                         <p className="max-w-[240px] text-[11px] leading-[1.7] text-[#929292] sm:text-[12px]">
//                           {item.description}
//                         </p>

//                         <div className="relative mt-3 h-px w-full bg-[#EAEAEA]">
//                           <div className="absolute left-0 top-0 h-px w-[45%] bg-[#2878F0]" />
//                         </div>
//                       </div>
//                     )}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* Right Side */}
//             <div className="flex min-w-0 flex-col justify-center py-7 md:py-9 md:pl-5 md:pr-0">
//               <div ref={contentRef} className="w-full">
//                 <ArchitectureDiagram discipline={activeDiscipline} />
//               </div>

//               <DecorativeLines />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";

const disciplines = [
  {
    title: "AI & Machine Learning",
    description:
      "Production-grade ML pipelines, LLM integration, computer vision, and intelligent automation.",
    nodes: ["data.corpus", "data.corpus", "rag.pipeline", "train.loop", "evals.live", "agent.router", "registry", "guardrails"],
    activeNode: 2,
  },
  {
    title: "Edge & Embedded",
    description:
      "Reliable embedded systems, edge computing, real-time processing, and connected devices.",
    nodes: ["device.core", "edge.node", "edge.runtime", "sensor.loop", "device.sync", "system.router", "firmware", "telemetry"],
    activeNode: 1,
  },
  {
    title: "Cloud engineering",
    description:
      "Scalable cloud infrastructure, distributed systems, deployment pipelines, and platform engineering.",
    nodes: ["cloud.data", "cloud.store", "cloud.platform", "build.loop", "deploy.live", "service.mesh", "registry", "monitoring"],
    activeNode: 2,
  },
  {
    title: "Open source & devtools",
    description:
      "Developer-first tooling, open source ecosystems, automation, and engineering workflows.",
    nodes: ["source.code", "package.core", "dev.pipeline", "test.loop", "docs.live", "tool.router", "registry", "extensions"],
    activeNode: 2,
  },
  {
    title: "System & Embedded",
    description:
      "Systems-level engineering, hardware integration, performance optimization, and robust architecture.",
    nodes: ["system.core", "system.data", "runtime.engine", "process.loop", "metrics.live", "kernel.router", "registry", "controls"],
    activeNode: 2,
  },
  {
    title: "GIS & geospatial engineering",
    description:
      "Geospatial data platforms, mapping systems, spatial intelligence, and location-based applications.",
    nodes: ["geo.data", "map.store", "gis.pipeline", "spatial.loop", "tiles.live", "geo.router", "registry", "layers"],
    activeNode: 2,
  },
];

const positions = [
  { x: 22, y: 15 },
  { x: 78, y: 15 },
  { x: 50, y: 33 },
  { x: 22, y: 52 },
  { x: 78, y: 52 },
  { x: 50, y: 73 },
  { x: 22, y: 90 },
  { x: 78, y: 90 },
];

function ArchitectureDiagram({ discipline }) {
  const connections = [
    "M 22 15 H 39 Q 50 15 50 27",
    "M 78 15 H 61 Q 50 15 50 27",
    "M 22 52 H 39 Q 50 52 50 39",
    "M 78 52 H 61 Q 50 52 50 39",
    "M 50 39 V 67",
    "M 22 90 H 39 Q 50 90 50 79",
    "M 78 90 H 61 Q 50 90 50 79",
  ];

  return (
    <div className="relative aspect-[1.72/1] w-full overflow-hidden border border-[#24242D] bg-[#030405]">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {connections.map((path, index) => (
          <path
            key={index}
            d={path}
            fill="none"
            stroke="#343943"
            strokeWidth="0.18"
            strokeDasharray="0.2 0.4"
          />
        ))}

        <path
          d="M 22 15 H 50 V 33 M 22 52 H 50 V 33 M 50 33 V 73 H 22"
          fill="none"
          stroke="#2878F0"
          strokeWidth="0.2"
          opacity="0.55"
        />

        <path
          d="M 50 33 H 78 M 50 73 H 78"
          fill="none"
          stroke="#2878F0"
          strokeWidth="0.2"
          opacity="0.55"
        />
      </svg>

      {discipline.nodes.map((node, index) => {
        const position = positions[index];
        const isActive = index === discipline.activeNode;

        return (
          <div
            key={`${discipline.title}-${index}`}
            className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap border px-1.5 py-1 text-[7px] transition-all duration-500 min-[400px]:px-2 min-[400px]:text-[8px] sm:px-2.5 sm:py-1.5 sm:text-[9px] lg:px-3 lg:text-[10px] ${
              isActive
                ? "border-[#2878F0] bg-gradient-to-r from-[#2878F0] to-[#17115C] text-white"
                : "border-[#34343E] bg-[#08090D] text-[#E1E1E8]"
            }`}
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
            }}
          >
            {isActive && (
              <span className="mr-1 h-1 w-1 shrink-0 bg-white" />
            )}
            {node}
          </div>
        );
      })}
    </div>
  );
}

function DecorativeLines() {
  return (
    <div className="w-full  mt-4 lg-mt-4 py-4 sm:py-5 lg:py-6">
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        className="block h-16 w-full sm:h-20 lg:h-24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M0 1 H88 M88 1 H1000" stroke="#D5D8DF" strokeWidth="0.7" />
        <path d="M0 1 H88" stroke="#3166C1" strokeWidth="0.8" opacity="0.65" />

        <path
          d="M0 21 H195 M210 21 H300"
          stroke="#3166C1"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          opacity="0.75"
        />
        <path
          d="M315 21 H1000"
          stroke="#D5D8DF"
          strokeWidth="0.7"
          strokeDasharray="2 2"
        />

        <path d="M0 41 H880" stroke="#3166C1" strokeWidth="0.9" opacity="0.65" />
        <path d="M880 41 H1000" stroke="#D5D8DF" strokeWidth="0.7" />

        <path
          d="M0 61 H195"
          stroke="#3166C1"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          opacity="0.75"
        />
        <path
          d="M210 61 H900"
          stroke="#D5D8DF"
          strokeWidth="0.7"
          strokeDasharray="2 2"
        />
        <path
          d="M910 61 H1000"
          stroke="#0870E8"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          opacity="0.65"
        />

        <path d="M0 81 H250 M325 81 H1000" stroke="#3166C1" strokeWidth="0.9" opacity="0.7" />
      </svg>
    </div>
  );
}

export default function Execute() {
  const [activeIndex, setActiveIndex] = useState(0);

  const contentRef = useRef(null);
  const isAnimating = useRef(false);
  const mountedRef = useRef(false);

  const activeDiscipline = disciplines[activeIndex];

  useLayoutEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
        onComplete: () => {
          isAnimating.current = false;
        },
      }
    );
  }, [activeIndex]);

  const changeTab = (index) => {
    if (index === activeIndex || isAnimating.current) return;

    isAnimating.current = true;

    gsap.to(contentRef.current, {
      opacity: 0,
      y: -8,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        setActiveIndex(index);
      },
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      changeTab((activeIndex + 1) % disciplines.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  return (
    <section className="w-full bg-white font-sans text-black">
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 border-x border-[#eeeeee]">

          {/* Heading Section */}
          <div className="grid grid-cols-1 gap-5 border-b border-[#eeeeee] px-5 py-9 sm:px-8 sm:py-11 md:grid-cols-[1.2fr_0.8fr] md:items-end lg:px-7.5 lg:py-14">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="h-1 w-1 shrink-0 bg-[#2878F0]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.7px] text-black sm:text-[11px]">
                  WHAT WE EXECUTE
                </span>
              </div>

              <h2 className="max-w-[700px] text-[32px] font-normal leading-[1.08] tracking-[-1.2px] min-[480px]:text-[38px] sm:text-[42px] sm:tracking-[-1.5px] md:text-[46px] lg:text-[56px] lg:leading-[1.02]">
                Six Disciplines. One
                <br className="hidden sm:block" />
                Engineering Standard.
              </h2>
            </div>

            <p className="max-w-[390px] text-[12px] leading-[1.75] text-[#858585] sm:text-[13px] md:justify-self-end md:leading-[1.8]">
              AI and ML, data, platform, cloud, open source, and systems
              engineering. We bring the systems-level depth that
              mission-critical software requires.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid min-w-0 grid-cols-1 gap-y-4 md:grid-cols-[minmax(280px,407px)_minmax(0,1fr)] md:gap-y-0">

            {/* Left Side */}
            <div className="min-w-0 border-b border-[#eeeeee] px-5 py-6 sm:px-8 sm:py-8 md:border-b-0 md:border-r md:py-9 lg:px-7.5">
              {disciplines.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => changeTab(index)}
                    className="group block w-full text-left"
                  >
                    <div className="flex items-center justify-between gap-3 py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`h-1 w-1 shrink-0 ${
                            isActive ? "bg-[#2878F0]" : "bg-transparent"
                          }`}
                        />
                        <span
                          className={`text-[13px] leading-snug transition-colors duration-300 sm:text-[14px] ${
                            isActive
                              ? "font-medium text-[#171717]"
                              : "text-[#A7A7A7] group-hover:text-[#555]"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      {isActive && (
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.5}
                          className="shrink-0 text-[#2878F0]"
                        />
                      )}
                    </div>

                    {isActive && (
                      <div className="ml-3 pb-3">
                        <p className="max-w-[290px] text-[12px] leading-[1.75] text-[#929292] sm:text-[13px]">
                          {item.description}
                        </p>

                        <div className="relative mt-4 h-px w-full bg-[#EAEAEA]">
                          <div className="absolute left-0 top-0 h-px w-[45%] bg-[#2878F0]" />
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Side */}
            <div className="flex min-w-0 flex-col justify-center py-6 sm:py-8 md:py-9 md:pl-6 md:pr-0 lg:pl-[38px]">
              <div ref={contentRef} className="w-full">
                <ArchitectureDiagram discipline={activeDiscipline} />
              </div>

              {/* Lines full width, independent of diagram padding */}
              <div className="mt-4 w-full sm:mt-5 md:mt-0 md:-ml-6 md:w-[calc(100%+1.5rem)] lg:-ml-[38px] lg:w-[calc(100%+38px)]">
                <DecorativeLines />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
