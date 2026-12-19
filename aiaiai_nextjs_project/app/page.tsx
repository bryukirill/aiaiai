import { ArrowDownRight, ArrowRight, ArrowUpRight, Orbit, Sparkles } from "lucide-react";

const stories = [
  {
    category: "AI & RESEARCH",
    date: "DEC 18, 2026",
    title: "The next interface won’t look like an interface",
    description: "AI is changing how we interact with software — from navigating menus to simply expressing intent.",
    read: "6 MIN READ",
    number: "01",
  },
  {
    category: "BUILDING",
    date: "DEC 16, 2026",
    title: "Small teams, enormous leverage",
    description: "A new generation of tools is giving independent builders capabilities once reserved for entire departments.",
    read: "4 MIN READ",
    number: "02",
  },
  {
    category: "THE FUTURE",
    date: "DEC 12, 2026",
    title: "What happens when software can use software?",
    description: "Agents are moving beyond chat. The interesting question is what we choose to delegate.",
    read: "8 MIN READ",
    number: "03",
  },
];

const topics = ["Artificial intelligence", "Software & products", "Startups", "The future"];

export default function Home() {
  return (
    <main>
      <div className="topline">
        <span>INDEPENDENT TECHNOLOGY JOURNAL</span>
        <span className="topline-right"><span className="live-dot" /> EDITION 001 <span className="topline-year">/ 2026</span></span>
      </div>

      <header className="nav">
        <a className="brand" href="#" aria-label="aiaiai home">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>aiaiai</span>
        </a>
        <nav>
          <a href="#latest">Stories</a>
          <a href="#about">About</a>
          <a href="#topics">Topics</a>
        </nav>
        <a className="nav-cta" href="mailto:hello@aiaiai.example">Get in touch <ArrowUpRight size={14} /></a>
      </header>

      <section className="hero">
        <div className="hero-kicker"><Sparkles size={14} /> TECHNOLOGY, WITHOUT THE NOISE</div>
        <h1>Intelligence,<br /><em>amplified.</em></h1>
        <div className="hero-bottom">
          <p className="hero-copy">Ideas shaping the next era of technology.<br />AI, software, and the people building tomorrow.</p>
          <a href="#latest" className="circle-link" aria-label="Explore stories"><ArrowDownRight size={22} /></a>
        </div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>THE SIGNAL</span></div>
      </section>

      <section className="ticker" aria-label="Topics">
        <div>THINK CLEARER <b>✳</b> BUILD WHAT MATTERS <b>✳</b> LOOK AHEAD <b>✳</b> THINK CLEARER <b>✳</b> BUILD WHAT MATTERS <b>✳</b></div>
      </section>

      <section className="latest section" id="latest">
        <div className="section-head">
          <div><span className="eyebrow">01 / THE JOURNAL</span><h2>Latest <em>signals.</em></h2></div>
          <span className="section-note">THOUGHTFUL PERSPECTIVES<br />ON A CHANGING WORLD</span>
        </div>
        <div className="featured">
          <div className="featured-visual">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-core"><Orbit size={42} strokeWidth={1} /></div>
            <span className="visual-label">FIG. 001 — HUMAN × MACHINE</span>
            <span className="visual-coordinate">50° 06' N<br />08° 41' E</span>
          </div>
          <div className="featured-content">
            <div className="story-meta"><span>FEATURED / AI & RESEARCH</span><span>DEC 19, 2026</span></div>
            <h3>We are entering the age of <em>co-intelligence.</em></h3>
            <p>The most interesting future of AI may not be about machines replacing human thinking — but expanding what people can imagine, create, and achieve.</p>
            <a className="read-link" href="mailto:hello@aiaiai.example?subject=Featured%20story">Explore the idea <ArrowUpRight size={16} /></a>
          </div>
        </div>

        <div className="story-list">
          {stories.map((story) => (
            <article className="story-row" key={story.number}>
              <span className="story-number">{story.number}</span>
              <div className="story-main">
                <div className="story-meta"><span>{story.category}</span><span>{story.date}</span></div>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
              </div>
              <div className="story-end"><span>{story.read}</span><ArrowUpRight size={19} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto section" id="about">
        <span className="eyebrow">02 / WHY AIAIAI</span>
        <div className="manifesto-grid">
          <h2>Less noise.<br /><em>More signal.</em></h2>
          <div className="manifesto-copy">
            <p className="manifesto-lead">Technology moves fast. Understanding should move deeper.</p>
            <p>aiaiai is an independent publication exploring the ideas, tools, and people shaping our technological future. Curious, critical, and always looking beyond the headline.</p>
            <a className="read-link" href="mailto:hello@aiaiai.example">Our point of view <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="topics section" id="topics">
        <div className="section-head">
          <div><span className="eyebrow">03 / AREAS OF FOCUS</span><h2>Explore the <em>frontier.</em></h2></div>
        </div>
        <div className="topic-grid">
          {topics.map((topic, i) => <div className="topic" key={topic}><span>0{i + 1}</span><h3>{topic}</h3><ArrowUpRight size={18} /></div>)}
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <a className="brand footer-brand" href="#"><span className="brand-mark"><i /><i /><i /></span><span>aiaiai</span></a>
          <p>Stay curious.<br /><em>Stay ahead.</em></p>
          <a className="footer-mail" href="mailto:hello@aiaiai.example">Say hello <ArrowUpRight size={16} /></a>
        </div>
        <div className="footer-bottom"><span>© 2026 AIAIAI. INDEPENDENT BY DESIGN.</span><span>MADE FOR THE CURIOUS <span className="footer-star">✳</span></span></div>
      </footer>
    </main>
  );
}
