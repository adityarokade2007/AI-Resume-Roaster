import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';

export default function FeedbackPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('resumeRoast');
    if (saved) setData(JSON.parse(saved));
  }, []);

  if (!data) {
    return (
      <>
        <Header />
        <main className="empty-feedback"><h1>No roast found</h1><p>Upload a resume to generate your analysis.</p><Link className="button button-primary" href="/upload">Upload resume</Link></main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="feedback-page">
        <div className="feedback-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" /> Analysis complete</span>
            <h1>Your resume roast</h1>
            <p>{data.fileName}</p>
          </div>
          <Link className="button button-secondary" href="/upload">Analyze another</Link>
        </div>

        <section className="score-card">
          <div className="score-ring" style={{ '--score': `${data.score * 3.6}deg` }}>
            <div><strong>{data.score}</strong><span>/100</span></div>
          </div>
          <div className="score-summary"><b>The verdict</b><p>{data.summary}</p></div>
        </section>

        <div className="feedback-grid">
          <section className="feedback-card">
            <h2><span className="card-icon green">✓</span> What works</h2>
            <ul className="strength-list">{data.strengths?.map((item, index) => <li key={index}>{item}</li>)}</ul>
          </section>
          <section className="feedback-card">
            <h2><span className="card-icon red">!</span> What needs work</h2>
            <div className="issue-list">{data.issues?.map((item, index) => (
              <article key={index}><b>{item.title}</b><p>{item.detail}</p></article>
            ))}</div>
          </section>
        </div>

        <section className="feedback-card wins-card">
          <h2><span className="card-icon yellow">↗</span> Quick wins</h2>
          <div className="wins-grid">{data.quickWins?.map((item, index) => <div key={index}><b>0{index + 1}</b><span>{item}</span></div>)}</div>
        </section>

        <section className="feedback-card rewrites-card">
          <h2><span className="card-icon violet">✦</span> Rewritten bullets</h2>
          {data.rewrites?.map((item, index) => (
            <div className="rewrite" key={index}>
              <div><small>Before</small><p>{item.before}</p></div>
              <div><small>After</small><p>{item.after}</p></div>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
