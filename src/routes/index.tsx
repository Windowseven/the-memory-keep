import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  FolderHeart,
  Image as ImageIcon,
  Link2,
  LockKeyhole,
  Play,
  ShieldCheck,
} from "lucide-react";
import familyAlbum from "@/assets/family-album.jpg";
import sistersCoast from "@/assets/sisters-coast.jpg";
import firstBicycle from "@/assets/first-bicycle.jpg";
import friendsDinner from "@/assets/friends-dinner.jpg";
import { AccessForm } from "@/components/landing/AccessForm";
import { Brand, VaultMark } from "@/components/landing/Brand";
import { ConsentDemo } from "@/components/landing/ConsentDemo";
import { Navigation } from "@/components/landing/Navigation";
import { Reveal } from "@/components/landing/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MemoryVault — Your memories. Your people. Your rules." },
      {
        name: "description",
        content:
          "A private, consent-first home for your photos and video links. Organize meaningful moments and share them VIEW-only, with access revocable anytime.",
      },
      { property: "og:title", content: "MemoryVault — Keep what matters. Share on your terms." },
      {
        property: "og:description",
        content:
          "A beautifully private archive for the moments that made you. No public feed, no admin access, and no sharing without consent.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  {
    number: "01",
    title: "Gather",
    heading: "Bring the moments together.",
    body: "Save cherished photos and paste video links from the places you already use. Everything finds a home without becoming another public post.",
    note: "Photos + external video links",
  },
  {
    number: "02",
    title: "Curate",
    heading: "Give every chapter a place.",
    body: "Group memories into collections that make sense to you—family stories, a first home, a summer worth remembering, or a life still unfolding.",
    note: "Collections shaped around your life",
  },
  {
    number: "03",
    title: "Share",
    heading: "Open the door. Selectively.",
    body: "Invite a person, choose VIEW-only, and wait for their approval. You can close access whenever you want, without asking anyone's permission.",
    note: "Explicit approval · Revocable anytime",
  },
];

const faqs = [
  {
    question: "Is MemoryVault another social network?",
    answer:
      "No. There is no public feed, follower count, or discovery algorithm. MemoryVault is a private archive built around your memories and the specific people you choose to include.",
  },
  {
    question: "Where do my videos live?",
    answer:
      "You can save video links from Google Drive, YouTube, Instagram, TikTok, and Vimeo. MemoryVault keeps those links organized inside your private collections; the videos remain with their external provider.",
  },
  {
    question: "Can someone edit or reshare my memories?",
    answer:
      "Recipient access is VIEW-only. Sharing is not a transfer of ownership, and it begins only after the recipient explicitly approves the request.",
  },
  {
    question: "Can I take access back?",
    answer:
      "Yes. You can revoke a recipient's access anytime. Once revoked, that person can no longer open the private memory or collection through MemoryVault.",
  },
  {
    question: "Can admins browse my private archive?",
    answer:
      "No. MemoryVault is designed so private memories are not exposed to admins or third parties. Privacy is a product boundary, not a setting you need to discover.",
  },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function HeroArchive() {
  return (
    <div className="memory-composition" aria-label="A private collection of family memories">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="hero-photo-main">
        <img
          src={familyAlbum}
          alt="A grandmother and her daughter smiling over a family photo album"
          fetchPriority="high"
        />
        <div className="photo-index">MV / 001</div>
        <div className="photo-caption">
          <span>The Sunday Album</span>
          <span className="font-sans text-[0.6rem] font-semibold tracking-[0.14em]">PRIVATE COLLECTION</span>
        </div>
      </div>
      <div className="hero-photo-small">
        <img src={sistersCoast} alt="Two sisters walking together beside the sea" fetchPriority="high" />
        <div className="small-photo-label">
          <span>Coastline, 1998</span>
          <span>18 memories</span>
        </div>
      </div>
      <div className="vault-chip">
        <LockKeyhole className="h-4 w-4 text-primary" />
        <div>
          <span>Your vault</span>
          <strong>Only you decide</strong>
        </div>
      </div>
      <div className="consent-chip">
        <span className="consent-icon"><Check className="h-4 w-4" /></span>
        <div>
          <strong>Consent received</strong>
          <span>VIEW access · Alex</span>
        </div>
      </div>
      <div className="archive-seal" aria-hidden="true">
        <span>YOURS</span>
        <VaultMark inverted />
        <span>ALWAYS</span>
      </div>
    </div>
  );
}

function HowItWorks() {
  const [active, setActive] = useState(0);
  const step = steps[active] ?? steps[0]!;

  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
      <div className="flex flex-col" role="tablist" aria-label="How MemoryVault works">
        {steps.map((item, index) => (
          <button
            key={item.number}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="step-preview"
            onClick={() => setActive(index)}
            className={`step-tab ${active === index ? "step-active" : ""}`}
          >
            <span className="step-number">{item.number}</span>
            <span className="font-display text-4xl sm:text-5xl">{item.title}</span>
            <ArrowRight className="ml-auto h-5 w-5 shrink-0" />
          </button>
        ))}
        <p className="mt-8 max-w-sm text-sm leading-7 text-muted-foreground">
          One quiet place for the moments that matter, with no pressure to perform them for anyone.
        </p>
      </div>

      <div id="step-preview" role="tabpanel" className="step-preview" key={step.number}>
        <div className="step-copy">
          <span className="eyebrow">STEP {step.number}</span>
          <h3 className="mt-5 max-w-md font-display text-4xl leading-[1.04] sm:text-5xl">{step.heading}</h3>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">{step.body}</p>
          <p className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-[0.05em] text-primary">
            <Check className="h-4 w-4" /> {step.note}
          </p>
        </div>

        <div className="step-visual" aria-hidden="true">
          {active === 0 && (
            <div className="add-memory-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.12em] text-muted-foreground">ADD A MEMORY</span>
                <span className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div className="mt-8 flex h-28 items-center justify-center rounded-2xl border border-dashed border-primary/35 bg-primary/5">
                <ImageIcon className="h-8 w-8 text-primary" />
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
                <Link2 className="h-4 w-4 text-primary" />
                <span className="truncate text-xs text-muted-foreground">Paste a video link…</span>
              </div>
              <div className="mt-6 flex justify-end">
                <span className="button-primary pointer-events-none text-xs">Save privately</span>
              </div>
            </div>
          )}
          {active === 1 && (
            <div className="collection-stack">
              <div className="collection-row translate-x-4">
                <img src={familyAlbum} alt="" />
                <div><strong>The Sunday Album</strong><span>24 memories</span></div>
                <FolderHeart className="ml-auto h-5 w-5 text-primary" />
              </div>
              <div className="collection-row -translate-x-2">
                <img src={firstBicycle} alt="" />
                <div><strong>Little firsts</strong><span>42 memories</span></div>
                <FolderHeart className="ml-auto h-5 w-5 text-primary" />
              </div>
              <div className="collection-row translate-x-7">
                <img src={friendsDinner} alt="" />
                <div><strong>Friday nights</strong><span>18 memories</span></div>
                <FolderHeart className="ml-auto h-5 w-5 text-primary" />
              </div>
            </div>
          )}
          {active === 2 && (
            <div className="share-mini-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h4>Share “The Sunday Album”</h4>
              <p>alex@example.com</p>
              <div className="my-5 flex items-center justify-between rounded-xl border border-border px-4 py-3 text-xs">
                <span>Permission</span><strong>VIEW only</strong>
              </div>
              <div className="rounded-xl bg-primary/10 px-4 py-3 text-xs leading-5 text-primary">
                Waiting for Alex’s explicit approval
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Questions() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const expanded = open === index;
        return (
          <div className="faq-item" key={item.question}>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpen(expanded ? -1 : index)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-display text-2xl leading-tight sm:text-3xl">{item.question}</span>
              <span className={`faq-chevron ${expanded ? "rotate-180" : ""}`}>
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            <div id={`faq-answer-${index}`} className={`faq-answer ${expanded ? "faq-open" : ""}`}>
              <p className="max-w-2xl pb-7 pr-12 text-sm leading-7 text-muted-foreground sm:text-base">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-clip bg-background text-foreground">
      <Navigation />
      <main>
        <section className="hero-section">
          <div className="hero-grain" />
          <div className="page-shell relative z-10 grid min-h-[860px] items-center gap-14 pb-20 pt-36 lg:grid-cols-[0.95fr_1.05fr] lg:pb-24 lg:pt-32">
            <div className="relative z-20 max-w-2xl">
              <div className="hero-enter hero-delay-1 eyebrow">
                <span className="h-px w-7 bg-primary" />
                PRIVATE BY DESIGN. YOURS BY DEFAULT.
              </div>
              <h1 className="hero-enter hero-delay-2 mt-7 font-display text-[clamp(4rem,7.2vw,7.6rem)] leading-[0.86] tracking-[-0.055em]">
                Keep what
                <span className="block pl-[0.38em] text-primary">matters.</span>
                <span className="mt-3 block font-sans text-[0.21em] font-medium uppercase tracking-[0.17em] text-muted-foreground">
                  Share it on your terms.
                </span>
              </h1>
              <p className="hero-enter hero-delay-3 mt-8 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg">
                A private home for the photographs and video links that tell your story. Beautifully organized, shared with consent, and closed to everyone else.
              </p>
              <div className="hero-enter hero-delay-4 mt-9 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => scrollTo("access")} className="button-primary button-large group">
                  Request private access
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button type="button" onClick={() => scrollTo("how-it-works")} className="button-secondary button-large">
                  See how it works
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
              <div className="hero-enter hero-delay-5 mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[0.68rem] font-semibold tracking-[0.08em] text-muted-foreground">
                <span className="flex items-center gap-2"><LockKeyhole className="h-3.5 w-3.5 text-primary" /> NO PUBLIC FEED</span>
                <span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> VIEW-ONLY SHARING</span>
                <span className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-primary" /> REVOCABLE ANYTIME</span>
              </div>
            </div>
            <div className="hero-enter hero-delay-3 relative mx-auto w-full max-w-[650px] lg:mx-0">
              <HeroArchive />
            </div>
          </div>
          <button type="button" onClick={() => scrollTo("archive")} className="scroll-cue" aria-label="Scroll to discover MemoryVault">
            <span>SCROLL TO REMEMBER</span>
            <ArrowDown className="h-4 w-4" />
          </button>
        </section>

        <section className="source-strip" aria-label="Supported video link sources">
          <div className="page-shell flex flex-col items-center justify-between gap-7 py-8 lg:flex-row">
            <p className="shrink-0 text-[0.65rem] font-bold tracking-[0.18em] text-muted-foreground">YOUR MEMORIES, FROM THE PLACES THEY LIVE</p>
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-center sm:gap-x-10">
              {['Google Drive', 'YouTube', 'Instagram', 'TikTok', 'Vimeo'].map((source) => (
                <span key={source} className="source-name">{source}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="archive" className="section-space scroll-mt-20">
          <div className="page-shell">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
                <div>
                  <span className="eyebrow">NOT A FEED. A KEEPSAKE.</span>
                  <h2 className="section-title mt-6 max-w-4xl">Your life was never meant to be <em>content.</em></h2>
                </div>
                <p className="max-w-md text-base leading-8 text-muted-foreground lg:justify-self-end">
                  MemoryVault turns scattered links and photographs into a living archive—one that feels personal, not performative.
                </p>
              </div>
            </Reveal>

            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <article className="memory-card memory-card-tall group">
                  <img src={sistersCoast} alt="Two sisters walking on a beach at golden hour" loading="lazy" />
                  <div className="memory-overlay" />
                  <span className="memory-number">COLLECTION 01</span>
                  <button type="button" className="memory-play" aria-label="Preview the Coastline collection" onClick={() => scrollTo("how-it-works")}>
                    <ArrowUpRight className="h-5 w-5" />
                  </button>
                  <div className="memory-info">
                    <p>Salt air, old sweaters, and the long way home.</p>
                    <h3>Coastline, 1998</h3>
                    <span>18 memories · Private</span>
                  </div>
                </article>
              </Reveal>
              <div className="grid gap-5 lg:col-span-7">
                <Reveal delay={120}>
                  <article className="memory-card memory-card-wide group">
                    <img src={firstBicycle} alt="A father helping his daughter learn to ride a bicycle" loading="lazy" />
                    <div className="memory-overlay" />
                    <span className="memory-number">COLLECTION 02</span>
                    <button type="button" className="memory-play" aria-label="Preview the Little firsts collection" onClick={() => scrollTo("how-it-works")}>
                      <Play className="h-4 w-4 fill-current" />
                    </button>
                    <div className="memory-info">
                      <p>The day the training wheels came off.</p>
                      <h3>Little firsts</h3>
                      <span>42 memories · 2 approved people</span>
                    </div>
                  </article>
                </Reveal>
                <Reveal delay={220}>
                  <article className="memory-card memory-card-wide group">
                    <img src={friendsDinner} alt="Friends laughing together at a candlelit dinner" loading="lazy" />
                    <div className="memory-overlay" />
                    <span className="memory-number">COLLECTION 03</span>
                    <button type="button" className="memory-play" aria-label="Preview the Friday nights collection" onClick={() => scrollTo("how-it-works")}>
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                    <div className="memory-info">
                      <p>Same table. New stories. Every other Friday.</p>
                      <h3>Friday nights</h3>
                      <span>18 memories · VIEW-only</span>
                    </div>
                  </article>
                </Reveal>
              </div>
            </div>
            <p className="mt-5 text-right text-[0.62rem] tracking-[0.12em] text-muted-foreground">ILLUSTRATIVE COLLECTIONS</p>
          </div>
        </section>

        <section id="how-it-works" className="section-space scroll-mt-20 bg-paper">
          <div className="page-shell">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <span className="eyebrow">A SIMPLER WAY TO KEEP</span>
                  <h2 className="section-title mt-6">From scattered to <em>held.</em></h2>
                </div>
                <p className="max-w-sm text-sm leading-7 text-muted-foreground">Three thoughtful steps. Nothing to learn, nothing to perform.</p>
              </div>
            </Reveal>
            <Reveal delay={100}><HowItWorks /></Reveal>
          </div>
        </section>

        <section id="privacy" className="privacy-section scroll-mt-20">
          <div className="privacy-glow" />
          <div className="page-shell relative z-10">
            <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
              <Reveal>
                <div>
                  <span className="eyebrow eyebrow-dark">CONSENT IS THE DOOR</span>
                  <h2 className="mt-7 font-display text-5xl leading-[0.98] tracking-[-0.035em] text-charcoal-foreground sm:text-6xl lg:text-7xl">
                    Private means <em className="text-primary-soft">private.</em>
                  </h2>
                  <p className="mt-7 max-w-lg text-base leading-8 text-charcoal-muted">
                    Not hidden behind a settings menu. Not visible to an admin. Not quietly passed to someone else. Your memories stay yours at every step.
                  </p>
                  <div className="mt-9 space-y-5">
                    {["No memory opens without recipient approval", "VIEW-only access, never ownership", "Revoke a person’s access anytime"].map((text) => (
                      <div key={text} className="flex items-center gap-3 text-sm text-charcoal-foreground/85">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/35 text-primary-soft"><Check className="h-3 w-3" /></span>
                        {text}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={150}><ConsentDemo /></Reveal>
            </div>

            <div className="mt-24 grid border-t border-charcoal-line md:grid-cols-3">
              {[
                { icon: LockKeyhole, title: "Closed to admins", body: "Your private memories are not a back-office browsing destination." },
                { icon: ShieldCheck, title: "Consent by default", body: "Every share starts with a clear request and an explicit yes." },
                { icon: Link2, title: "Links, thoughtfully held", body: "Organize external videos without turning them into public posts." },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 100}>
                  <div className="privacy-principle">
                    <item.icon className="h-5 w-5 text-primary-soft" />
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="page-shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <span className="eyebrow">THE CLEAR ANSWERS</span>
                <h2 className="mt-6 font-display text-5xl leading-[1] tracking-[-0.035em] sm:text-6xl">A little more <em>clarity.</em></h2>
                <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">Because trust should never depend on reading the fine print.</p>
              </div>
            </Reveal>
            <Reveal delay={100}><Questions /></Reveal>
          </div>
        </section>

        <section id="access" className="access-section scroll-mt-20">
          <div className="access-orbit" />
          <div className="page-shell relative z-10 text-center">
            <Reveal>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary-soft">
                <VaultMark inverted />
              </span>
              <span className="eyebrow eyebrow-dark mt-8 block">YOUR STORY STAYS YOURS</span>
              <h2 className="mx-auto mt-6 max-w-4xl font-display text-5xl leading-[0.95] tracking-[-0.04em] text-charcoal-foreground sm:text-7xl lg:text-8xl">
                Some moments deserve a <em className="text-primary-soft">quieter place.</em>
              </h2>
              <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-charcoal-muted">
                Request private early access to MemoryVault and be among the first to build an archive with consent at its heart.
              </p>
              <AccessForm />
              <p className="mt-5 text-[0.65rem] tracking-[0.08em] text-charcoal-muted">PRIVATE-ACCESS REQUESTS ONLY · UNSUBSCRIBE ANYTIME</p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-charcoal text-charcoal-foreground">
        <div className="page-shell grid gap-10 border-b border-charcoal-line py-12 md:grid-cols-[1fr_auto] md:items-center">
          <Brand inverted />
          <div className="flex flex-wrap gap-x-7 gap-y-4">
            {["archive", "how-it-works", "privacy"].map((id) => (
              <button key={id} type="button" onClick={() => scrollTo(id)} className="text-xs capitalize text-charcoal-muted transition-colors hover:text-primary-soft">
                {id.replaceAll("-", " ")}
              </button>
            ))}
          </div>
        </div>
        <div className="page-shell flex flex-col justify-between gap-3 py-6 text-[0.62rem] tracking-[0.09em] text-charcoal-muted sm:flex-row">
          <span>© 2026 MEMORYVAULT</span>
          <span className="flex items-center gap-2"><ExternalLink className="h-3 w-3" /> YOUR MEMORIES. YOUR PEOPLE. YOUR RULES.</span>
        </div>
      </footer>
    </div>
  );
}
