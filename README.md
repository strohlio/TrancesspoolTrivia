# TRANScesspool Trivia (Web)

Next.js web app for your WhatsApp-quote trivia. Import a JSON of questions, show avatars, track score, replay.

## Run locally
```
npm i
npm run dev
# visit http://localhost:3000
```

## Deploy to Vercel
1. Push to a GitHub repo (e.g. `transcesspool-trivia`).
2. On vercel.com → Add New Project → Import that repo → Deploy (defaults ok).
3. Add avatars to `public/avatars/`:
   - `dan.jpg`, `adam.jpg`, `ariel.jpg`, `ricci.jpg`, `shaun.jpg`, `brad.jpg`, `matty.jpg`
   - Missing images fall back to `fallback.jpg`.
4. Optionally add `public/questions.json` to preload questions without importing.

## JSON format
```
{
  "questions": [
    { "quote": "Some line", "options": ["Dan","Adam Mandelbaum","Ricci Plotkin","Shaun Plotkin"], "answer": "Shaun Plotkin" }
  ]
}
```
IDs are normalized to: `dan, adam, ariel, ricci, shaun, brad, matty`.
