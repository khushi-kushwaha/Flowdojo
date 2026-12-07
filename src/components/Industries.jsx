
import React from "react";
import {
  HeartPulse,
  Smartphone,
  Dumbbell,
  Server,
  Pill,
  Landmark,
  Banknote,
  ArrowUpRight,
} from "lucide-react";

const industries = [
  { title: "Healthcare &\nLife Sciences", icon: HeartPulse, pattern: "health" },
  { title: "Financial Services\n& Fintech", icon: Smartphone, pattern: "finance" },
  { title: "Sports &\nEntertainment", icon: Dumbbell, pattern: "sports" },
  { title: "Enterprise\nSoftware & ISVs", icon: Server, pattern: "enterprise" },
  { title: "Pharmaceutical\n& Biotech", icon: Pill, pattern: "pharma" },
  { title: "Banking &\nFinancial Services", icon: Landmark, pattern: "banking" },
  { title: "Credit Unions\n& Insurance", icon: Banknote, pattern: "credit" },
];

function Pattern({ type }) {
  const patterns = {
    health: {
      count: 15,
      wrapper: "absolute -right-2 -top-6 grid w-[220px] grid-cols-4 rotate-45",
      item: "m-[2px] h-[58px] w-[58px] bg-[#292832] [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%,50%_30%,70%_50%,50%_70%,30%_50%)]",
    },
    finance: {
      count: 15,
      wrapper: "absolute -right-2.5 -top-4 flex [transform:perspective(180px)_rotateY(-20deg)]",
      item: "mr-[7px] h-[180px] w-[17px] bg-[#292832] [&:nth-child(3n)]:h-[125px]",
    },
    sports: {
      count: 15,
      wrapper: "absolute -right-2.5 -top-2.5 grid grid-cols-5 gap-[7px]",
      item: "h-[100px] w-2 bg-[#292832] [&:nth-child(3n)]:h-[145px] [&:nth-child(2n)]:h-[65px]",
    },
    enterprise: {
      count: 12,
      wrapper: "absolute right-0 -top-1 grid grid-cols-4 gap-[5px]",
      item: "h-[55px] w-[54px] bg-[#292832] [clip-path:polygon(0_0,100%_0,100%_75%,75%_100%,25%_100%,0_75%)]",
    },
    pharma: {
      count: 12,
      wrapper: "absolute right-0 top-0 grid grid-cols-4",
      item: "h-[55px] w-[55px] bg-[#292832] [clip-path:polygon(0_0,100%_100%,0_100%)] [&:nth-child(2n)]:rotate-180",
    },
    banking: {
      count: 12,
      wrapper: "absolute -right-1 -top-5 grid grid-cols-4 gap-1",
      item: "h-[65px] w-[65px] rounded-full bg-[#292832]",
    },
    credit: {
      count: 6,
      wrapper: "absolute right-0 top-0 grid grid-cols-3 gap-2",
      item: "h-[65px] w-[65px] bg-[#292832] [&:nth-child(2n)]:translate-y-[30px]",
    },
  };

  const current = patterns[type];

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={current.wrapper}>
        {Array.from({ length: current.count }).map((_, i) => (
          <span key={i} className={current.item} />
        ))}
      </div>
    </div>
  );
}

function IndustryCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="group min-w-0 overflow-hidden border border-[#bdbdbd] bg-white transition-colors duration-300 hover:border-[#0875ff]">
      <div className="relative h-[190px] overflow-hidden border-b border-[#bdbdbd] bg-[#03020a]">
        <Icon
          className="absolute left-[22px] top-6 z-10 h-[27px] w-[27px] text-[#087aff]"
          strokeWidth={1.5}
        />
        <Pattern type={item.pattern} />
      </div>

      <div className="flex min-h-[98px] items-start justify-between gap-2 px-[22px] py-[21px]">
        <h3 className="whitespace-pre-line text-[22px] font-normal leading-[1.23] tracking-[-0.8px] text-black">
          {item.title}
        </h3>

        <ArrowUpRight
          className="h-[19px] w-[19px] shrink-0 text-black"
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
}

export default function Industries() {
  return (
    <section className="w-full bg-white font-sans text-[#050505]">

      {/* Outer Container - Same frame as SuccessStories */}
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-10">
        <div className="w-full border-x border-[#eeeeee]">

          {/* Inner Content */}
          <div className="box-border w-full px-[38px] pt-20 max-[900px]:px-6 max-[900px]:pt-[65px] max-[600px]:px-5 max-[600px]:pt-12">

            {/* Header */}
            <div className="mb-14.5 flex items-center justify-between gap-[30px] max-[600px]:mb-[35px] max-[600px]:flex-col max-[600px]:items-start">
              <div>
                <div className="mb-[17px] flex items-center gap-[10px] text-[11px] font-normal tracking-[0.2px]">
                  <span className="h-[6px] w-[6px] bg-[#0875ff]" />
                  INDUSTRIES
                </div>

                <h2 className="text-[clamp(36px,4vw,52px)] font-normal leading-[1.12] tracking-[-2.1px] max-[900px]:text-[40px] max-[600px]:text-[34px] max-[600px]:tracking-[-1.4px]">
                  Industries Where Engineering
                  <br className="max-[600px]:hidden" />
                  {" "}Depth Decides The Outcome.
                </h2>

                <p className="mt-[19px] text-[15px] leading-[1.5] text-[#555] max-[600px]:text-[14px]">
                  Every claim backed by systems running in production today.
                </p>
              </div>

              <a
                href="#"
                className="inline-flex shrink-0 items-center gap-3 bg-[#17469c] py-[5px] pl-[11px] pr-[6px] text-[14px] text-white transition-colors hover:bg-[#0875ff]"
              >
                View All Industries
                <span className="grid h-[27px] w-[27px] place-items-center bg-white text-black">
                  <ArrowUpRight size={19} />
                </span>
              </a>
            </div>

            {/* Industry Cards */}
            <div className="grid grid-cols-4 gap-x-3 gap-y-[38px] max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-y-[22px]">
              {industries.map((item) => (
                <IndustryCard key={item.pattern} item={item} />
              ))}

              {/* CTA Card */}
              <div className="flex min-h-[288px] flex-col justify-between bg-gradient-to-br from-[#07133f] to-[#326dca] p-6 text-white max-[600px]:min-h-[250px]">
                <h3 className="text-[22px] font-normal leading-[1.22] tracking-[-0.6px]">
                  Looking For
                  <br />
                  Something Else? Talk
                  <br />
                  To Our Expert
                </h3>

                <a
                  href="#"
                  className="inline-flex w-fit items-center gap-3 bg-white py-[5px] pl-[10px] pr-[6px] text-[14px] text-black"
                >
                  Book A Free Call
                  <span className="grid h-[27px] w-[27px] place-items-center bg-[#0875ff] text-white">
                    <ArrowUpRight size={19} />
                  </span>
                </a>
              </div>
            </div>

            {/* Five Decorative Lines */}
            <div className="mt-15 px-0 sm:pt-6">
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

                {/* Line 2 */}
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

                {/* Line 3 */}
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

                {/* Line 4 */}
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

                {/* Line 5 */}
                <path
                  d="M0 81 H250 M325 81 H1000"
                  stroke="#3166C1"
                  strokeWidth="0.9"
                  opacity="0.7"
                />
              </svg>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
