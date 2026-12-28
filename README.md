# AI Resume Roaster

A full-stack Next.js resume review app with PDF parsing and Groq-powered AI feedback.

## Features
- PDF upload and text extraction
- Groq Llama 3 resume analysis
- Resume score, strengths, issues, quick wins, and rewrite examples
- Optional NextAuth GitHub login
- Optional Prisma + PostgreSQL/Supabase persistence
- Responsive Tailwind-ready interface

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local`
3. Add `GROQ_API_KEY`
4. Optionally add GitHub OAuth and `DATABASE_URL`
5. `npm run dev`

## Build
`npm run build`
