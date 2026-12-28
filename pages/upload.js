import { useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';

export default function UploadPage() {
  const inputRef = useRef(null);
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function chooseFile(selected) {
    if (!selected) return;
    if (selected.type !== 'application/pdf') return setError('Please upload a PDF file.');
    if (selected.size > 10 * 1024 * 1024) return setError('File must be smaller than 10 MB.');
    setError('');
    setFile(selected);
  }

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const form = new FormData();
      form.append('resume', file);
      const upload = await fetch('/api/upload', { method: 'POST', body: form });
      const uploaded = await upload.json();
      if (!upload.ok) throw new Error(uploaded.error || 'Could not read your resume.');

      const roast = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: uploaded.text, fileName: file.name })
      });
      const result = await roast.json();
      if (!roast.ok) throw new Error(result.error || 'Could not analyze your resume.');
      localStorage.setItem('resumeRoast', JSON.stringify({ ...result, fileName: file.name }));
      router.push('/feedback/resume');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header />
      <main className="upload-page">
        <div className="upload-shell">
          <span className="eyebrow"><span className="eyebrow-dot" /> Resume Scanner</span>
          <h1>Get your roast</h1>
          <p>Upload your resume and our AI will tell you exactly what is not working.</p>
          <div
            className={`dropzone ${dragging ? 'dragging' : ''} ${file ? 'has-file' : ''}`}
            onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => { event.preventDefault(); setDragging(false); chooseFile(event.dataTransfer.files[0]); }}
            onClick={() => inputRef.current?.click()}
          >
            <input ref={inputRef} type="file" accept=".pdf,application/pdf" hidden onChange={(event) => chooseFile(event.target.files[0])} />
            {file ? (
              <><div className="file-icon">PDF</div><h3>{file.name}</h3><p>{(file.size / 1024).toFixed(0)} KB · Ready to roast</p><button type="button" className="replace-link" onClick={(event) => { event.stopPropagation(); inputRef.current?.click(); }}>Choose another file</button></>
            ) : (
              <><div className="upload-icon">↑</div><h3>Drop your resume here</h3><p>or <b>browse files</b></p><small>PDF only · 10 MB max</small></>
            )}
          </div>
          {error && <div className="error">{error}</div>}
          <button className="button button-primary analyze-button" disabled={!file || loading} onClick={analyze}>
            {loading ? <><span className="spinner" /> Analyzing your resume…</> : <>Analyze My Resume <span>→</span></>}
          </button>
        </div>
      </main>
    </>
  );
}
