import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  {
    label: "Expertise",
    children: [
      { label: "AI & Machine Learning", href: "#ai-ml" },
      { label: "Platform Engineering", href: "#platform-engineering" },
      { label: "Data & Analytics", href: "#data-analytics" },
      { label: "Edge & Embedded", href: "#edge-embedded" },
      { label: "Cloud Infrastructure", href: "#cloud-infrastructure" },
    ],
  },
  {
    label: "Service",
    children: [
      { label: "Agentic AI Systems", href: "#agentic-ai" },
      { label: "Data Foundation", href: "#data-foundation" },
      { label: "Legacy Modernization", href: "#legacy-modernization" },
      { label: "Cloud Optimization", href: "#cloud-optimization" },
      { label: "MedTech Platforms", href: "#medtech" },
    ],
  },
  {
    label: "Industries",
    children: [
      { label: "Healthcare & Life Sciences", href: "#healthcare" },
      { label: "Financial Services & Fintech", href: "#fintech" },
      { label: "Sports & Entertainment", href: "#sports" },
      { label: "Enterprise Software & ISVs", href: "#enterprise" },
      { label: "Pharmaceutical & Biotech", href: "#pharma" },
      { label: "Banking & Financial Services", href: "#banking" },
      { label: "Credit Unions & Insurance", href: "#insurance" },
    ],
  },
  { label: "Success Stories", href: "#success-stories" },
  {
    label: "Insights",
    children: [
      { label: "Writing", href: "#writing" },
      { label: "Case Studies", href: "#case-studies" },
    ],
  },
  {
    label: "Company",
    children: [
      { label: "About", href: "#about" },
      { label: "Team", href: "#team" },
      { label: "Values", href: "#values" },
      { label: "Careers", href: "#careers" },
    ],
  },
];


const LOGO = {
  src: "Logo.png",
  alt: "LGPSM",
  width: 130,
  height: 24,
};

function Logo() {
  return (
    <a href="/" aria-label="LGPSM home" className="flex shrink-0 items-center">
      <img
        src={LOGO.src}
        alt={LOGO.alt}
        width={LOGO.width}
        height={LOGO.height}
        className="h-6 w-auto"
      />
    </a>
  );
}

function ArrowIcon() {
  return (
    <span className="flex h-5 w-5 items-center justify-center bg-white text-slate-950">
      <ArrowUpRight
        size={12}
        strokeWidth={2}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </span>
  );
}

function Chevron({ open }) {
  return (
    <ChevronDown
      size={14}
      strokeWidth={1.75}
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    />
  );
}

function DesktopItem({ item, open, onOpen, onClose }) {
  if (!item.children) {
    return (
      <a
        href={item.href}
        className="rounded px-2 py-2 text-[13px] xl:px-3 text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {item.label}
      </a>
    );
  }

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => (open ? onClose() : onOpen())}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        className="flex items-center gap-1.5 rounded px-2 py-2 text-[13px] xl:px-3 text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {item.label}
        <Chevron open={open} />
      </button>

      <div
        className={`absolute left-0 top-full z-50 pt-2 transition duration-150 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="min-w-56 border border-slate-200 bg-white p-1.5 shadow-lg">
          {item.children.map((child) => (
            <li key={child.label}>
              <a
                href={child.href}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
                className="block px-3 py-2 text-[13px] text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-700"
              >
                {child.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileItem({ item, onNavigate }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <a href={item.href} onClick={onNavigate} className="block border-b border-slate-100 py-3 text-sm text-slate-800">
        {item.label}
      </a>
    );
  }

  return (
    <div className="border-b border-slate-100">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3 text-sm text-slate-800"
      >
        {item.label}
        <Chevron open={open} />
      </button>
      {open && (
        <ul className="pb-2 pl-3">
          {item.children.map((child) => (
            <li key={child.label}>
              <a href={child.href} onClick={onNavigate} className="block py-2 text-sm text-slate-600">
                {child.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  // Close dropdowns when clicking outside the navbar
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 min-[960px]:px-8"
      >
        <Logo />

        {/* Desktop links */}
        <div className="hidden items-center min-[960px]:flex xl:gap-1">
          {NAV_ITEMS.map((item) => (
            <DesktopItem
              key={item.label}
              item={item}
              open={openMenu === item.label}
              onOpen={() => setOpenMenu(item.label)}
              onClose={() => setOpenMenu(null)}
            />
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="group hidden items-center gap-3 bg-slate-950 py-1.5 pl-4 pr-1.5 text-xs font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 min-[960px]:inline-flex"
        >
          Let&rsquo;s talk with us
          <ArrowIcon />
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center min-[960px]:hidden"
        >
          {mobileOpen ? <X size={20} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile panel */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t border-slate-100 bg-white px-5 pb-5 min-[960px]:hidden">
          {NAV_ITEMS.map((item) => (
            <MobileItem key={item.label} item={item} onNavigate={() => setMobileOpen(false)} />
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="group mt-4 flex items-center justify-center gap-3 bg-slate-950 py-2.5 pl-4 pr-2.5 text-sm font-medium text-white"
          >
            Let&rsquo;s talk with us
            <ArrowIcon />
          </a>
        </div>
      )}
    </header>
  );
}