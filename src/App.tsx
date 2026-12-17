import { FormEvent, useEffect, useRef, useState, type CSSProperties } from "react";

const BRIEFING_MAIL = "hello@meridiangroup.com";

const services = [
  {
    number: "01",
    short: "Operational",
    title: "Operational management",
    copy: "The functions a business depends on, named, owned and kept to a standard. Scheduling, follow-through and a record that stays current.",
    metrics: [
      { label: "Ownership", value: "Named" },
      { label: "Cadence", value: "Daily / Weekly" },
      { label: "Record", value: "Current" },
    ],
  },
  {
    number: "02",
    short: "Programme",
    title: "Project and programme management",
    copy: "Coordinating projects, managing deliverables, tracking milestones and keeping teams accountable.",
    metrics: [
      { label: "Deliverables", value: "Tracked" },
      { label: "Milestones", value: "On-schedule" },
      { label: "Accountability", value: "Explicit" },
    ],
  },
  {
    number: "03",
    short: "Performance",
    title: "Performance and data management",
    copy: "What was agreed, what moved, and what still needs a decision. Reported without theatre.",
    metrics: [
      { label: "Signal", value: "Verified" },
      { label: "Variance", value: "Flagged early" },
      { label: "Reporting", value: "Direct" },
    ],
  },
  {
    number: "04",
    short: "Coordination",
    title: "Coordination",
    copy: "One operating rhythm across founders, teams and partners, so work does not live in side conversations.",
    metrics: [
      { label: "Alignment", value: "Cross-team" },
      { label: "Decisions", value: "Centralised" },
      { label: "Friction", value: "Removed" },
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Agree the functions",
    copy: "Scope is named before work starts. Each function has an owner, a standard and a review point.",
  },
  {
    number: "02",
    title: "Run the work",
    copy: "We coordinate delivery, keep the record current and hold the people responsible for each part.",
  },
  {
    number: "03",
    title: "Measure progress",
    copy: "You see what moved, what slipped and which decision is required. Status stays specific.",
  },
];

const clients = [
  {
    name: "Technology startups",
    copy: "An operating rhythm while the product is still moving.",
  },
  {
    name: "Web3 and blockchain",
    copy: "Delivery and controls, held without the noise.",
  },
  {
    name: "Fintech businesses",
    copy: "Programme control where the work has to be evidenced.",
  },
  {
    name: "Growing SMEs",
    copy: "The management layer between the founders and the team.",
  },
  {
    name: "Founders",
    copy: "Agreed functions, run properly, so attention stays on the company.",
  },
  {
    name: "Established businesses",
    copy: "A precise unit for a function, a programme or a reset in how work is run.",
  },
];

const noteRows = [
  { label: "Functions in scope", value: 4, width: "80%" },
  { label: "Milestones this period", value: 6, width: "100%" },
  { label: "Closed on time", value: 5, width: "84%" },
  { label: "Decisions open", value: 2, width: "34%" },
];

const navItems = [
  { id: "services", label: "Services" },
  { id: "method", label: "Method" },
  { id: "clients", label: "Clients" },
];

function Count({ to, run }: { to: number; run: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 720);
      setValue(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, to]);

  return <>{value}</>;
}

function OperatingNote() {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className={run ? "note is-in" : "note"}>
      <figcaption>
        <span>Operating note</span>
        <span>Illustrative</span>
      </figcaption>
      <ul>
        {noteRows.map((row) => (
          <li key={row.label}>
            <div>
              <span>{row.label}</span>
              <strong>
                <Count to={row.value} run={run} />
              </strong>
            </div>
            <i style={{ "--bar": row.width } as CSSProperties} />
          </li>
        ))}
      </ul>
      <p className={run ? "is-in" : undefined}>Record status · Current</p>
    </figure>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [activeService, setActiveService] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeClient, setActiveClient] = useState(0);
  const [glider, setGlider] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const methodRef = useRef<HTMLElement>(null);
  const clientsRef = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const heroInnerRef = useRef<HTMLDivElement>(null);
  const [brief, setBrief] = useState({
    name: "",
    organisation: "",
    email: "",
    function: "Operational management",
    detail: "",
  });

  function closeMenu() {
    setOpen(false);
  }

  useEffect(() => {
    const sectionIds = [...navItems.map((item) => item.id), "briefing"];
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;

      if (methodRef.current) {
        const rect = methodRef.current.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / scrollable));
          const step = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
          setActiveStep((prev) => (prev === step ? prev : step));
        }
      }

      if (clientsRef.current) {
        const rect = clientsRef.current.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / scrollable));
          const idx = Math.min(clients.length - 1, Math.floor(p * clients.length));
          setActiveClient((prev) => (prev === idx ? prev : idx));
        }
      }

      const marker = window.innerHeight * 0.4;
      let current = "";
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom >= marker) current = id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            reveal.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 },
    );
    nodes.forEach((node) => reveal.observe(node));
    return () => reveal.disconnect();
  }, []);

  useEffect(() => {
    const updateGlider = () => {
      const btn = tabRefs.current[activeService];
      if (!btn) return;
      setGlider({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updateGlider();
    window.addEventListener("resize", updateGlider);
    return () => window.removeEventListener("resize", updateGlider);
  }, [activeService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  const mailto = `mailto:${BRIEFING_MAIL}?subject=${encodeURIComponent(
    `Briefing - ${brief.organisation || "Meridian Group"}`,
  )}&body=${encodeURIComponent(
    `Name: ${brief.name}\nOrganisation: ${brief.organisation}\nEmail: ${brief.email}\nFunction: ${brief.function}\n\n${brief.detail}`,
  )}`;

  const currentService = services[activeService] ?? services[0];

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="masthead">
        <a className="brand" href="#top" onClick={closeMenu}>
          <img
            className="brand-full"
            src="/brand/logo-horizontal.png"
            alt="Meridian Group"
          />
          <img className="brand-mark" src="/brand/logo-mark.png" alt="Meridian Group" />
        </a>
        <nav id="primary-nav" className={open ? "nav open" : "nav"} aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#briefing"
            className={active === "briefing" ? "nav-cta is-active" : "nav-cta"}
            aria-current={active === "briefing" ? "true" : undefined}
            onClick={closeMenu}
          >
            Start a briefing
          </a>
        </nav>
        <button
          className={open ? "menu open" : "menu"}
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div className="scroll-rule" aria-hidden="true">
        <span ref={bar} />
      </div>

      <main id="content">
        <section className="hero" id="top">
          <div className="wrap hero-inner" ref={heroInnerRef}>
            <p className="hero-eyebrow">Meridian Group · Operations</p>
            <h1>Operations, managed with precision.</h1>
            <p className="hero-lede">
              We help businesses organise, manage, coordinate and improve their
              operations. Reliable management, so the company can function
              better and grow sustainably.
            </p>
            <div className="hero-actions">
              <a className="btn-apple" href="#briefing">
                Start a briefing
              </a>
              <a className="btn-apple btn-apple-ghost" href="#services">
                The work we run
              </a>
            </div>
            <div className="hero-pills">
              <span>
                <strong>01</strong> Agreed scope
              </span>
              <span>
                <strong>02</strong> Named owners
              </span>
              <span>
                <strong>03</strong> Measured progress
              </span>
            </div>
          </div>
        </section>

        <section className="statement">
          <div className="wrap" data-reveal>
            <h2>Precision. Integrity. Performance.</h2>
            <p>
              Reliable operational management that allows businesses to function
              better and grow sustainably.
            </p>
          </div>
        </section>

        <section className="capabilities" id="services">
          <div className="wrap">
            <div className="cap-header" data-reveal>
              <h2>The functions we hold.</h2>
              <p>
                Strategic, precise, authoritative and dependable. Select a
                function to inspect how we hold it.
              </p>
            </div>

            <div className="segmented" role="tablist" aria-label="Core functions" data-reveal>
              <span
                className="segmented-glider"
                aria-hidden="true"
                style={{
                  width: `${glider.width}px`,
                  transform: `translateX(${glider.left}px)`,
                }}
              />
              {services.map((s, idx) => (
                <button
                  key={s.number}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activeService === idx}
                  className={activeService === idx ? "is-active" : undefined}
                  onClick={() => setActiveService(idx)}
                >
                  {s.short}
                </button>
              ))}
            </div>

            <div className="cap-stage" role="tabpanel" data-reveal>
              <div>
                <span className="cap-stage-num">{currentService.number}</span>
                <h3>{currentService.title}</h3>
                <p>{currentService.copy}</p>
              </div>
              <div className="cap-stage-visual">
                {currentService.metrics.map((m) => (
                  <div className="cap-metric" key={m.label}>
                    <span>{m.label}</span>
                    <strong>{m.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="method" id="method" ref={methodRef}>
          <div className="method-sticky">
            <div className="wrap">
              <div className="method-head">
                <h2>Agree. Run. Measure.</h2>
              </div>
              <div className="method-stage">
                {steps.map((step, idx) => {
                  const state =
                    idx === activeStep
                      ? "is-active"
                      : idx < activeStep
                        ? "is-past"
                        : "is-next";
                  return (
                    <article className={`bento-card ${state}`} key={step.number}>
                      <span>{step.number}</span>
                      <h3>{step.title}</h3>
                      <p>{step.copy}</p>
                    </article>
                  );
                })}
              </div>
              <div className="method-dots" aria-hidden="true">
                {steps.map((step, idx) => (
                  <span
                    key={step.number}
                    className={idx === activeStep ? "is-active" : undefined}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="clients-sec" id="clients" ref={clientsRef}>
          <div className="clients-sticky">
            <div className="wrap clients-layout">
              <div>
                <h2>Built for founders and operating teams.</h2>
                <p style={{ margin: 0, color: "var(--muted-light)", maxWidth: "44ch" }}>
                  From fast-moving startups to established organisations that need
                  a dependable management layer.
                </p>
                <div className="clients-stage">
                  {clients.map((client, idx) => {
                    const state =
                      idx === activeClient
                        ? "is-active"
                        : idx < activeClient
                          ? "is-past"
                          : "is-next";
                    return (
                      <article className={`client-tile ${state}`} key={client.name}>
                        <span className="client-num">0{idx + 1}</span>
                        <h3>{client.name}</h3>
                        <p>{client.copy}</p>
                      </article>
                    );
                  })}
                </div>
                <div className="clients-dots" aria-hidden="true">
                  {clients.map((client, idx) => (
                    <span
                      key={client.name}
                      className={idx === activeClient ? "is-active" : undefined}
                    />
                  ))}
                </div>
              </div>
              <div>
                <OperatingNote />
              </div>
            </div>
          </div>
        </section>

        <section className="briefing" id="briefing">
          <div className="wrap briefing-grid">
            <div className="briefing-copy" data-reveal>
              <h2>Tell us what needs to be held.</h2>
              <p>
                Share the function, programme or operational reset you are
                considering. We will respond with a clear view on scope and
                cadence.
              </p>
              <div className="briefing-meta">
                <span>
                  Direct enquiries:{" "}
                  <a href={`mailto:${BRIEFING_MAIL}`}>{BRIEFING_MAIL}</a>
                </span>
                <span>Response: Within one business day</span>
              </div>
            </div>

            <form className="briefing-form" onSubmit={onSubmit} data-reveal>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="brief-name">Your name</label>
                  <input
                    id="brief-name"
                    type="text"
                    required
                    value={brief.name}
                    onChange={(e) => setBrief({ ...brief, name: e.target.value })}
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="field">
                  <label htmlFor="brief-org">Organisation</label>
                  <input
                    id="brief-org"
                    type="text"
                    required
                    value={brief.organisation}
                    onChange={(e) =>
                      setBrief({ ...brief, organisation: e.target.value })
                    }
                    placeholder="Acme Ltd"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="brief-email">Email</label>
                  <input
                    id="brief-email"
                    type="email"
                    required
                    value={brief.email}
                    onChange={(e) => setBrief({ ...brief, email: e.target.value })}
                    placeholder="jane@acme.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="brief-function">Primary function</label>
                  <select
                    id="brief-function"
                    value={brief.function}
                    onChange={(e) =>
                      setBrief({ ...brief, function: e.target.value })
                    }
                  >
                    {services.map((s) => (
                      <option key={s.number} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="brief-detail">Scope or context</label>
                <textarea
                  id="brief-detail"
                  rows={4}
                  required
                  value={brief.detail}
                  onChange={(e) => setBrief({ ...brief, detail: e.target.value })}
                  placeholder="Briefly describe what needs to be organised, coordinated or measured."
                />
              </div>

              <div className="form-actions">
                <button className="btn-apple btn-dark" type="submit">
                  Prepare briefing
                </button>
                <a
                  className="btn-apple"
                  style={{ background: "transparent", color: "var(--ink-dark)", border: "1px solid rgba(0,0,0,0.2)" }}
                  href={mailto}
                >
                  Open in email client
                </a>
              </div>

              {sent && (
                <p className="form-status" role="status">
                  Briefing prepared for {brief.organisation || "your team"}. Use
                  “Open in email client” to send directly to {BRIEFING_MAIL}.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>
            <strong>Meridian Group</strong> · Precision. Integrity. Performance.
          </span>
          <span>© {new Date().getFullYear()} Meridian Group</span>
        </div>
      </footer>
    </>
  );
}
