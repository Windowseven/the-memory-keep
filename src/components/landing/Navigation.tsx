import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./Brand";

const links = [
  { label: "The archive", id: "archive" },
  { label: "How it works", id: "how-it-works" },
  { label: "Privacy", id: "privacy" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "nav-solid" : "nav-clear"
      }`}
    >
      <div className="page-shell flex h-[86px] items-center justify-between gap-5">
        <button
          type="button"
          aria-label="Go to the top of MemoryVault"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Brand />
        </button>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="nav-link text-[0.73rem] font-semibold tracking-[0.08em] text-foreground/70 transition-colors hover:text-primary"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden sm:block">
          <button type="button" onClick={() => scrollTo("access")} className="button-primary group">
            Request access
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/60 text-foreground sm:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-6 pb-8 pt-4 sm:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map((link, index) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  scrollTo(link.id);
                }}
                className="flex items-center justify-between border-b border-border py-4 text-left font-display text-3xl"
              >
                {link.label}
                <span className="font-sans text-xs text-primary">0{index + 1}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                scrollTo("access");
              }}
              className="button-primary mt-6 w-full"
            >
              Request private access
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
