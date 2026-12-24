import Chars from "@/components/Chars";
import CopyEmail from "@/components/CopyEmail";
import Motion from "@/components/Motion";
import Scene from "@/components/Scene";
import ThemeToggle from "@/components/ThemeToggle";
import { AcademyArt, OlosArt, RepoArt, ResortArt, SoSafeArt } from "@/components/Art";

const EMAIL = "ladayodeji@gmail.com";

const marquee = ["React", "Next.js", "TypeScript", "Solana", "Anchor", "Rust", "Figma to code", "Tailwind"];

const spec = [
  { h: "Frontend", tools: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Framer Motion, HTML5 and CSS3", lvl: ["Daily", " · production"] },
  { h: "Design handoff", tools: "Figma designs turned into responsive, pixel-checked interfaces", lvl: ["Daily", " · production"] },
  { h: "Web3", tools: "Solana, Anchor, Rust, Wallet Adapter, web3.js and @solana/kit", lvl: ["Trained", " · building now"] },
  { h: "Backend", tools: "Node.js, Express, Laravel, MySQL and MongoDB", lvl: ["Working", " knowledge"] },
  { h: "Quality", tools: "Clear bug reports with steps, expected and actual results and screenshots (uTest training)", lvl: ["Trained", ""] },
  { h: "Tooling", tools: "Git, GitHub and Vercel", lvl: ["Daily", ""] },
];

const record = [
  { t: "2018 – 2024", h: "B.Tech, Industrial and Production Engineering", p: "Federal University of Technology, Akure. CGPA 4.12, Second Class Upper." },
  { t: "2023", h: "First team product", p: "Built the React and Tailwind CSS interface of a hospital patient and drug records app." },
  { t: "Q3 2025", h: "Turbin3 Builders Cohort", p: "Six-week live Solana development cohort. Wrote programs in Rust and Anchor. Certificate awarded." },
  { t: "Oct – Nov 2025", h: "Ackee Blockchain School of Solana", p: "Season 8. Solana program development and security, including common vulnerabilities and audit practice." },
  { t: "Sep 2026 → now", h: "Frontend developer at Olos Gaming", p: "Building the player-facing interface of a staked 1v1 gaming platform." },
];

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="btn mag" href={href} target="_blank" rel="noopener noreferrer" data-cursor="Open">
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <div className="reg tl" /><div className="reg tr" /><div className="reg bl" /><div className="reg br" />
      <aside className="ruler" aria-hidden="true">
        <div className="ruler-mark" id="rulerMark"><i /><b id="rulerRead">Y 0000</b></div>
      </aside>
      <div className="cursor" id="cursor" aria-hidden="true"><span id="cursorLabel" /></div>

      <header className="nav">
        <a className="mark mag hero-anim" href="#top" aria-label="Back to top">AL</a>
        <div className="nav-right">
          <p className="status hero-anim"><span className="dot" /><span><span className="long">Open to </span>remote roles</span></p>
          <ThemeToggle />
        </div>
      </header>

      <Scene />

      <main id="top">
        {/* sheet 1 */}
        <section className="sheet hero" data-sheet>
          <div className="sheet-tag"><span>Sheet <b>1</b> / 5</span><span>Index</span></div>
          <p className="eyebrow hero-anim"><em>Frontend &amp; Web3 engineer</em> · West Africa</p>
          <div className="hero-main">
            <h1 className="name" id="name" aria-label="Ayodeji Lad-Durojaiye">
              <span className="l"><Chars text="Ayodeji" /></span>
              <span className="l"><Chars text="Lad-Durojaiye" /></span>
            </h1>
            <p className="lede hero-anim">
              I build React and Next.js interfaces for real clients and write Solana programs in Rust and Anchor. Right now I&apos;m shipping the frontend for Olos, a Web3 gaming startup.
            </p>
          </div>
          <div className="hero-bottom">
            <div className="cta hero-anim">
              <a className="btn primary mag" href="#work" data-cursor="Go">See the work</a>
              <a className="btn mag" href="#contact" data-cursor="Go">Get in touch</a>
              <span className="cue" aria-hidden="true"><i />Scroll</span>
            </div>
            <div className="titleblock hero-anim" aria-label="Drawing details">
              <div><small>Drawn by</small>A. Lad-Durojaiye</div>
              <div><small>Based</small>West Africa · GMT+1</div>
              <div><small>Local time</small><span className="clock">--:--:--</span></div>
              <div><small>Revision</small>Dec 2026</div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="skew" id="skew">
            <div className="mq">
              {[0, 1].flatMap((n) =>
                marquee.map((w, i) => (
                  <span key={`${n}-${w}`} className={w === "TypeScript" || w === "Rust" ? "o" : undefined}>{w}</span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* sheet 2 */}
        <section className="sheet work" id="work" data-sheet>
          <div className="sheet-tag"><span>Sheet <b>2</b> / 5</span><span>Work</span></div>
          <div className="work-head">
            <h2 className="title">Selected work</h2>
            <p>Four sites for real clients, and a GitHub full of Solana practice. Each one started as a real brief.</p>
          </div>
          <div className="track" id="track">
            <article className="panel">
              <div className="art"><OlosArt /></div>
              <div className="body">
                <div className="meta"><span>Web3 gaming</span><b>Sep 2026 → now</b></div>
                <h3>Olos Gaming</h3>
                <p>Skill-based 1v1 games where players stake tokens and take the pot. The product has free practice play, staked matches, leaderboards and a growing game library. I&apos;m the frontend developer.</p>
                <Tags items={["Next.js", "TypeScript", "Web3"]} />
                <div className="links"><Ext href="https://olosgamimg.netlify.app/">Live site ↗</Ext></div>
              </div>
            </article>

            <article className="panel">
              <div className="art"><SoSafeArt /></div>
              <div className="body">
                <div className="meta"><span>Government</span><b>Ogun State</b></div>
                <h3>So-Safe Corps</h3>
                <p>I built the frontend prototype that became the foundation of the agency&apos;s official website. The prototype is still online next to the live government site.</p>
                <Tags items={["TypeScript", "Responsive UI"]} />
                <div className="links">
                  <Ext href="https://sosafecorps.og.gov.ng/">Official site ↗</Ext>
                  <Ext href="https://so-safe.vercel.app/">Prototype ↗</Ext>
                </div>
              </div>
            </article>

            <article className="panel">
              <div className="art"><ResortArt /></div>
              <div className="body">
                <div className="meta"><span>Hospitality</span><b>Ogun State</b></div>
                <h3>Agroterra Resort</h3>
                <p>A responsive multi-page site for a farm resort: reservations, a golf course, a sport academy, an in-house radio station, a blog and contact pages, all under one roof.</p>
                <Tags items={["Next.js", "TypeScript", "Blog"]} />
                <div className="links"><Ext href="https://agroproject2.vercel.app/">Live site ↗</Ext></div>
              </div>
            </article>

            <article className="panel">
              <div className="art"><AcademyArt /></div>
              <div className="body">
                <div className="meta"><span>Sports</span><b>Ogun State</b></div>
                <h3>Agroterra Sport Academy</h3>
                <p>A site for a youth sports academy covering camps and events with dates and age groups, training programs, facilities and lodging, plus an enquiry flow for parents.</p>
                <Tags items={["Next.js", "TypeScript", "Event listings"]} />
                <div className="links"><Ext href="https://agroterra-sport-academy.vercel.app/">Live site ↗</Ext></div>
              </div>
            </article>

            <article className="panel">
              <div className="art"><RepoArt /></div>
              <div className="body">
                <div className="meta"><span>Open source and practice</span><b>GitHub</b></div>
                <h3>More on GitHub</h3>
                <p>A React and Tailwind hospital records app from 2023, Solana exercises from Turbin3 in Rust and TypeScript, and a Solana capstone that is still in progress.</p>
                <Tags items={["React", "Rust", "Anchor"]} />
                <div className="links"><Ext href="https://github.com/MrLad01">github.com/MrLad01 ↗</Ext></div>
              </div>
            </article>
            <div className="track-end" aria-hidden="true" />
          </div>
          <div className="work-progress" aria-hidden="true"><i id="workBar" /></div>
        </section>

        {/* sheet 3 */}
        <section className="sheet spec-sheet" id="spec" data-sheet>
          <div className="sheet-tag"><span>Sheet <b>3</b> / 5</span><span>Spec</span></div>
          <div className="spec-wrap">
            <div className="reveal">
              <p className="eyebrow"><em>Bill of materials</em></p>
              <h2 className="title">What I build with</h2>
            </div>
            <ul className="spec">
              {spec.map((s) => (
                <li className="reveal" key={s.h}>
                  <h3>{s.h}</h3>
                  <p className="tools">{s.tools}</p>
                  <p className="lvl"><b>{s.lvl[0]}</b>{s.lvl[1]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* sheet 4 */}
        <section className="sheet record" id="record" data-sheet>
          <div className="sheet-tag"><span>Sheet <b>4</b> / 5</span><span>Record</span></div>
          <div className="record-wrap">
            <div className="reveal">
              <p className="eyebrow"><em>Revision history</em></p>
              <h2 className="title">From factory floors to ledgers</h2>
            </div>
            <p className="reveal" style={{ margin: 0, maxWidth: "32rem" }}>
              I trained as an industrial and production engineer, so I think about process, precision and throughput. I now apply that to interfaces and onchain programs.
            </p>
            <ol className="timeline" id="timeline">
              <span className="fill" id="tlFill" aria-hidden="true" />
              {record.map((r) => (
                <li key={r.t}>
                  <time>{r.t}</time>
                  <div><h3>{r.h}</h3><p>{r.p}</p></div>
                </li>
              ))}
            </ol>
            <p className="note reveal">Also: freeCodeCamp Responsive Web Design and JavaScript Algorithms and Data Structures</p>
          </div>
        </section>

        {/* sheet 5 */}
        <section className="sheet contact" id="contact" data-sheet>
          <div className="sheet-tag"><span>Sheet <b>5</b> / 5</span><span>Contact</span></div>
          <h2 className="big" id="big" aria-label="Let's build">
            <span className="l"><Chars text="Let's" /></span>
            <span className="l"><Chars text="build" /></span>
          </h2>
          <div>
            <div className="contact-grid reveal">
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <p>I&apos;m open to remote and international frontend and Web3 frontend roles. Send me the brief and I&apos;ll reply within a day.</p>
                <CopyEmail email={EMAIL} />
              </div>
              <div className="rows">
                <a href="https://github.com/MrLad01" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/ayodeji-lad-a5b797247/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <span>+234 703 653 6705</span>
              </div>
            </div>
            <div className="foot"><span>© 2026 Ayodeji Lad-Durojaiye</span><span>West Africa · <span className="clock">--:--:--</span> WAT</span></div>
          </div>
        </section>
      </main>

      <Motion />
    </>
  );
}
