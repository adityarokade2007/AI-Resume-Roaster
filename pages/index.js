import Link from 'next/link';
import Header from '../components/Header';

export default function Home() {
  return (
    <>
      <Header />
      <main className="hero">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />
        <div className="hero-inner">
          <span className="eyebrow"><span className="eyebrow-dot" /> AI-Powered Resume Analysis</span>
          <h1>Your resume is <span>holding you back.</span></h1>
          <p className="hero-copy">Get brutally honest, AI-powered feedback that turns your resume from overlooked to interview-ready.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/upload">Roast My Resume <span>→</span></Link>
            <a className="button button-secondary" href="#how">See how it works</a>
          </div>
          <div className="trust-row">
            <span><i>✓</i> No sign-up required</span>
            <span><i>✓</i> 30-second analysis</span>
          </div>
        </div>
      </main>
      <section className="steps" id="how">
        <article><b>01</b><h3>Upload</h3><p>Drop your resume PDF. We handle the parsing.</p></article>
        <article><b>02</b><h3>Analyze</h3><p>AI audits every section for impact and clarity.</p></article>
        <article><b>03</b><h3>Improve</h3><p>Get a score, strengths, fixes, and rewritten bullets.</p></article>
      </section>
    </>
  );
}
