
const BACKGROUND =
  "radial-gradient(ellipse 200% 110% at 50% -10%, #000000 0%, #000000 48%, #010108 55%, #03031A 60%, #08082F 64%, #11114D 68%, #242477 72%, #4545A0 76%, #7777C2 80%, #A8A8DF 84%, #D0D0F0 89%, #EBEBFA 94%, #FFFFFF 100%)";

const LINE_STYLE = {
  background:
    "linear-gradient(to bottom,rgba(255,255,255,0.85) 0%,rgba(255,255,255,0.7) 50%,#eeeeee 100%)",
};

function LinkedInIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const Message = () => {
  return (
    <section
      aria-labelledby="ceo-message-heading"
      className="relative w-full overflow-hidden text-white"
      style={{ background: BACKGROUND }}
    >
      <div className="relative mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-10">

        {/* Outer vertical lines */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-5 w-px sm:left-8 lg:left-10"
          style={LINE_STYLE}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-5 w-px sm:right-8 lg:right-10"
          style={LINE_STYLE}
        />

        {/* Same column ratio as Success Stories */}
        <div className="grid lg:min-h-[min(60.3vw,900px)] lg:grid-cols-[0.5fr_1fr]">

          {/* Left column */}
          <div className="relative px-6 pb-10 pt-14 lg:px-0 lg:pb-0 lg:pt-[5.5vw]">

            {/* Middle divider */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-px lg:block"
              style={LINE_STYLE}
            />

            {/* CEO image */}
            <div className="aspect-280/290 w-55 overflow-hidden lg:ml-[19.2%] lg:w-[61.8%]">
              <img
                src="/ceo.png"
                alt="John Doe, CEO"
                className="h-full w-full object-cover"
                loading="lazy"
                draggable="false"
              />
            </div>

            {/* Name and role */}
            <div className="mt-8 lg:ml-[17.7%] lg:mt-8.25">
              <p className="font-sans text-[22px] font-normal leading-7 tracking-[0.02em] text-white">
                John Doe
              </p>

              <p className="text-[16px] leading-5.5 text-[#8A8A99]">
                CEO
              </p>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="John Doe on LinkedIn"
                className="mt-3 inline-block text-white transition-opacity hover:opacity-80"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Right column */}
          <div className="min-w-0 px-6 pb-45 lg:pb-0 lg:pl-6 lg:pr-[3.1vw] lg:pt-[5.5vw]">

            {/* Label */}
            <p className="flex items-center gap-2.5 font-mono text-[12px] uppercase leading-3.5 text-white lg:ml-3">
              <span
                className="h-1.75 w-1.75 shrink-0 bg-[#0A66F0]"
                aria-hidden="true"
              />
              A message from our CEO
            </p>

            {/* Heading */}
            <h2
              id="ceo-message-heading"
              className="mt-3.5 font-sans text-[34px] font-extralight leading-[1.1] tracking-[-0.01em] text-white sm:text-[44px] lg:whitespace-nowrap lg:text-[min(3.89vw,64px)]"
            >
              You Can&apos;t Predict The Next
              <br className="hidden lg:block" />
              {" "}Decade Of Software.
              <br />
              You Need To Engineer It.
            </h2>

            {/* Description */}
            <p className="mt-10 text-[17px] font-switzer font-thin leading-normal text-white sm:text-[22px] lg:mt-[7.3vw] lg:text-[min(1.94vw,25px)]">
              We believe in the transformative power of technology. Our mission{" "}
              <br className="hidden lg:block" />
              is to empower businesses with innovative AI solutions that drive{" "}
              <br className="hidden lg:block" />
              efficiency and growth. Together, we can navigate the complexities of{" "}
              <br className="hidden lg:block" />
              the digital landscape and achieve remarkable outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Message;
