import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const services = [
  "AI innovation services",
  "Legacy modernization",
  "Data & AI platforms",
  "AI workshops & advisory",
  "Workflow automation",
  "Mission-critical engineering",
];

const description =
  "Enterprise-grade AI systems, automation and platform engineering built for operationally complex environments.";

export default function Services() {
  const [activeService, setActiveService] = useState(1);

  return (
    <section className="w-full bg-white font-sans text-[#050505]">
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-10">
        <div className="grid h-auto w-full grid-cols-1 gap-y-4 border border-[#eeeeee] md:min-h-[430px] md:grid-cols-[0.72fr_1fr] md:gap-y-0 lg:min-h-183.25 lg:grid-cols-[0.5fr_1fr]">

          {/* LEFT IMAGE COLUMN */}
          <div className="flex h-[320px] min-w-0 items-center justify-center overflow-hidden sm:h-[370px] md:h-full lg:h-full lg:border-r lg:border-[#eeeeee]">
            <img
              src="/service.jpg"
              alt="Services"
              className="mt-5 h-64 w-full object-cover object-center sm:h-80 md:h-[340px] lg:h-90"
              loading="lazy"
              draggable="false"
            />
          </div>

          {/* RIGHT CONTENT COLUMN */}
          <div className="min-w-0 px-6 py-9 sm:px-9 sm:py-10 md:px-7 md:py-8 lg:px-7.5 lg:py-22">

            {/* HEADING */}
            <div className="mb-10 sm:mb-12 md:mb-10 lg:mb-19.5">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-1.25 w-1.25 shrink-0 bg-[#0870E8]" />

                <span className="font-switzer text-[9px] font-medium tracking-[0.5px] text-black">
                  SERVICES
                </span>
              </div>

              <h2 className="max-w-180 text-[34px] font-normal leading-[1.08] tracking-[-1.5px] text-black sm:text-[42px] sm:tracking-[-1.7px] md:text-[38px] md:leading-[1.12] md:tracking-[-1.5px] lg:text-[54px] lg:tracking-[-1.8px]">
                From Pilot To Production.
              </h2>

              <p className="mt-4 max-w-180 font-switzer text-[13px] leading-[1.65] text-[#888888] sm:mt-5 sm:text-[14px] md:text-[13px] lg:text-[13px]">
                AI and ML, data, platform, cloud, open source, and systems
                engineering. We bring the systems-level depth that
                mission-critical software requires.
              </p>
            </div>

            {/* SERVICES ACCORDION */}
            <div className="w-full border-t border-[#eeeeee]">
              {services.map((service, index) => {
                const isActive = activeService === index;

                return (
                  <div
                    key={service}
                    className="border-b border-[#eeeeee]"
                  >
                    {/* TITLE + READ MORE */}
                    <div
                      className={`flex min-h-14.75 items-center justify-between gap-2 px-3 transition-colors duration-300 sm:px-5 md:px-4 lg:px-6 ${
                        isActive
                          ? "bg-linear-to-r from-[#356acb] to-[#17105b] text-white"
                          : "bg-white text-black"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveService(isActive ? null : index)
                        }
                        aria-expanded={isActive}
                        className="min-w-0 flex-1 py-3 text-left text-[17px] font-normal leading-snug sm:text-[21px] md:text-[19px] lg:text-[24px]"
                      >
                        {service}
                      </button>

                      {isActive && (
                        <a
                          href="#"
                          onClick={(event) => event.stopPropagation()}
                          className="inline-flex shrink-0 items-center gap-1.5 font-switzer text-[10px] text-white transition-opacity hover:opacity-70 sm:gap-2 sm:text-[12px] md:text-[11px] lg:text-[13px]"
                        >
                          Read More
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>

                    {/* DESCRIPTION */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="bg-linear-to-r from-[#356acb] to-[#17105b] px-3 pb-5 sm:px-5 sm:pb-6 md:px-4 lg:px-6">
                          <p className="max-w-150 font-switzer text-[12px] leading-[1.65] text-white/80 sm:text-[14px] md:text-[13px] lg:text-[15px]">
                            {description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* VIEW ALL SERVICES */}
            <a
              href="#"
              className="group mt-7 inline-flex w-fit items-center gap-3 bg-[#17469B] py-1.75 pl-3 pr-1 font-switzer text-[11px] text-white transition-colors duration-300 hover:bg-[#0066E8] sm:mt-8 md:mt-7 lg:mt-10"
            >
              View All Services

              <span className="flex h-6 w-6 items-center justify-center bg-white text-black">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
