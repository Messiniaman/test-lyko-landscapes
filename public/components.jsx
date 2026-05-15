/* ============================================================
   Lyko Landscapes — shared components
   Loaded as type="text/babel". Exposes globals on window.
   ============================================================ */

const { useState, useEffect, useRef, useCallback } = React;

/* ---------- Icon (inline Lucide-style SVG) ---------- */
function Icon({ name, size = 18, ...rest }) {
  const paths = {
    x:            <path d="M18 6L6 18M6 6l12 12" />,
    "chevron-left":  <path d="M15 18l-6-6 6-6" />,
    "chevron-right": <path d="M9 6l6 6-6 6" />,
    "arrow-right":   <><path d="M5 12h14" /><path d="M13 5l7 7-7 7" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />,
    "layout-grid": <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
    camera: <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></>,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></>,
  };
  return (
    <span className="ico" style={{ fontSize: size, lineHeight: 0 }} {...rest}>
      <svg viewBox="0 0 24 24" width={size} height={size}>{paths[name] || null}</svg>
    </span>
  );
}

/* ---------- Top nav ---------- */
function Nav({ route, go, theme, setTheme, overImage }) {
  const [open, setOpen] = useState(false);
  const items = [
    { key: "galleries", label: "Galleries" },
    { key: "journal",   label: "Journal and Projects" },
    { key: "prints",    label: "Prints" },
    { key: "about",     label: "About and Contact" },
  ];
  const isActive = (k) =>
    route.page === k ||
    (k === "galleries" && route.page === "gallery") ||
    (k === "journal" && route.page === "projects") ||
    (k === "about" && route.page === "contact");

  const ContentInside = (
    <>
      <a className="mark" onClick={() => go({ page: "home" })}>Lyko Landscapes</a>
      <div className="right">
        <ul className={open ? "open" : ""}>
          {items.map((it) => (
            <li key={it.key} className={isActive(it.key) ? "active" : ""}>
              <a onClick={() => { go({ page: it.key }); setOpen(false); }}>{it.label}</a>
            </li>
          ))}
        </ul>
        <button className="nav-menu-btn" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <a
          className="nav-ig"
          href="https://www.instagram.com/lykolandscapes"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
        >
          <Icon name="instagram" size={16} />
        </a>
        <button
          className="theme-toggle"
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
        </button>
      </div>
    </>
  );

  if (overImage) {
    return <nav className="nav over-image">{ContentInside}</nav>;
  }
  return (
    <div className="container">
      <nav className="nav">{ContentInside}</nav>
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <span className="left">
            <span>© Lyko Landscapes · 2026</span>
            <span style={{ opacity: 0.5 }}>·</span>
            <a onClick={() => go({ page: "contact" })} style={{ cursor: "pointer", color: "inherit" }}>hello@lykolandscapes.com</a>
          </span>
          <span className="right" style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <a
              href="https://www.instagram.com/lykolandscapes"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit", display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}
            >
              <Icon name="instagram" size={14} />
              <span>@lykolandscapes</span>
            </a>
            <span style={{ opacity: 0.5 }}>·</span>
            <span>All photographs © the photographer.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Photo card ---------- */
function PhotoCard({ photo, onClick }) {
  const ratio = photo.ratio || "3/2";
  return (
    <div className="photo-card" onClick={onClick}>
      <div className="frame" style={{ aspectRatio: ratio.replace("/", " / ") }}>
        <div className="img" style={{ backgroundImage: `url("${photo.src}")` }} />
      </div>
      <span className="title">{photo.title}</span>
      <span className="meta">{photo.place?.toUpperCase()}{photo.year ? ` · ${photo.year}` : ""}</span>
    </div>
  );
}

/* ---------- Lightbox ---------- */
function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const open = index != null;

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose, onPrev, onNext]);

  const photo = open ? photos[index] : null;
  return (
    <div className={`lightbox ${open ? "open" : ""}`} onClick={onClose}>
      {photo && (
        <>
          <div className="stage" onClick={(e) => e.stopPropagation()}>
            <div className="photo" style={{ backgroundImage: `url("${photo.src}")` }} />
          </div>
          <button className="close" onClick={onClose} aria-label="Close">
            <Icon name="x" size={18} />
          </button>
          <button className="arr prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous">
            <Icon name="chevron-left" size={28} />
          </button>
          <button className="arr next" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next">
            <Icon name="chevron-right" size={28} />
          </button>
          <div className="meta">
            <span className="title">{photo.title}.</span>
            <span className="exif">{photo.place?.toUpperCase()} · {photo.exif}</span>
          </div>
          <span className="count">{String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
        </>
      )}
    </div>
  );
}

/* ---------- Eyebrow row (numbered section label) ---------- */
function Eyebrow({ num, label }) {
  return (
    <div className="eyebrow-row">
      {num ? <span className="num">{num}</span> : null}
      <span className="line" />
      <span className="label">{label}</span>
    </div>
  );
}

Object.assign(window, { Icon, Nav, Footer, PhotoCard, Lightbox, Eyebrow });
