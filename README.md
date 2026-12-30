# SageQuill

A notes app that reads your notes back to you: one click turns a note into a summary, key dates, action items and tags, and you can ask questions about what you wrote.

**Live:** [sagequill.vercel.app](https://sagequill.vercel.app)

## Features

- **Summaries with structure.** Each summary also pulls out dates, action items, up to five tags and a tone (urgent, neutral or positive), and saves them with the note.
- **Questions about a note.** Ask in plain language and get an answer based on that note's text.
- **Rich text editing** with Tiptap.
- **Search, filter and pin.** Search your notes, filter them by tone, and keep important ones at the top.
- **Sign-in** with Google or email and password. Pages under `/main` need a session.

## How it works

| Part | Built with |
|---|---|
| App | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Radix UI |
| Data fetching | TanStack Query |
| Auth and database | Supabase |
| AI | Gemini 2.0 Flash, called from route handlers so the API key stays on the server |

- `app/api/summarize` asks Gemini for JSON and falls back to a plain summary if the reply does not parse.
- `app/api/qa` answers a question from the note's text.
- `middleware.ts` keeps the Supabase session fresh and guards `/main`.

## Run it locally

You need Node.js, a [Supabase](https://supabase.com) project and a [Gemini API key](https://ai.google.dev).

```bash
git clone https://github.com/Ka1Thakkar/AI-Notes-App.git
cd AI-Notes-App
npm install
```

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

Then run `npm run dev` and open [localhost:3000](http://localhost:3000).

### Database

The SQL is not in this repo yet. The app expects:

- a `notes` table with `id`, `user_id`, `title`, `content`, `created_at`, `pinned`, `summary`, `sentiment`, `dates`, `actions` and `tags`
- a `search_notes(term)` function that returns matching notes
- row-level security that limits each user to their own notes, since the browser queries Supabase directly
