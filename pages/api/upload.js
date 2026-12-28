import formidable from 'formidable';
import pdf from 'pdf-parse';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const form = formidable({ multiples: false, maxFileSize: 10 * 1024 * 1024 });
    const [, files] = await form.parse(req);
    const resume = Array.isArray(files.resume) ? files.resume[0] : files.resume;
    if (!resume) return res.status(400).json({ error: 'No resume uploaded.' });

    const fs = await import('node:fs/promises');
    const data = await fs.readFile(resume.filepath);
    const parsed = await pdf(data);
    const text = parsed.text.replace(/\s+/g, ' ').trim();
    if (text.length < 100) return res.status(422).json({ error: 'Could not extract enough text. Try a text-based PDF.' });
    return res.status(200).json({ text: text.slice(0, 18000) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Could not process this PDF.' });
  }
}
