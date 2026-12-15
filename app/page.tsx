import Link from 'next/link';
import { CountUp } from '@/components/fx/count-up';
import { StreamingText } from '@/components/fx/streaming-text';
import { about, education, experiences, metrics, profile, projects, skillGroups } from '@/lib/content';
import { CopyButton } from '@/components/portfolio/copy-button';
import { Console, Hud } from '@/components/portfolio/client';
import { Reveals } from '@/components/portfolio/reveals';
import s from '@/components/portfolio/home.module.css';

export default function Page() {
  return (
    <div className={s.root} id="top">
      <Hud city="lhe" tz="Asia/Karachi" />
      <Reveals />

      <header className={s.nav}>
        <a href="#top" className={s.logo}>nabeel<b>ahmad</b></a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#log">Experience</a>
          <a href="#stack">Stack</a>
          <Link href="/resume">Resume</Link>
          <a href="#contact" className={s.navCta}>Get in touch</a>
        </nav>
      </header>

      <main className={s.main}>
        <section className={s.hero}>
          <p className={`${s.meta} ${s.in1}`}>Full stack software engineer · 7 yrs · Lahore, PK · Remote <span aria-hidden /></p>
          <h1>
            <span className={s.n1}>nabeel</span>
            <span className={s.n2}>ahmad</span>
          </h1>
          <div className={s.ruler} aria-hidden />
          <div className={s.heroBody}>
            <p className={`${s.stack} ${s.in2}`}>NestJS · Next.js · Python <em>on AWS and GCP</em></p>
            <p className={`${s.lead} ${s.in3}`}>
              Seven years building <mark>production web platforms</mark> end to end. Led engineering on Keyhole,
              acquired by Muck Rack, and now building <mark>AI-native systems</mark>: <StreamingText phrases={profile.streamPhrases} />
            </p>
            <div className={`${s.cta} ${s.in4}`}>
              <a href="#work" className={s.btn}>See the work →</a>
              <Link href="/resume" className={s.btnGhost}>View resume</Link>
              <a href={profile.cvPath} download className={s.btnGhost}>Download CV</a>
            </div>
          </div>
        </section>

        <section className={s.signal}>
          {metrics.map((m, i) => (
            <div key={m.label} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <b><CountUp value={m.value} suffix={m.suffix} /></b>
              <span>{m.label}</span>
            </div>
          ))}
        </section>

        <section id="work" className={s.work}>
          <div className={s.head} data-reveal>
            <h2>Selected work</h2>
            <span className={s.count}>{String(projects.length).padStart(2, '0')} projects</span>
          </div>
          <div data-reveal><Console projects={projects as never} /></div>
        </section>

        <section className={s.about}>
          <h2 data-reveal>How I work</h2>
          <div data-reveal style={{ '--d': 1 } as React.CSSProperties}>
            <p>{about.body[0]}</p>
            <p>{about.body[1]}</p>
          </div>
        </section>

        <section id="log" className={s.log}>
          <div className={s.head} data-reveal>
            <h2>Changelog</h2>
            <span className={s.count}>{experiences.length} releases</span>
          </div>
          {experiences.map((e, i) => (
            <article key={e.company} className={s.rel} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <div className={s.ver}>
                <b>v{experiences.length - i}.0</b>
                <span>{e.period}</span>
              </div>
              <div>
                <h3>{e.title} <span>@ {e.company}</span></h3>
                <p className={s.sum}>{e.summary}</p>
                <ul>{e.points.slice(0, 3).map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          ))}
          <p className={s.edu} data-reveal>{education.degree} · {education.school} · {education.period}</p>
        </section>

        <section id="stack" className={s.skills}>
          <div className={s.head} data-reveal>
            <h2>The stack</h2>
            <span className={s.count}>{skillGroups.length} groups</span>
          </div>
          <div className={s.cells}>
            {skillGroups.map((g, i) => (
              <div key={g.category} data-reveal style={{ '--d': i % 3 } as React.CSSProperties}>
                <h3>{g.category}</h3>
                <p>{g.items.join(' / ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className={s.contact}>
          <h2 data-reveal>let’s<br />build it.</h2>
          <div data-reveal style={{ '--d': 2 } as React.CSSProperties}>
            <p>Open to select engineering roles and a few good projects. Replies within a day.</p>
            <div className={s.cta}>
              <a href={`mailto:${profile.email}`} className={s.btn}>{profile.email}</a>
              <CopyButton value={profile.email} className={s.btnGhost}>Copy email</CopyButton>
              <Link href="/resume" className={s.btnGhost}>Resume</Link>
            </div>
            <ul className={s.links}>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
              <li><a href={`tel:${profile.phone}`}>{profile.phoneDisplay}</a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className={s.foot}>
        <span><i aria-hidden /> available · lhe</span>
        <span>© {new Date().getFullYear()} Nabeel Ahmad</span>
        <span>next.js · tailwind · framer motion</span>
      </footer>
    </div>
  );
}
