
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";

/* ---------- CIRCUIT BACKGROUND DATA ---------- */
const LINE_COLOR = "#F1F1F1";
const BLUE = "#0875E8";

const CIRCUIT_OFFSET_X = 0;
const CIRCUIT_OFFSET_Y = 0;

// [name, left, top, width, height, radius]
const CIRCUIT_VECTORS = [
  ["v501737", -7, -86.5, 1263, 321, 10],
  ["v501739", 250, -194.5, 1332, 1013, 10],
  ["v501740", 10.5, 438, 1105, 479, 40],
  ["v501743", -180, 327.5, 876, 588, 20],
  ["v501744", -184, -228, 599.5, 267.5, 10],
  ["v501745", 45, -64, 1064, 234, 10],
  ["v501746", 706, 83.5, 419, 85.5, 10],
  ["v501747", 556, -70, 600, 507.5, 40],
];

export default function Hero() {
  const marqueeRef = useRef(null);
  const marqueeTween = useRef(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    marqueeTween.current = gsap.to(marquee, {
      xPercent: -50,
      duration: 26,
      ease: "none",
      repeat: -1,
    });

    return () => marqueeTween.current?.kill();
  }, []);

  const pauseMarquee = () => marqueeTween.current?.pause();
  const playMarquee = () => marqueeTween.current?.play();

  const stats = [
    {
      number: "50,000",
      description: "AI agent interactions per day",
      position: "right-[5%] top-[8%]",
    },
    {
      number: "6B+",
      description: "tokens processed in production",
      position: "left-[3%] top-[38%]",
    },
    {
      number: "300",
      description: "million requests served a day",
      position: "right-[7%] bottom-[4%]",
    },
  ];

  return (
    <section className="relative isolate w-full overflow-hidden bg-white text-[#050505]">

      {/* CIRCUIT BACKGROUND - RIGHT HALF */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full overflow-hidden opacity-80 lg:left-1/2 lg:w-1/2 lg:opacity-100"
        aria-hidden="true"
      >
        <div
          className="absolute"
          style={{
            left: CIRCUIT_OFFSET_X,
            top: CIRCUIT_OFFSET_Y,
            width: 0,
            height: 0,
          }}
        >
          {/* FIGMA RECTANGULAR VECTORS */}
          {CIRCUIT_VECTORS.map(
            ([name, left, top, width, height, radius]) => (
              <div
                key={name}
                className="absolute"
                style={{
                  left,
                  top,
                  width,
                  height,
                  borderRadius: radius,
                  border: `3px solid ${LINE_COLOR}`,
                  boxSizing: "border-box",
                }}
              />
            )
          )}

          {/* VERTICAL BLUE ACCENT */}
          <div
            className="absolute"
            style={{
              left: 251,
              top: 99,
              width: 3,
              height: 84,
              borderRadius: 1200,
              background: `linear-gradient(to bottom, transparent, ${BLUE})`,
            }}
          />

          {/* HORIZONTAL BLUE ACCENT */}
          <div
            className="absolute"
            style={{
              left: 416,
              top: 437,
              width: 188,
              height: 2,
              borderRadius: 1200,
              background: `linear-gradient(to right, transparent, ${BLUE})`,
            }}
          />

          {/* SMALL BLUE SQUARE BOXES */}
          {[
            [320, 176],
            [580, 176],
            [450, 400],
            [320, 460],
          ].map(([left, top], index) => (
            <div
              key={`blue-node-${index}`}
              className="absolute h-[10px] w-[10px] rounded-[1px] bg-[#0875E8]"
              style={{
                left,
                top,
              }}
            />
          ))}
        </div>
      </div>

      {/* HERO CONTENT */}
      <div className="relative mx-auto grid min-h-[550px] w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 md:px-12 lg:min-h-[550px] lg:grid-cols-[1fr_1fr] lg:gap-5 lg:px-[6.8%] lg:py-8">

        {/* LEFT SIDE */}
        <div className="relative z-10 flex min-w-0 flex-col justify-center">

          {/* EYEBROW */}
          <div className="mb-5 flex items-center gap-[10px] text-[10px] font-normal tracking-[0.2px] text-[#171717] sm:text-[11px]">
            <span className="h-[6px] w-[6px] shrink-0 bg-[#0875ff]" />
            AI &amp; SOFTWARE ENGINEERING CONSULTANCY
          </div>

          {/* HEADING */}
          <h1 className="max-w-[610px] text-[36px] font-normal leading-[1.16] tracking-[-1.5px] text-black sm:text-[44px] md:text-[48px] lg:text-[clamp(44px,4vw,52px)] lg:leading-[1.17] lg:tracking-[-1.8px]">
            Building AI &amp; Software
            <br className="hidden lg:block" />
            {" "}Systems That Power
            <br className="hidden lg:block" />
            {" "}Your Next Decade.
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-6 max-w-[490px] text-[14px] leading-[1.55] text-[#333333] sm:text-[15px]">
            An AI-native software engineering consultancy for production AI,
            mission-critical platforms, and the systems your business depends on.
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap items-center gap-7">

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-black py-[5px] pl-[10px] pr-[5px] text-[13px] text-white transition-colors duration-300 hover:bg-[#222222]"
            >
              Talk to Expert

              <span className="grid h-[27px] w-[27px] place-items-center bg-white text-black transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowUpRight size={19} strokeWidth={1.7} />
              </span>
            </a>

            <a
              href="#success-stories"
              className="group inline-flex items-center border-b border-[#bdbdbd] pb-[8px] text-[13px] text-black transition-colors duration-300 hover:border-[#0875ff] hover:text-[#0875ff]"
            >
              See Success Stories
            </a>
          </div>

          {/* CLIENT LOGO MARQUEE */}
          <div className="mt-16 w-full max-w-[560px] lg:mt-auto lg:pt-[105px]">

            <p className="mb-5 text-[12px] text-[#333333]">
              Trusted by clients around the world
            </p>

            <div
              className="w-full overflow-hidden"
              onMouseEnter={pauseMarquee}
              onMouseLeave={playMarquee}
            >
              <div
                ref={marqueeRef}
                className="flex w-max items-center will-change-transform"
              >
                {[0, 1].map((group) => (
                  <div
                    key={group}
                    className="flex shrink-0 items-center gap-12 pr-12 sm:gap-14 sm:pr-14"
                  >
                    {Array.from({ length: 9 }, (_, index) => (
                      <img
                        key={`${group}-${index}`}
                        src={`/images/logo${index + 1}.png`}
                        alt={`Client logo ${index + 1}`}
                        className="h-8 w-auto max-w-[115px] object-contain sm:h-10"
                        draggable="false"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE VISUAL */}
        <div className="relative z-10 mx-auto h-[390px] w-full max-w-[560px] sm:h-[460px] lg:h-[480px] lg:max-w-none">

          {/* STAT CARDS */}
          {stats.map((item) => (
            <div
              key={item.number}
              className={`absolute ${item.position} z-10 flex h-[96px] w-[min(188px,48%)] flex-col justify-center rounded-lg bg-[#0875e8] px-[14px] py-3 text-white shadow-[-5px_5px_0px_#050505] sm:h-[96px] sm:w-[188px]`}
            >

              {/* CARD CORNER DETAIL */}
              <svg
                className="absolute right-[5px] top-[5px] h-[15px] w-[24px]"
                viewBox="0 0 24 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1 1H8V8H1V1ZM16 1H23V8H16V1ZM16 8H23V14H16V8Z"
                  fill="white"
                />
              </svg>

              <p className="text-[20px] font-medium leading-none tracking-[-0.5px] sm:text-[21px]">
                {item.number}
              </p>

              <p className="mt-[10px] max-w-[155px] text-[13px] leading-[1.3] text-white/80">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
