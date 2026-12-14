# Lift Tracker Roadmap

Work through these in order, one at a time, whenever you're free. In VS Code (or the cloud
panel), tell Claude **"let's do the next lesson"** and it will pick up from the first
unchecked box. Each lesson is meant to fit into roughly one sitting.

## Part 0: Setup
- [x] **0. Get set up.** Install VS Code, Node.js, Git and the Claude Code extension; clone
      this repo; make your first commit and push.

## Part 1: Refresher
- [ ] **1. JavaScript basics.** Variables, arrays, objects, functions, loops: in a scratch
      file you run with Node. (We'll use these ideas to represent a workout.)
- [ ] **2. How a web page works.** HTML, CSS and JavaScript together; the browser's dev tools.

## Part 2: The app's foundation
- [ ] **3. Create the app.** Make a React app with Vite, tour the files, run `npm run dev`.
- [ ] **4. Components.** What React components and JSX are; build the header and home screen.
- [ ] **5. State.** Make things change on screen with `useState`; a "Start workout" button.

## Part 3: Logging workouts
- [ ] **6. Exercise picker.** A built-in list of exercises, plus adding your own.
- [ ] **7. Logging sets.** A form for weight × reps; show the sets you've logged.
- [ ] **8. Finishing a workout.** Decide how a workout is stored as data; save it on finish.
- [ ] **9. Saving data.** Store workouts in the browser so they survive a refresh (`storage.js`).
- [ ] **10. Prefill last time.** New sets start with the numbers you used last time.

## Part 4: Progress
- [ ] **11. Estimated max + first test.** Write the e1RM function and your first automated test (Vitest).
- [ ] **12. PR alerts.** Detect personal records and celebrate them.
- [ ] **13. History.** Multiple screens with React Router; a list of past workouts.
- [ ] **14. Progress charts.** Chart a lift's progress over time with Recharts.

## Part 5: Polish
- [ ] **15. Templates.** Save routines like "Push Day" and start workouts from them.
- [ ] **16. Settings.** lb/kg units; export and import your data as a backup file.
- [ ] **17. Make it look good.** Dark, phone-first styling pass.
- [ ] **18. Install on your phone.** Turn it into an installable app (PWA) that works offline.

## Part 6: Ship it
- [ ] **19. Put it online.** Deploy for free so anyone can open the link.
- [ ] **20. Show it off.** README with screenshots and a GIF; write your LinkedIn post.

## After v1: ideas backlog
Rest timer · body weight tracking · plate calculator · weekly volume stats · share a workout
as an image · accounts + cloud sync (v2, great second LinkedIn post) · convert to TypeScript.

---

## Progress log
<!-- Claude adds a line here when a lesson is finished, e.g.
- 2026-12-20: Finished lesson 3. App runs locally. Next: components. -->
- 2026-12-14: Finished lesson 0. Git set up, first commit (README) pushed to GitHub. Next: JavaScript basics.
