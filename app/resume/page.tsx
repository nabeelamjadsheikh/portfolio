import type { Metadata } from 'next';
import Link from 'next/link';
import { profile } from '@/lib/content';
import s from '@/components/portfolio/resume.module.css';

export const metadata: Metadata = {
  title: 'Resume — Nabeel Ahmad',
  description: 'Resume of Nabeel Ahmad, Full Stack Software Engineer. View it here or download the PDF.',
  alternates: { canonical: '/resume' },
};

export default function ResumePage() {
  return (
    <div className={s.root}>
      <header className={s.bar}>
        <Link href="/" className={s.back}>← nabeel<b>ahmad</b></Link>
        <div className={s.actions}>
          <a href={profile.cvPath} target="_blank" rel="noopener noreferrer" className={s.ghost}>Open in new tab ↗</a>
          <a href={profile.cvPath} download className={s.solid}>Download PDF</a>
        </div>
      </header>
      <main className={s.main}>
        <h1>Resume</h1>
        <p className={s.sub}>Full Stack Software Engineer · 7 years · Lahore, Pakistan</p>
        <div className={s.viewer}>
          <object data={`${profile.cvPath}#view=FitH&toolbar=0`} type="application/pdf" aria-label="Nabeel Ahmad resume, PDF">
            <div className={s.fallback}>
              <p>Your browser can’t show PDFs inline.</p>
              <a href={profile.cvPath} className={s.solid}>Download the resume</a>
            </div>
          </object>
        </div>
      </main>
    </div>
  );
}
