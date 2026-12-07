
import { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  "How Does We Fit With Our Engineering Team?",
  "Do You Work Fixed-Price Or T&M",
  "Who Owns The IP And The Code?",
  "What Industries Do You Specialize In?",
  "Can You Integrate Our Existing Team?",
];

const description =
  "Both, but we push toward milestone-based pricing when the problem is scoped and time-and-materials when it's exploratory. We'll tell you which fits.";

export default function FAQ() {
  const [activeFAQ, setActiveFAQ] = useState(1);

  return (
    <section id="faqs" className="w-full bg-white">
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-10">
        {/* Main frame */}
        <div className="grid grid-cols-1 border-x border-[#eeeeee] py-16 lg:grid-cols-[0.5fr_1fr] lg:gap-0 lg:py-25">

          {/* Left content */}
          <div className="px-6 pb-10 lg:px-7.5 lg:pb-0">
            <div className="flex items-center gap-2">
              <span className="h-1.25 w-1.25 bg-[#0870E8]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.5px] text-black">
                FAQs
              </span>
            </div>

            <h2 className="mt-3 max-w-70 font-sans text-[38px] font-normal leading-[0.98] tracking-[-1.5px] text-black sm:text-[46px] lg:text-[54px]">
              Direct
              <br />
              Answers.
            </h2>

            <p className="mt-5 max-w-65 text-[12px] leading-[1.6] text-[#888888]">
              No fluff. What we do, how we work, how engagements run.
            </p>
          </div>

          {/* Right accordion */}
          <div className="min-w-0 px-3 sm:px-6 lg:pl-6 lg:pr-0">
            <div className="flex flex-col gap-3">
              {faqs.map((question, index) => {
                const isActive = activeFAQ === index;

                return (
                  <article
                    key={question}
                    className={`overflow-hidden transition-all duration-500 ${
                      isActive
                        ? "bg-linear-to-r from-[#071B55] to-[#0870E8]"
                        : "bg-[#F4F4F4]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFAQ(isActive ? -1 : index)
                      }
                      aria-expanded={isActive}
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span
                        className={`text-[13px] font-normal leading-5 transition-colors duration-300 sm:text-[14px] ${
                          isActive ? "text-white" : "text-black"
                        }`}
                      >
                        {question}
                      </span>

                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? "bg-white text-[#071B55]"
                            : "bg-black text-white"
                        }`}
                      >
                        {isActive ? (
                          <X size={12} strokeWidth={2} />
                        ) : (
                          <Plus size={12} strokeWidth={2} />
                        )}
                      </span>
                    </button>

                    {/* Description */}
                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-155 px-5 pb-6 text-[11px] leading-[1.65] text-white/75 sm:px-6 sm:text-[12px]">
                          {description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom decorative lines */}
        
{/* Figma-style technical decorative lines */}
<div className="border-x border-[#eeeeee] px-0 py-5 sm:py-6">
  <svg
    viewBox="0 0 1000 100"
    preserveAspectRatio="none"
    className="block h-20 w-full sm:h-22 lg:h-24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Line 1 */}
    <path
      d="M0 1 H88 M88 1 H1000"
      stroke="#D5D8DF"
      strokeWidth="0.7"
    />
    <path
      d="M0 1 H88"
      stroke="#3166C1"
      strokeWidth="0.8"
      opacity="0.65"
    />

    {/* Line 2 - broken dashed segments */}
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

    {/* Line 3 - long solid line */}
    <path
      d="M0 41 H880"
      stroke="#3166C1"
      strokeWidth="0.9"
      opacity="0.65"
    />
    <path
      d="M880 41 H1000"
      stroke="#D5D8DF"
      strokeWidth="0.7"
    />

    {/* Line 4 - separated dashed segments */}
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

    {/* Line 5 - two solid blue segments */}
    <path
      d="M0 81 H250 M325 81 H1000"
      stroke="#3166C1"
      strokeWidth="0.9"
      opacity="0.7"
    />
  </svg>
</div>

      </div>
    </section>
  );
}
