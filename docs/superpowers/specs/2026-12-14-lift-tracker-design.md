# Lift Tracker — Design

## Intent
A phone-first gym and lift tracker the owner uses on real gym days, and that also
serves as a LinkedIn portfolio project: a live link recruiters can open in seconds,
clean code on GitHub, and screenshots of real progress charts. It is a long-running
side project: built in small pieces whenever the owner has free time.

## Goals
- Log a workout quickly on a phone between sets (big tap targets, few taps).
- Celebrate personal records (PRs) the moment they happen.
- Show progress over time per lift (charts).
- Look polished enough to share publicly; deployed at a public URL.
- Codebase easy to extend one small feature at a time from VS Code.

## Non-goals (v1)
- Accounts, login, cloud sync (planned v2 milestone).
- Social features, coaching, program generation.
- Native iOS/Android apps.

## Anti-goals
- Slow or fiddly logging at the gym: if it's slower than a notes app, it failed.
- Losing the user's data.
- A tangled codebase the owner can't follow or extend.

## Features (v1)
1. **Start workout**: tap "Start workout", optionally from a template.
2. **Log sets**: pick an exercise (built-in list + custom), enter weight × reps per set.
   New sets prefill with the last numbers used for that exercise.
3. **PR alerts**: when a set beats the best estimated 1-rep max (or heaviest weight)
   ever logged for that exercise, show a celebration.
4. **Progress charts**: choose an exercise, see best set / estimated 1RM per session over time.
5. **History**: list or calendar of past workouts; tap to view details.
6. **Templates**: save a workout's exercises as a named routine ("Push Day"); start from it.
7. **Installable** to the phone home screen (PWA), works offline.
8. **Settings**: units (lb default, kg option), export/import data as a JSON file (backup).

## Later ideas (IDEAS.md backlog)
Rest timer, body weight tracking, plate calculator, weekly volume stats, dark/light theme
toggle, share workout summary as an image, accounts + cloud sync (v2).

## Approaches considered
- **React + Vite web app (PWA), data in the browser** — *chosen.* React is the most
  in-demand skill on job posts, free hosting, installable on a phone, nothing to set up
  server-side. Trade-off: data lives on one device until v2 adds sync (mitigated by export/import).
- Plain HTML/JS — simplest, but less impressive on LinkedIn and harder to grow.
- Native mobile app (React Native/Flutter) — feels most "real", but app-store setup and
  device builds make the whenever-you're-free workflow much harder.

## Technical calls (Claude's, owner can override)
- React + Vite in plain JavaScript (owner is a beginner; converting to TypeScript is a later milestone).
- Charts: Recharts. Routing: React Router. PWA: vite-plugin-pwa.
- Storage: browser localStorage behind one small storage module, so v2 can swap in a database.
- Estimated 1RM: Epley formula, `weight × (1 + reps / 30)`; a 1-rep set's e1RM is its weight.
- Tests: Vitest for logic (PR detection, 1RM, storage).
- Hosting: Vercel or GitHub Pages (free), deployed from the GitHub repo.
- Dark, gym-style look by default; mobile-first layout.

## Who writes it and where
The owner types all the code themselves, to learn. Claude Code acts as a tutor
(rules in `CLAUDE.md`): it gives small chunks of code with plain-language explanations,
checks the owner's work, and doesn't edit code files unless asked. Lessons follow
`ROADMAP.md` (setup → refresher → app → deploy → LinkedIn post).
Code lives in a GitHub repo. The owner codes in VS Code on their home PC (or GitHub
Codespaces) and uses the Claude Code cloud panel for learning, review and planning when away.
Every session ends with commit + push.

## Left to the builder
Exact visual styling, component structure, built-in exercise list contents.
