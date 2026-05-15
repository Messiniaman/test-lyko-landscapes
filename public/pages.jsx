/* ============================================================
   Lyko Landscapes — pages
   Each page is a React component receiving { route, go, openLightbox }
   ============================================================ */

// Pull data off window.LL (set by data.js).
// Renamed locals to avoid colliding with the top-level globals data.js creates.
const _LL = window.LL;
const HEROES   = _LL.HERO;
const GS       = _LL.GALLERIES;
const ENTRIES  = _LL.JOURNAL;
const SERIES   = _LL.PROJECTS;
const SHOP     = _LL.PRINTS;
const ABOUT_LL = _LL.ABOUT;

/* ============================================================
   HOME
   ============================================================ */
function Home({ go, openLightbox }) {
  const [hi, setHi] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setHi((i) => (i + 1) % HEROES.length), 6000);
    return () => clearInterval(t);
  }, []);
  const current = HEROES[hi];

  // Recent / selected work — first 6 from colour
  const selected = GS.colour.photos.slice(0, 6);

  return (
    <>
      <section className="hero">
        {HEROES.map((h, i) => (
          <div key={h.id} className={`hero-img ${i === hi ? "active" : ""}`} style={{ backgroundImage: `url("${h.src}")` }} />
        ))}
        <div className="hero-scrim" />
        <div className="hero-dots">
          {HEROES.map((h, i) => (
            <button key={h.id} className={`hero-dot ${i === hi ? "active" : ""}`} onClick={() => setHi(i)} aria-label={`Go to slide ${i + 1}`} />
          ))}
        </div>
        <div className="hero-meta">
          <div>
            <h1 className="hero-title">{current.title}</h1>
            <p className="hero-cap">{current.cap}</p>
          </div>
          <span className="hero-count">
            {String(hi + 1).padStart(2, "0")} <span style={{ opacity: 0.5, margin: "0 8px" }}>/</span> {String(HEROES.length).padStart(2, "0")}
          </span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Eyebrow label="Selected works" />
          <div className="grid-3">
            {selected.map((p, i) => (
              <PhotoCard
                key={p.id}
                photo={p}
                onClick={() => openLightbox(GS.colour.photos, i)}
              />
            ))}
          </div>
          <div style={{ marginTop: 56, display: "flex", justifyContent: "center" }}>
            <button className="btn-ghost" onClick={() => go({ page: "galleries" })}>
              View all galleries <Icon name="arrow-right" size={12} />
            </button>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <Eyebrow label="Projects" />
          <div className="grid-3">
            {SERIES.map((p) => (
              <div
                key={p.id}
                className="gallery-entry"
                onClick={() => go({ page: "projects" })}
              >
                <div className="frame">
                  <div className="img" style={{ backgroundImage: `url("${p.cover}")` }} />
                </div>
                <div>
                  <h3 style={{ marginBottom: 6 }}>{p.name}</h3>
                  <span className="meta">{p.years} · {p.count} photographs</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: "center", maxWidth: 720 }}>
          <Eyebrow label="Prints" />
          <h2 className="section-title" style={{ marginBottom: 18 }}>
            Small editions. Cotton rag. Signed verso.
          </h2>
          <p style={{ fontFamily: "var(--font-sans)", color: "var(--fg-muted)", margin: "0 auto 32px", maxWidth: "44ch" }}>
            All work is printed in editions of eight to fifteen, on Hahnemühle Photo Rag, in three sizes. Shipped from London within ten working days.
          </p>
          <button className="btn-pill" onClick={() => go({ page: "prints" })}>
            View prints <Icon name="arrow-right" size={12} />
          </button>
        </div>
      </section>
    </>
  );
}

/* ============================================================
   GS INDEX
   ============================================================ */
function Galleries({ go }) {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Galleries.</h1>
        <p className="dek">
          The work is organised into two ledgers. Colour, made on the streets of cities in the in-between hours.
          Black and white, the work that survived the conversion.
        </p>
      </header>
      <div className="grid-2" style={{ paddingBottom: 96 }}>
        {Object.values(GS).map((g) => (
          <div key={g.slug} className="gallery-entry" onClick={() => go({ page: "gallery", slug: g.slug })}>
            <div className="frame">
              <div className="img" style={{ backgroundImage: `url("${g.cover}")` }} />
            </div>
            <div>
              <h3>{g.name}.</h3>
              <p style={{ fontFamily: "var(--font-sans)", color: "var(--fg-muted)", fontSize: 14, lineHeight: 1.55, marginTop: 8, maxWidth: "44ch" }}>{g.blurb}</p>
              <span className="meta" style={{ marginTop: 10, display: "inline-block" }}>{g.photos.length} photographs</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   GALLERY VIEW
   ============================================================ */
function Gallery({ route, go, openLightbox }) {
  const g = GS[route.slug] || GS.colour;
  return (
    <div className="container">
      <header className="page-head">
        <h1>{g.name}.</h1>
        <p className="dek">{g.blurb}</p>
      </header>
      <div className="masonry" style={{ paddingBottom: 96 }}>
        {g.photos.map((p, i) => (
          <PhotoCard key={p.id} photo={p} onClick={() => openLightbox(g.photos, i)} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   JOURNAL & PROJECTS — combined page
   ============================================================ */
function Journal({ go }) {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Journal and Projects.</h1>
        <p className="dek">
          Short writing on the work, and the ongoing series it belongs to. Each project is a constraint — a place, a time of day, a way of seeing — held to for as long as it remains interesting. The journal updates on no particular schedule.
        </p>
      </header>

      <section style={{ paddingBottom: 64 }}>
        <Eyebrow label="Journal" />
        <div className="journal-list">
          {ENTRIES.map((j) => (
            <article key={j.id} className="journal-entry" onClick={() => alert(`(Demo) Open journal entry: ${j.title}`)}>
              <div className="img" style={{ backgroundImage: `url("${j.cover}")` }} />
              <div className="body">
                <span className="date">{j.date}</span>
                <h3>{j.title}</h3>
                <p className="dek">{j.dek}</p>
              </div>
              <Icon name="arrow-right" size={14} style={{ alignSelf: "center", color: "var(--fg-muted)" }} />
            </article>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 32, paddingBottom: 96 }}>
        <Eyebrow label="Projects · ongoing series" />
        <div>
          {SERIES.map((p, i) => (
            <div key={p.id} className={`project-row ${i % 2 === 1 ? "flip" : ""}`}>
              <div className="img-side" style={{ backgroundImage: `url("${p.cover}")` }} />
              <div className="body">
                <span className="years">{p.years} · {p.count} photographs</span>
                <h3>{p.name}.</h3>
                <p>{p.blurb}</p>
                <button className="btn-ghost" style={{ alignSelf: "flex-start" }} onClick={() => alert(`(Demo) Open project: ${p.name}`)}>
                  View series <Icon name="arrow-right" size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Keep a Projects alias so any stale links still resolve to the combined page.
const Projects = Journal;

/* ============================================================
   PRINTS — single page (grid + info + email CTA)
   ============================================================ */
function Prints({ go }) {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Prints.</h1>
        <p className="dek">
          A small selection of work is available as editioned prints. All are made on Hahnemühle Photo Rag 308gsm cotton rag, signed and numbered verso, and shipped from London within ten working days.
        </p>
      </header>

      <div className="prints-grid" style={{ paddingBottom: 64 }}>
        {SHOP.map((p) => (
          <figure key={p.id} className="print-card print-card--static">
            <div className="frame">
              <div className="img" style={{ backgroundImage: `url("${p.cover}")` }} />
            </div>
            <figcaption className="body">
              <h3>{p.title}.</h3>
              <span className="yr">{p.year}.</span>
              <span className="from" style={{ marginTop: 6, color: "var(--fg-subtle)" }}>Edition of {p.edition} · three sizes</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <section className="print-info">
        <Eyebrow label="About the prints" />
        <div className="print-info-grid">
          <div className="about-section" style={{ marginTop: 0 }}>
            <div className="label">Process</div>
            <ul>
              <li><span>Archival pigment print</span><span className="yr">10-colour</span></li>
              <li><span>Hahnemühle Photo Rag 308gsm</span><span className="yr">Cotton rag</span></li>
              <li><span>Signed and numbered verso</span><span className="yr">Pencil</span></li>
              <li><span>Three sizes</span><span className="yr">30–75 cm</span></li>
              <li><span>Editions of 8–15</span><span className="yr">Lifetime cap</span></li>
            </ul>
          </div>
          <div>
            <div className="label" style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--fg-subtle)", marginBottom: 14 }}>Notes</div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, color: "var(--fg-muted)", lineHeight: 1.65, marginBottom: 14 }}>
              Each print is made to order in a small London darkroom. Prices vary by size and edition position — prices increase as an edition sells through.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, color: "var(--fg-muted)", lineHeight: 1.65 }}>
              Prints ship rolled in archival tubes, unframed. Framing is available on request. Studio visits to view available work are welcome by appointment.
            </p>
          </div>
        </div>
      </section>

      <section className="print-cta">
        <h2 className="print-cta-title">Interested in a print?</h2>
        <p className="print-cta-body">
          Please get in touch by email with the title of the work, your preferred size, and your delivery city. I&rsquo;ll reply with current edition availability, pricing, and a timeline.
        </p>
        <a href="mailto:hello@lykolandscapes.com?subject=Print enquiry" className="print-cta-email">
          hello@lykolandscapes.com
        </a>
        <span className="print-cta-meta">Replies within the week.</span>
      </section>
    </div>
  );
}

/* ============================================================
   ABOUT &amp; CONTACT — combined page
   ============================================================ */
function About() {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="container">
      <header className="page-head">
        <h1>About and Contact.</h1>
      </header>

      <section className="about-grid" style={{ paddingBottom: 56 }}>
        <div className="portrait" style={{ backgroundImage: `url("${ABOUT_LL.portrait}")` }} />
        <div>
          <h2>Lyko Landscapes is the working name of an amateur photographer based in London.</h2>
          {ABOUT_LL.bio.slice(1).map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="about-grid" style={{ paddingBottom: 64 }}>
        <div className="about-section">
          <div className="label">Equipment</div>
          <ul>
            {ABOUT_LL.equipment.map((e) => (
              <li key={e.name}><span>{e.name}</span><span className="yr">{e.yr}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="about-section" style={{ marginTop: 0 }}>
            <div className="label">Exhibitions &amp; selections</div>
            <ul>
              {ABOUT_LL.exhibitions.map((e) => (
                <li key={e.name}><span>{e.name}</span><span className="yr">{e.yr}</span></li>
              ))}
            </ul>
          </div>
          <div className="about-section">
            <div className="label">Press</div>
            <ul>
              {ABOUT_LL.press.map((e) => (
                <li key={e.name}><span>{e.name}</span><span className="yr">{e.yr}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 32, paddingBottom: 96, borderTop: "1px solid var(--border)" }}>
        <Eyebrow label="Contact" />
        <div className="contact-grid">
          <div className="info">
            <div className="label">Email</div>
            <p><a href="mailto:hello@lykolandscapes.com">hello@lykolandscapes.com</a></p>
            <div style={{ marginTop: 28 }}>
              <div className="label">Studio</div>
              <p>By appointment only. London &middot; UK.</p>
            </div>
            <div style={{ marginTop: 28 }}>
              <div className="label">Representation</div>
              <p>The photographer is not currently represented by a gallery. All print sales are direct.</p>
            </div>
            <div style={{ marginTop: 28 }}>
              <div className="label">Instagram</div>
              <p><a href="https://www.instagram.com/lykolandscapes" target="_blank" rel="noopener noreferrer">@lykolandscapes</a></p>
            </div>
          </div>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="row">
              <div className="field"><label>Name</label><input required placeholder="Your name" /></div>
              <div className="field"><label>Email</label><input required type="email" placeholder="hello@" /></div>
            </div>
            <div className="field"><label>Subject</label><input placeholder="Print enquiry, exhibition, correspondence…" /></div>
            <div className="field"><label>Message</label><textarea rows={5} placeholder="Write here." /></div>
            <div className="actions">
              <button className="btn-ink" type="submit">
                {sent ? "Sent — thank you" : "Send enquiry"} <Icon name="arrow-right" size={12} />
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

// Contact route is just an alias for the About & Contact page now.
const Contact = About;

Object.assign(window, { Home, Galleries, Gallery, Journal, Projects, Prints, About, Contact });
