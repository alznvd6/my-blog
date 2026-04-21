import { useState, useEffect, useRef } from "react";

const POSTS = [
  {
    id: 1,
    slug: "first-light",
    title: "First Light",
    subtitle: "On beginning things — and why the blank page is a gift, not a threat.",
    date: "April 14, 2026",
    category: "Reflections",
    readTime: "4 min",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    excerpt:
      "There's a particular quality to beginnings. A hush before the first word, a held breath before the first step. I've learned to love that feeling instead of fearing it.",
    body: `There's a particular quality to beginnings. A hush before the first word, a held breath before the first step. I've learned to love that feeling instead of fearing it.

The blank page used to paralyze me. I'd sit at my desk, cursor blinking, watching minutes dissolve into the ambient noise of indecision. Every sentence I drafted felt like a commitment I wasn't ready to make. What if it was wrong? What if it was *less* than what I meant?

But somewhere along the way I understood something: the blank page doesn't ask you to be brilliant. It asks you to *begin*.

There's a Japanese concept — *shosin*, beginner's mind — that speaks to this. The expert sees one path. The beginner sees a hundred. Beginnings are where possibility lives before it narrows into the specific.

I wrote my first real sentence on a bus in Lisbon. I don't know why that particular morning, that particular light through salt-spotted windows. I just started writing, and didn't stop. What came out was imperfect and earnest and entirely mine.

That's the deal beginnings offer: not perfection, but *presence*.`,
  },
  {
    id: 2,
    slug: "the-hour-before-dawn",
    title: "The Hour Before Dawn",
    subtitle: "A wanderer's notes on waking before the world does.",
    date: "March 28, 2026",
    category: "Travel",
    readTime: "6 min",
    cover: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
    excerpt:
      "In every city I've visited, I've made a habit of setting an alarm for 5am. Not to be productive. Just to see what a city looks like before it puts its face on.",
    body: `In every city I've visited, I've made a habit of setting an alarm for 5am. Not to be productive. Just to see what a city looks like before it puts its face on.

Barcelona at that hour smells of sea and old stone. The Ramblas — usually a carnival of movement — becomes a long, quiet river of shadows. A lone man sweeps. A cat investigates a doorway. The city breathes differently.

Tokyo before dawn is another world entirely. The vending machines still glow. Someone is already running. The precision of the place seems more naked somehow, less curated. You see the infrastructure of order before its inhabitants animate it.

Marrakech. The medina stirs before light — the call to prayer pulling shapes from sleep, small fires starting, the scent of bread already in the air. The souks are like stage sets being assembled in real time.

I don't photograph these moments. That's a choice I've made deliberately. Some things need to be held only in memory, experienced without the mediation of a lens. The picture you take is never the thing you saw.

What the hour before dawn teaches, over and over, is that places have inner lives. They exist without us. We arrive, we inhabit, we depart. And the city continues its private rituals, indifferent and beautiful.`,
  },
  {
    id: 3,
    slug: "on-solitude",
    title: "On Solitude",
    subtitle: "Not loneliness. Not isolation. The other thing.",
    date: "March 11, 2026",
    category: "Reflections",
    readTime: "5 min",
    cover: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80",
    excerpt:
      "Solitude is not the absence of people. It's the presence of yourself. And that's a distinction worth sitting with.",
    body: `Solitude is not the absence of people. It's the presence of yourself. And that's a distinction worth sitting with.

I spent three weeks alone in a cabin in the mountains of western Norway. No wifi. Paperbacks and a woodstove. I'd planned it as a writing retreat but it became something else entirely — a confrontation with the texture of my own thoughts.

The first week was difficult. My mind, conditioned by the rhythm of notifications and conversation, kept reaching for stimulation that wasn't there. I found myself talking to the birds. Reading the same paragraph five times without absorbing it.

Then something shifted. By the tenth day, the silence stopped feeling like deprivation and started feeling like space. Ideas I'd been circling for months resolved themselves in the quiet. Old memories surfaced, examined themselves, and were filed away more gently than before.

There's a philosopher — Paul Tillich — who wrote that "loneliness expresses the pain of being alone, and solitude expresses the glory of being alone." That distinction lives in the body. Loneliness is contraction; solitude is expansion.

I came home different. Not dramatically. But the noise of the world after three weeks of stillness was audible in a new way — I could hear the machinery of distraction turning, could feel where it pulled at attention.

The cabin taught me that I am better company when I've first been alone.`,
  },
  {
    id: 4,
    slug: "learning-to-cook-in-oaxaca",
    title: "Learning to Cook in Oaxaca",
    subtitle: "A week of mole, maize, and understanding almost nothing.",
    date: "February 22, 2026",
    category: "Travel",
    readTime: "7 min",
    cover: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=1200&q=80",
    excerpt:
      "The instructor held up a dried chile negro and said something in Spanish I didn't understand. I nodded. She laughed. We understood each other completely.",
    body: `The instructor held up a dried chile negro and said something in Spanish I didn't understand. I nodded. She laughed. We understood each other completely.

I'd signed up for a week-long cooking course in Oaxaca on something between an impulse and a conviction. I can't explain it better than that. Something in me needed to learn to make mole from scratch — the complex, ancient, 30-ingredient kind that takes two days and makes your hands dark with chile for a week.

Doña Carmen ran the kitchen like a conductor. Patient, exacting, occasionally amused by my incompetence at grinding on the metate. My Spanish is functional but not kitchen-fluent. It didn't matter. She'd guide my hands. She'd taste and make a face — not unkind, just honest — and adjust the balance of spice and chocolate and time.

Oaxacan cuisine is old in a way that European cooking rarely is. The techniques trace back thousands of years. You're not just making food; you're enacting a memory.

By day four I could feel the architecture of the dish — how each ingredient served a purpose, how the chocolate didn't sweeten so much as *deepen*, how the dried chiles carried both heat and a kind of earthen grief.

I cried a little, tasting the finished mole on the last day. Partly the complexity of it, partly gratitude, partly the recognition that I'd been briefly taught something ancient by someone who trusted me to receive it.

I've made mole twice since returning home. It's never quite as good. That's fitting.`,
  },
];

const CATEGORIES = ["All", "Reflections", "Travel"];

function useTypingEffect(text, speed = 40, active = false) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!active) { setDisplayed(text); return; }
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, active]);
  return displayed;
}

export default function Blog() {
  const [page, setPage] = useState("home");
  const [activePost, setActivePost] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", subtitle: "", category: "Reflections", body: "" });
  const [posts, setPosts] = useState(POSTS);
  const [writingMode, setWritingMode] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filtered = activeCategory === "All" ? posts : posts.filter(p => p.category === activeCategory);

  const openPost = (post) => {
    setActivePost(post);
    setPage("post");
    window.scrollTo(0, 0);
  };

  const handlePublish = () => {
    if (!newPost.title || !newPost.body) return;
    const post = {
      id: posts.length + 1,
      slug: newPost.title.toLowerCase().replace(/\s+/g, "-"),
      title: newPost.title,
      subtitle: newPost.subtitle || "",
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      category: newPost.category,
      readTime: `${Math.ceil(newPost.body.split(" ").length / 200)} min`,
      cover: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80",
      excerpt: newPost.body.slice(0, 160) + "...",
      body: newPost.body,
    };
    setPosts([post, ...posts]);
    setNewPost({ title: "", subtitle: "", category: "Reflections", body: "" });
    setSaved(true);
    setTimeout(() => { setSaved(false); setPage("home"); }, 1500);
  };

  const styles = {
    root: {
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      background: "#f5f1eb",
      minHeight: "100vh",
      color: "#1a1612",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: scrolled ? "12px 40px" : "24px 40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      transition: "all 0.3s ease",
      background: scrolled ? "rgba(245,241,235,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(26,22,18,0.08)" : "none",
    },
    logo: {
      fontSize: "22px",
      fontWeight: 600,
      letterSpacing: "0.04em",
      color: "#1a1612",
      cursor: "pointer",
      fontStyle: "italic",
    },
    navLinks: {
      display: "flex",
      gap: "32px",
      alignItems: "center",
    },
    navLink: {
      fontSize: "13px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "#5a4e3f",
      cursor: "pointer",
      transition: "color 0.2s",
      background: "none",
      border: "none",
      fontFamily: "inherit",
      padding: 0,
    },
    writeBtn: {
      fontSize: "12px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "#f5f1eb",
      background: "#1a1612",
      border: "none",
      padding: "10px 22px",
      cursor: "pointer",
      fontFamily: "inherit",
      transition: "background 0.2s",
    },
    hero: {
      paddingTop: "160px",
      paddingBottom: "80px",
      paddingLeft: "40px",
      paddingRight: "40px",
      maxWidth: "900px",
      margin: "0 auto",
    },
    heroEyebrow: {
      fontSize: "11px",
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: "#8b7355",
      marginBottom: "24px",
    },
    heroTitle: {
      fontSize: "clamp(52px, 8vw, 96px)",
      fontWeight: 300,
      lineHeight: 1.0,
      letterSpacing: "-0.02em",
      color: "#1a1612",
      marginBottom: "32px",
      fontStyle: "italic",
    },
    heroDesc: {
      fontSize: "18px",
      lineHeight: 1.7,
      color: "#5a4e3f",
      maxWidth: "520px",
      fontWeight: 300,
    },
    divider: {
      height: "1px",
      background: "linear-gradient(90deg, #c4a882 0%, transparent 100%)",
      margin: "0 40px",
    },
    categoryBar: {
      display: "flex",
      gap: "0",
      padding: "40px 40px 0",
      borderBottom: "1px solid rgba(26,22,18,0.1)",
    },
    categoryBtn: (active) => ({
      fontSize: "12px",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: active ? "#1a1612" : "#8b7355",
      background: "none",
      border: "none",
      borderBottom: active ? "2px solid #1a1612" : "2px solid transparent",
      padding: "12px 24px 12px 0",
      cursor: "pointer",
      fontFamily: "inherit",
      marginBottom: "-1px",
      transition: "all 0.2s",
    }),
    grid: {
      padding: "60px 40px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    featuredPost: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "60px",
      marginBottom: "80px",
      alignItems: "center",
    },
    featuredImg: {
      width: "100%",
      aspectRatio: "4/3",
      objectFit: "cover",
      cursor: "pointer",
      transition: "transform 0.4s ease",
      display: "block",
    },
    featuredContent: {
      paddingRight: "20px",
    },
    postTag: {
      fontSize: "10px",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "#8b7355",
      marginBottom: "16px",
    },
    featuredTitle: {
      fontSize: "clamp(28px, 3vw, 40px)",
      fontWeight: 400,
      lineHeight: 1.15,
      letterSpacing: "-0.01em",
      color: "#1a1612",
      marginBottom: "16px",
      cursor: "pointer",
      fontStyle: "italic",
      transition: "color 0.2s",
    },
    postSubtitle: {
      fontSize: "16px",
      lineHeight: 1.6,
      color: "#5a4e3f",
      marginBottom: "24px",
      fontWeight: 300,
    },
    postMeta: {
      fontSize: "11px",
      letterSpacing: "0.1em",
      color: "#8b7355",
      textTransform: "uppercase",
    },
    postsRow: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "40px",
    },
    postCard: {
      cursor: "pointer",
    },
    postCardImg: {
      width: "100%",
      aspectRatio: "3/2",
      objectFit: "cover",
      marginBottom: "20px",
      transition: "transform 0.4s ease",
      display: "block",
    },
    postCardTitle: {
      fontSize: "22px",
      fontWeight: 400,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
      marginBottom: "10px",
      fontStyle: "italic",
      color: "#1a1612",
    },
    // Post page
    postHero: {
      paddingTop: "120px",
      paddingBottom: "0",
      maxWidth: "760px",
      margin: "0 auto",
      padding: "120px 40px 0",
    },
    postHeroImg: {
      width: "100%",
      maxWidth: "900px",
      margin: "40px auto 0",
      display: "block",
      aspectRatio: "16/7",
      objectFit: "cover",
    },
    postBody: {
      maxWidth: "640px",
      margin: "0 auto",
      padding: "60px 40px 120px",
    },
    bodyText: {
      fontSize: "19px",
      lineHeight: 1.85,
      color: "#2a2018",
      fontWeight: 300,
      whiteSpace: "pre-line",
    },
    backBtn: {
      fontSize: "12px",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "#8b7355",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontFamily: "inherit",
      padding: "0",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    // Write page
    writePage: {
      maxWidth: "760px",
      margin: "0 auto",
      padding: "120px 40px 80px",
    },
    writeTitle: {
      fontSize: "13px",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "#8b7355",
      marginBottom: "48px",
    },
    writeInput: {
      width: "100%",
      background: "none",
      border: "none",
      borderBottom: "1px solid rgba(26,22,18,0.15)",
      padding: "12px 0",
      fontSize: "42px",
      fontFamily: "inherit",
      fontStyle: "italic",
      fontWeight: 300,
      color: "#1a1612",
      outline: "none",
      marginBottom: "24px",
      letterSpacing: "-0.01em",
    },
    writeSubInput: {
      width: "100%",
      background: "none",
      border: "none",
      borderBottom: "1px solid rgba(26,22,18,0.1)",
      padding: "12px 0",
      fontSize: "20px",
      fontFamily: "inherit",
      fontWeight: 300,
      color: "#5a4e3f",
      outline: "none",
      marginBottom: "32px",
    },
    writeSelect: {
      background: "none",
      border: "1px solid rgba(26,22,18,0.2)",
      padding: "8px 16px",
      fontSize: "12px",
      fontFamily: "inherit",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "#5a4e3f",
      outline: "none",
      cursor: "pointer",
      marginBottom: "40px",
    },
    writeTextarea: {
      width: "100%",
      background: "none",
      border: "none",
      borderTop: "1px solid rgba(26,22,18,0.1)",
      padding: "32px 0",
      fontSize: "19px",
      fontFamily: "inherit",
      fontWeight: 300,
      color: "#2a2018",
      outline: "none",
      lineHeight: 1.85,
      resize: "none",
      minHeight: "400px",
    },
    publishBtn: {
      fontSize: "12px",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "#f5f1eb",
      background: "#1a1612",
      border: "none",
      padding: "14px 32px",
      cursor: "pointer",
      fontFamily: "inherit",
      marginTop: "32px",
    },
    footer: {
      borderTop: "1px solid rgba(26,22,18,0.1)",
      padding: "60px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    footerLogo: {
      fontSize: "20px",
      fontStyle: "italic",
      fontWeight: 300,
      color: "#8b7355",
    },
    footerNote: {
      fontSize: "12px",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "#b8a898",
    },
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&display=swap" rel="stylesheet" />
      <div style={styles.root}>
        {/* NAV */}
        <nav style={styles.nav}>
          <div style={styles.logo} onClick={() => setPage("home")}>Margin Notes</div>
          <div style={styles.navLinks}>
            <button style={styles.navLink} onClick={() => { setPage("home"); setActiveCategory("All"); }}>All Posts</button>
            <button style={styles.navLink} onClick={() => { setPage("home"); setActiveCategory("Reflections"); }}>Reflections</button>
            <button style={styles.navLink} onClick={() => { setPage("home"); setActiveCategory("Travel"); }}>Travel</button>
            <button style={styles.writeBtn} onClick={() => setPage("write")}>Write +</button>
          </div>
        </nav>

        {/* HOME */}
        {page === "home" && (
          <>
            <div style={styles.hero}>
              <div style={styles.heroEyebrow}>Personal Journal & Essays</div>
              <h1 style={styles.heroTitle}>Writing at<br />the edge of<br />thought.</h1>
              <p style={styles.heroDesc}>
                A collection of essays, travel notes, and reflections on what it means to pay attention to your own life.
              </p>
            </div>
            <div style={styles.divider} />
            <div style={{ padding: "0 40px" }}>
              <div style={styles.categoryBar}>
                {CATEGORIES.map(c => (
                  <button key={c} style={styles.categoryBtn(activeCategory === c)} onClick={() => setActiveCategory(c)}>{c}</button>
                ))}
              </div>
            </div>
            <div style={styles.grid}>
              {filtered.length > 0 && (
                <div style={styles.featuredPost}>
                  <div style={{ overflow: "hidden" }}>
                    <img
                      src={filtered[0].cover}
                      alt={filtered[0].title}
                      style={styles.featuredImg}
                      onClick={() => openPost(filtered[0])}
                      onMouseEnter={e => e.target.style.transform = "scale(1.03)"}
                      onMouseLeave={e => e.target.style.transform = "scale(1)"}
                    />
                  </div>
                  <div style={styles.featuredContent}>
                    <div style={styles.postTag}>{filtered[0].category} · {filtered[0].readTime} read</div>
                    <h2
                      style={styles.featuredTitle}
                      onClick={() => openPost(filtered[0])}
                      onMouseEnter={e => e.target.style.color = "#8b7355"}
                      onMouseLeave={e => e.target.style.color = "#1a1612"}
                    >
                      {filtered[0].title}
                    </h2>
                    <p style={styles.postSubtitle}>{filtered[0].subtitle}</p>
                    <p style={styles.postMeta}>{filtered[0].date}</p>
                  </div>
                </div>
              )}
              {filtered.length > 1 && (
                <div style={styles.postsRow}>
                  {filtered.slice(1).map(post => (
                    <div key={post.id} style={styles.postCard} onClick={() => openPost(post)}>
                      <div style={{ overflow: "hidden" }}>
                        <img
                          src={post.cover}
                          alt={post.title}
                          style={styles.postCardImg}
                          onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
                          onMouseLeave={e => e.target.style.transform = "scale(1)"}
                        />
                      </div>
                      <div style={styles.postTag}>{post.category} · {post.readTime} read</div>
                      <h3 style={styles.postCardTitle}>{post.title}</h3>
                      <p style={{ fontSize: "14px", color: "#5a4e3f", lineHeight: 1.6, fontWeight: 300 }}>{post.subtitle}</p>
                      <p style={{ ...styles.postMeta, marginTop: "12px" }}>{post.date}</p>
                    </div>
                  ))}
                </div>
              )}
              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "80px 0", color: "#8b7355", fontStyle: "italic", fontSize: "20px" }}>
                  No posts in this category yet.
                </div>
              )}
            </div>
          </>
        )}

        {/* POST PAGE */}
        {page === "post" && activePost && (
          <>
            <div style={styles.postHero}>
              <button style={styles.backBtn} onClick={() => setPage("home")}>← Back</button>
              <div style={{ ...styles.postTag, marginTop: "32px" }}>{activePost.category} · {activePost.readTime} read · {activePost.date}</div>
              <h1 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 300, fontStyle: "italic", lineHeight: 1.1, letterSpacing: "-0.02em", margin: "16px 0 20px", color: "#1a1612" }}>
                {activePost.title}
              </h1>
              <p style={{ fontSize: "20px", color: "#5a4e3f", fontWeight: 300, lineHeight: 1.5 }}>{activePost.subtitle}</p>
            </div>
            <img src={activePost.cover} alt={activePost.title} style={styles.postHeroImg} />
            <div style={styles.postBody}>
              <p style={styles.bodyText}>{activePost.body}</p>
            </div>
            <div style={{ ...styles.divider, margin: "0 40px 80px" }} />
          </>
        )}

        {/* WRITE PAGE */}
        {page === "write" && (
          <div style={styles.writePage}>
            <div style={styles.writeTitle}>New Entry</div>
            <input
              style={styles.writeInput}
              placeholder="Title"
              value={newPost.title}
              onChange={e => setNewPost({ ...newPost, title: e.target.value })}
            />
            <input
              style={styles.writeSubInput}
              placeholder="Subtitle or tagline (optional)"
              value={newPost.subtitle}
              onChange={e => setNewPost({ ...newPost, subtitle: e.target.value })}
            />
            <select
              style={styles.writeSelect}
              value={newPost.category}
              onChange={e => setNewPost({ ...newPost, category: e.target.value })}
            >
              <option>Reflections</option>
              <option>Travel</option>
            </select>
            <textarea
              style={styles.writeTextarea}
              placeholder="Begin writing here…"
              value={newPost.body}
              onChange={e => setNewPost({ ...newPost, body: e.target.value })}
            />
            <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <button style={styles.publishBtn} onClick={handlePublish}>
                {saved ? "Published ✓" : "Publish"}
              </button>
              <button
                style={{ ...styles.backBtn, marginTop: "32px" }}
                onClick={() => setPage("home")}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <footer style={styles.footer}>
          <div style={styles.footerLogo}>Margin Notes</div>
          <div style={styles.footerNote}>Essays on attention & experience</div>
        </footer>
      </div>
    </>
  );
}
