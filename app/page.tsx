import Link from "next/link";
import { JsonLd, videoNode } from "@/components/JsonLd";
import { YouTube } from "@/components/YouTube";
import writing from "@/content/writing.json";
import { BRANDS, SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...videoNode() }} />

      {/* Hero: the master logo, big */}
      <section className="hero">
        <div className="frame hero-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-logo" src="/family/munyao-logo-color.svg" alt="Munyao" width={376} height={494} fetchPriority="high" />
          <div className="hero-text">
            <p className="kicker">Charlottesville, Virginia · Wamunyu, Kenya</p>
            <h1>Zikki Munyao</h1>
            <p className="hero-line">Follow your excitement.</p>
            <p className="lead">
              I&rsquo;m an artist and a founder. I paint, I make videos with my son, and I build companies that do some good. This is the
              home for all of it. If you have an idea you keep putting off, I hope something here gets you moving.
            </p>
            <div className="actions">
              <a className="btn" href="#video">Watch my story</a>
              <a className="btn btn-ghost" href="#family">See what I&rsquo;m building</a>
            </div>
          </div>
        </div>
      </section>

      {/* The centrepiece video */}
      <section className="section" id="video">
        <div className="frame">
          <p className="kicker">Start here</p>
          <h2>Turning your vision into action</h2>
          <p className="lead narrow">What I did after getting laid off.</p>
          <YouTube id={SITE.video.id} title={SITE.video.title} />
        </div>
      </section>

      {/* The family of brands */}
      <section className="section band" id="family">
        <div className="frame">
          <p className="kicker">The family</p>
          <h2>One person, many projects</h2>
          <p className="lead narrow">Each one stands on its own. Together they tell one story: ideas turned into action.</p>
          <ul className="cards">
            {BRANDS.map((b) => (
              <li key={b.id} className="card" style={{ ["--accent" as string]: b.accent }}>
                {b.logo && (
                  <div className="card-logo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.logo.src} alt="" width={b.logo.w} height={b.logo.h} />
                  </div>
                )}
                <p className="card-line">{b.line}</p>
                <h3>{b.name}</h3>
                <p>{b.text}</p>
                {b.url ? (
                  <a className="card-link" href={b.url}>
                    {b.cta} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <span className="card-link muted">{b.cta}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Golf */}
      <section className="section" id="golf">
        <div className="frame split">
          <div>
            <p className="kicker">Golf for a good cause</p>
            <h2>The Just Help Africa golf tournament</h2>
            <p>
              Our first annual tournament teed off on October 28, 2024 at The Club at Glenmore in Charlottesville. Teams played
              captain&rsquo;s choice, and every round helped children in sub-Saharan Africa.
            </p>
            <p className="muted">More photos from the day are coming soon.</p>
            <a className="btn btn-ghost" href="https://www.justhelpafrica.org">Visit Just Help Africa</a>
          </div>
          <div className="golf-photos">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/just-help-first-golf-tournament-cover.jpg" alt="Flyer for the Just Help Africa first annual golf tournament, October 28, 2024" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section band" id="story">
        <div className="frame split">
          <div>
            <p className="kicker">The story</p>
            <h2>A life lived on purpose</h2>
          </div>
          <div className="prose">
            <p>
              From Nairobi to Charlottesville. Zikki came to the United States from Kenya in 1998, served in the U.S. Army, and studied
              information technology at the University of Virginia. He&rsquo;s called Charlottesville home since 2006.
            </p>
            <p>
              What started as a quiet daily practice of sharing motivation has become a movement. A decade of leading teams through complex
              transformations. Co-founding nonprofits. Building schools and digging wells in Kenya and Nigeria through Just Help Africa.
              And showing up on camera, every single day.
            </p>
            <blockquote>
              &ldquo;I love life. And because I love life, I love people. And because I love people, I show up, every single day, for them.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Book */}
      <section className="section" id="book">
        <div className="frame split">
          <div>
            <p className="kicker">The book</p>
            <h2>A story worth telling</h2>
            <p className="muted">Being written now.</p>
          </div>
          <div className="prose">
            <p>
              For years, people have asked: when are you writing the book? The answer is now. Part personal story, part global journey,
              part daily practice. It&rsquo;s being written the same way I live: one day at a time.
            </p>
            <blockquote>
              &ldquo;I didn&rsquo;t set out to become a servant leader. I set out to survive. Then to succeed. Then somewhere along the way, the
              most surprising thing happened. I realised that serving others was the only success that ever felt real.&rdquo;
              <cite>From the chapter one draft</cite>
            </blockquote>
            <a className="btn btn-ghost" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Tell me when the book is out")}`}>
              Tell me when it&rsquo;s out
            </a>
          </div>
        </div>
      </section>

      {/* Writing */}
      <section className="section band" id="writing">
        <div className="frame">
          <p className="kicker">Writing</p>
          <h2>Words from the road</h2>
          <ul className="posts">
            {writing.map((p) => (
              <li key={p.slug}>
                <Link href={`/writing/${p.slug}`}>
                  <span className="post-meta">{p.category} · {p.date} · {p.readMinutes} min</span>
                  <span className="post-title">{p.title}</span>
                  <span className="post-lead">{p.lead}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <div className="frame narrow-frame">
          <p className="kicker">Say hello</p>
          <h2>Write to me</h2>
          <p className="lead">
            An idea, a question, a painting you love, or just to say hi. Every message comes straight to me.
          </p>
          <a className="btn" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </section>
    </>
  );
}
