/* ============================================================
   Lyko Landscapes — app shell
   Hash-based routing: #home, #galleries, #gallery/colour, #journal,
   #projects, #prints, #prints/pr-01, #about, #contact
   ============================================================ */

const { useState, useEffect, useCallback } = React;

function parseHash() {
  const h = (window.location.hash || "#home").replace(/^#/, "");
  const [page, slug] = h.split("/");
  return { page: page || "home", slug: slug || null };
}
function setHash(r) {
  window.location.hash = r.slug ? `${r.page}/${r.slug}` : r.page;
}

function App() {
  const [route, setRoute] = useState(parseHash());
  const [manualTheme, setManualTheme] = useState(null); // user override
  const [lb, setLb] = useState({ photos: null, index: null });

  // listen to hash changes
  useEffect(() => {
    const f = () => { setRoute(parseHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  const go = useCallback((r) => setHash(r), []);

  // Unified theme: every page in the same colour mode.
  // Default to dark (the gallery mode) — the work judges better against ink.
  // The toggle still lets the user flip the whole site to light.
  const theme = manualTheme || "dark";
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const openLightbox = useCallback((photos, index) => setLb({ photos, index }), []);
  const closeLightbox = useCallback(() => setLb({ photos: null, index: null }), []);
  const prevLightbox = useCallback(() => setLb((s) => ({ ...s, index: (s.index - 1 + s.photos.length) % s.photos.length })), []);
  const nextLightbox = useCallback(() => setLb((s) => ({ ...s, index: (s.index + 1) % s.photos.length })), []);

  const overImage = route.page === "home";

  const PageEl = (() => {
    switch (route.page) {
      case "home":      return <Home go={go} openLightbox={openLightbox} />;
      case "galleries": return <Galleries go={go} />;
      case "gallery":   return <Gallery route={route} go={go} openLightbox={openLightbox} />;
      case "journal":   return <Journal go={go} />;
      case "projects":  return <Journal go={go} />;
      case "prints":    return <Prints go={go} />;
      case "about":     return <About />;
      case "contact":   return <About />;
      default:          return <Home go={go} openLightbox={openLightbox} />;
    }
  })();

  return (
    <div className="app" data-screen-label={`Lyko · ${route.page}${route.slug ? "/" + route.slug : ""}`}>
      <Nav
        route={route}
        go={go}
        theme={theme}
        setTheme={(t) => setManualTheme(t)}
        overImage={overImage}
      />
      <main className="app-main">{PageEl}</main>
      {route.page !== "home" && <Footer go={go} />}
      <Lightbox
        photos={lb.photos || []}
        index={lb.index}
        onClose={closeLightbox}
        onPrev={prevLightbox}
        onNext={nextLightbox}
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
