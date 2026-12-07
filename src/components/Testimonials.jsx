import { useState, useRef, useLayoutEffect } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import gsap from "gsap";

const testimonials = [
  { name: "John Doe", role: "VD Platform · Finance Capital" },
  { name: "Alex Morgan", role: "VD Platform · Finance Capital" },
  { name: "Michael Smith", role: "VD Platform · Finance Capital" },
  { name: "David Wilson", role: "VD Platform · Finance Capital" },
];

const testimonialText =
  "They didn't hand us a deck, they handed us a working service with tests, dashboards, and a runbook. That's what partner-grade means.";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const cardRef = useRef(null);
  const isAnimating = useRef(false);
  const directionRef = useRef(1);
  const mountedRef = useRef(false);

  const activeTestimonial = testimonials[activeIndex];

  useLayoutEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }

    gsap.fromTo(
      cardRef.current,
      {
        x: directionRef.current > 0 ? 55 : -55,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.4,
        ease: "power3.out",
        onComplete: () => {
          isAnimating.current = false;
        },
      }
    );
  }, [activeIndex]);

  const changeSlide = (direction) => {
    if (isAnimating.current) return;

    isAnimating.current = true;
    directionRef.current = direction;

    const nextIndex =
      (activeIndex + direction + testimonials.length) %
      testimonials.length;

    gsap.to(cardRef.current, {
      x: direction > 0 ? -55 : 55,
      opacity: 0,
      duration: 0.28,
      ease: "power2.in",
      onComplete: () => {
        setActiveIndex(nextIndex);
      },
    });
  };

  const goToSlide = (index) => {
    if (isAnimating.current || index === activeIndex) return;
    changeSlide(index > activeIndex ? 1 : -1);
  };

  return (
    <section className="relative isolate w-full overflow-hidden bg-white py-12 sm:py-16 md:py-20">

      {/* Dots Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage: "url('/dots.jpg')",
          backgroundRepeat: "repeat",
          backgroundPosition: "top left",
          backgroundSize: "12px 12px",
          filter: "invert(1)",
        }}
      />

      {/* Section Borders */}
      <div className="pointer-events-none absolute inset-y-0 left-5 right-5 mx-auto max-w-360 sm:left-8 sm:right-8 lg:left-10 lg:right-10">
        <div className="absolute inset-y-0 left-0 w-px bg-[#E5E5E5]" />
        <div className="absolute inset-y-0 right-0 w-px bg-[#E5E5E5]" />
        <div className="absolute left-0 right-0 top-0 h-px bg-[#E5E5E5]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-[#E5E5E5]" />
      </div>

      {/* Content Container */}
      <div className="relative mx-auto flex w-full max-w-360 flex-col items-center px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10 md:mb-14">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-1 w-1 bg-[#2878F0]" />
            <span className="text-[9px] font-medium uppercase tracking-[0.08em] text-[#171717]">
              Testimonials
            </span>
          </div>

          <h2 className="font-sans text-[28px] font-medium leading-[1.08] tracking-[-1.3px] text-black sm:text-[36px] md:text-[44px]">
            What Our Partners Say
            <br />
            About Working With Us.
          </h2>
        </div>

        {/* Slider */}
        <div className="relative flex w-full max-w-212.5 items-center justify-center px-8 sm:px-10 md:px-14">

          {/* Previous Button */}
          <button
            type="button"
            onClick={() => changeSlide(-1)}
            aria-label="Previous testimonial"
            className="absolute left-0 z-30 flex h-7 w-7 items-center justify-center border border-black bg-black text-white transition-colors duration-300 hover:bg-white hover:text-black sm:h-8 sm:w-8 md:h-9 md:w-9"
          >
            <ArrowLeft size={14} strokeWidth={2} />
          </button>

          {/* Card Wrapper */}
          <div className="relative w-full max-w-155">

            {/* Back Black Card */}
            <div className="pointer-events-none absolute inset-0 translate-x-2 translate-y-1.5 border border-[#03030D] bg-[#03030D] sm:translate-x-3" />

            {/* Main Card */}
            <div
              ref={cardRef}
              className="relative z-10 flex min-h-[260px] flex-col justify-between border border-[#292935] bg-[#03030D] px-5 py-6 text-white sm:min-h-57.5 sm:px-8 sm:py-8 md:min-h-62.5 md:px-12 md:py-9"
            >
              <div>
                <Quote
                  size={20}
                  fill="#2878F0"
                  stroke="#2878F0"
                  className="mb-4 rotate-180"
                />

                <p className="max-w-127.5 text-[13px] font-normal leading-[1.5] tracking-[0.005em] text-[#E5E7EB] sm:text-[16px] sm:leading-[1.4] md:text-[18px]">
                  {testimonialText}
                </p>
              </div>

              {/* Profile */}
              <div className="mt-7 flex items-center gap-3">
                <img
                  src="/person.png"
                  alt={activeTestimonial.name}
                  className="h-10 w-10 shrink-0 border border-[#104eaa] object-cover"
                />

                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[13px] font-medium leading-5 text-white sm:text-[14px]">
                    {activeTestimonial.name}
                  </span>

                  <span className="text-[10px] font-normal leading-4 text-[#858591] sm:text-[11px]">
                    {activeTestimonial.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={() => changeSlide(1)}
            aria-label="Next testimonial"
            className="absolute right-0 z-30 flex h-7 w-7 items-center justify-center border border-black bg-black text-white transition-colors duration-300 hover:bg-white hover:text-black sm:h-8 sm:w-8 md:h-9 md:w-9"
          >
            <ArrowRight size={14} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
