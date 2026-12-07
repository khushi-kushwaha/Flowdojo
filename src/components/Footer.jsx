
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ---------------------------------- */
/* FOOTER LINKS                       */
/* ---------------------------------- */

const COLUMNS = [
  {
    title: "Expertise",
    links: [
      { label: "AI & Machine Learning", href: "#ai-ml" },
      { label: "Platform Engineering", href: "#platform-engineering" },
      { label: "Data & Analytics", href: "#data-analytics" },
      { label: "Edge & Embedded", href: "#edge-embedded" },
      { label: "Cloud Infrastructure", href: "#cloud-infrastructure" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Agentic AI Systems", href: "#agentic-ai" },
      { label: "Data foundation", href: "#data-foundation" },
      { label: "Legacy Modernization", href: "#legacy-modernization" },
      { label: "Cloud Optimization", href: "#cloud-optimization" },
      { label: "MedTech Platforms", href: "#medtech" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cookie Policy", href: "#cookies" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Team", href: "#team" },
      { label: "Values", href: "#values" },
      { label: "Career", href: "#careers" },
      { label: "Writing", href: "#writing" },
    ],
  },
];

/* ---------------------------------- */
/* SOCIAL LINKS                       */
/* ---------------------------------- */

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2 3.77-2 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z",
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    path: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  },
];

/* ---------------------------------- */
/* LGPSM LOGO                         */
/* ---------------------------------- */

const LOGO_W = 1340;
const LOGO_H = 297;

const LETTERS = [
  {
    id: "L",
    x: 0,
    d: ["M0 0H62V243H184V297H0Z"],
  },
  {
    id: "G",
    x: 206,
    d: [
      "M255 92A132.5 148.5 0 1 0 263 176V122H136V176H200A70.5 94.5 0 1 1 189 92Z",
    ],
  },
  {
    id: "P",
    x: 511,
    d: [
      "M0 0H126A95 95 0 0 1 126 190H62V297H0Z",
      "M62 52H128A43 43 0 0 1 128 138H62Z",
    ],
  },
  {
    id: "S",
    x: 768,
    d: [
      "M210 30 C190 10 155 0 112 0 C47 0 0 38 0 91 C0 143 38 168 105 180 L130 185 C160 191 170 201 170 217 C170 235 151 246 115 246 C77 246 43 232 18 207 L0 264 C31 288 72 297 116 297 C184 297 222 263 222 210 C222 161 190 134 126 122 L98 117 C67 111 53 102 53 86 C53 68 72 56 109 56 C143 56 172 66 195 85 Z",
    ],
  },
  {
    id: "M",
    x: 1029,
    d: [
      "M0 297V0H72L155.5 176L239 0H311V297H247V59L155.5 252L64 59V297Z",
    ],
  },
];

/* ---------------------------------- */
/* HELPERS                            */
/* ---------------------------------- */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function SocialIcon({ path }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

/* ---------------------------------- */
/* FOOTER COMPONENT                   */
/* ---------------------------------- */

export default function Footer() {
  const footerRef = useRef(null);
  const logoWrapRef = useRef(null);
  const [strokeWidth, setStrokeWidth] = useState(1.6);

  /* RESPONSIVE LOGO STROKE */
  useEffect(() => {
    const element = logoWrapRef.current;
    if (!element) return;

    const updateStroke = () => {
      const width = element.clientWidth || LOGO_W;

      setStrokeWidth(
        Math.min(Math.max((1.6 * LOGO_W) / width, 1.4), 5.5)
      );
    };

    updateStroke();

    const observer = new ResizeObserver(updateStroke);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  /* GSAP ANIMATIONS */
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      /* Footer content reveal */
      gsap.from(".footer-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: {
          trigger: footer,
          start: "top 80%",
          once: true,
        },
      });

      /* Logo drawing animation */
      const letters = gsap.utils.toArray(".logo-letter");
      const paths = footer.querySelectorAll(".logo-stroke");

      paths.forEach((path) => {
        const length = path.getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const timeline = gsap.timeline({ paused: true });

      letters.forEach((letter, index) => {
        timeline.to(
          letter.querySelectorAll(".logo-stroke"),
          {
            strokeDashoffset: 0,
            duration: 1.8,
            ease: "power2.inOut",
          },
          index * 0.3
        );
      });

      ScrollTrigger.create({
        trigger: logoWrapRef.current,
        start: "top 88%",
        onEnter: () => timeline.play(),
        onEnterBack: () => timeline.play(),
        onLeaveBack: () => timeline.pause(0),
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative isolate w-full overflow-hidden text-white"
      style={{
        backgroundColor: "#03021F",
        backgroundImage: `
          radial-gradient(
            ellipse 48% 65% at 100% 100%,
            rgba(235,231,184,0.95) 0%,
            rgba(132,190,195,0.78) 15%,
            rgba(58,112,164,0.58) 32%,
            rgba(24,48,127,0.45) 52%,
            transparent 78%
          ),
          radial-gradient(
            ellipse 42% 42% at 78% 100%,
            rgba(28,56,145,0.42) 0%,
            transparent 75%
          ),
          radial-gradient(
            ellipse 38% 30% at 50% 100%,
            rgba(17,35,104,0.3) 0%,
            transparent 80%
          )
        `,
      }}
    >
      {/* TOP CONTENT */}
      <div className="mx-auto max-w-360 px-5 pt-14 sm:px-8 lg:px-[5.5%] lg:pt-20">
        <div className="lg:grid lg:min-h-101.75 lg:grid-cols-[338px_1fr]">

          {/* LEFT SECTION */}
          <div className="flex flex-col justify-between gap-12 lg:border-r lg:border-white/15 lg:pr-8">
            <h2 className="footer-reveal max-w-62.5 font-['Sora'] text-[22px] font-normal leading-8 text-white sm:text-[24px]">
              Engineering And AI
              <br />
              Consultancy For
              <br />
              Teams That Ship.
            </h2>

            <div className="footer-reveal">
              <p className="font-['Sora'] text-[15px] font-medium leading-5">
                Contact
              </p>

              <a
                href="mailto:work@loremipsum.com"
                className="mt-3 block font-['Switzer'] text-[14px] leading-5 text-white/50 transition-colors hover:text-white"
              >
                Work@Loremipsum.Com
              </a>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="mt-12 flex flex-col justify-between gap-12 lg:mt-0 lg:pl-20">

            {/* NAVIGATION COLUMNS */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-[261fr_261fr_201fr_141fr] lg:gap-x-0">
              {COLUMNS.map((col) => (
                <nav
                  key={col.title}
                  aria-label={col.title}
                  className="footer-reveal"
                >
                  <h3 className="mb-2 font-['Sora'] text-[13px] font-medium leading-5 text-white sm:text-[14px]">
                    {col.title}
                  </h3>

                  <ul>
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="block font-['Switzer'] text-[12px] leading-5.5 text-white/60 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            {/* SOCIAL LINKS AND COPYRIGHT */}
            <div className="footer-reveal flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/60 transition-all duration-300 hover:border-white hover:text-white"
                  >
                    <SocialIcon path={social.path} />
                  </a>
                ))}
              </div>

              <p className="font-['Switzer'] text-[11px] leading-5 text-white/45">
                &copy; 2026 Inc. All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* LARGE LGPSM LOGO */}
      <div
        ref={logoWrapRef}
        className="relative mt-16 px-[3.5%] pb-3 sm:mt-20 lg:mt-27.75"
      >
        <svg
          role="img"
          aria-label="LGPSM"
          viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
          className="block h-auto w-full drop-shadow-[0_0_12px_rgba(180,205,255,0.12)]"
          fill="none"
        >
          <g
            stroke="rgba(225,232,255,0.82)"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {LETTERS.map((letter) => (
              <g
                key={letter.id}
                className="logo-letter"
                transform={`translate(${letter.x} 0)`}
              >
                {letter.d.map((path, index) => (
                  <path
                    key={index}
                    className="logo-stroke"
                    d={path}
                  />
                ))}
              </g>
            ))}
          </g>
        </svg>
      </div>
    </footer>
  );
}
