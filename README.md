# Shreyashi Gupta

```ts
// whoami.ts
const shreyashi = {
  studying:   "B.Tech IT, 4th year · KIT Kanpur (2023–27)",
  engineer:   "systems-minded, product-oriented, still levelling up",
  obsession:  "what happens beneath the UI, and why it was built that way",
  signature:  "the model proposes, plain code verifies",
  motto:      "pehle samjho, phir likho",        // understand first, then write
  workingOn:  ["DSA in Java (think first → discuss edge cases & requirements → optimize if needed)", "backend depth", "system design"],
  lookingFor: "SWE internships + real codebases to learn in",
} as const;
```

I like building AI features that still behave when the AI doesn't. Most of my repos share one idea, and the rest of this page is the evidence.

---

## The one pattern behind my repos

An LLM is useful and unreliable at the same time. So in every AI project I let the model **suggest**, and let boring, testable code **decide**.

```mermaid
flowchart LR
  A[input] --> B[bouncer<br/>plain code]
  B --> C[model suggests]
  C --> D{verifier<br/>plain code}
  D -- passes --> E[show result]
  D -- fails --> F[fallback, or reject<br/>and show why]
```

| Repo | Where the model's power ends |
|---|---|
| [**Veto**](https://github.com/ShreyashiGupta2310/Veto) | Agent only proposes a JSON action. A gateway returns allow / ask a human / deny. Fail-closed audit log. |
| [**ActWise**](https://github.com/ShreyashiGupta2310/ActWise) | Model output is schema-validated. A deadline is accepted only if the quoted sentence exists on the page. Priority is scored by plain code. |
| [**Back to Being**](https://github.com/ShreyashiGupta2310/Back-to-Being) | A badge survives only if its quote appears in the user's writing, word for word. Rejected suggestions are shown with the reason. |
| [**HauntedShell**](https://github.com/ShreyashiGupta2310/HauntedShell) | Bouncer → pipeline → checker. If the reply fails the checks, a pre-written line is shown instead of a raw error. |
| [**Git Vyuh**](https://github.com/ShreyashiGupta2310/GitVyuh_v0) | Gemini picks 1 of 6 UI components, but a discriminated-union TypeScript type means it can't invent a 7th. |

---

## Receipts

Numbers I can point to, not adjectives.

| Project | Result | Stack |
|---|---|---|
| **Git Vyuh** · [live](https://git-vyuh-v0.vercel.app) | 98 Lighthouse performance · 0 WAVE accessibility errors · 50%+ component coverage | Next.js, TypeScript, Tailwind, Gemini |
| **Veto** | 140 unit tests · 14-scenario end-to-end eval, 42/42 runs · threat model with documented gaps | TypeScript, Node, Ollama (Gemma 3) |
| **ActWise** | 105 automated tests · SSRF-hardened page fetcher (private addresses blocked, every redirect re-checked) | React, Express, SQLite, Ollama |
| **HauntedShell** | 36 tests, with a fake Gemini so they run offline · installable CLI (`hauntedshell`, `haunt`) | Node.js, Gemini API |
| **Back to Being** · [live](https://back-to-being.onrender.com) | Zero backend, on purpose. Local-model badges, with quotes verified by code | React, TypeScript, Vite, Ollama |
| **Momentum AI** · [live](https://momentum-ai-704698838800.asia-southeast1.run.app) | 4 specialised Gemini agents (goals, tasks, risk, coach). Built for the Vibe2Ship hackathon, deployed on Cloud Run | React, TypeScript, Express |
| **Prakat Me** · [live](https://prakat-mefrontend.onrender.com) | Real-time audio, video, chat and screen sharing over WebRTC | React, Node, Socket.io, WebRTC |

---

## Decisions I'd defend in a code review

- **Back to Being: no backend.** I started thinking in MERN, then removed the M and the E. A server and a database would break the promise that your words never leave your device.
- **Back to Being: don't store what you can compute.** The Social Badge is derived from the saved reflection, so there is no second copy that can disagree with the first.
- **Veto: an architecture test fails if gateway code ever imports model code.** The rule is enforced by the build, not by memory.
- **HauntedShell: tests were green, and every answer still printed twice.** The tests never ran inside a real terminal. I found it by running the actual command. Tests prove what I thought to test, and nothing more.
- **ActWise: re-check every redirect.** A fetcher that validates only the first URL is an SSRF hole with extra steps.

---

## How I work

```text
research → understand → break down → architect → implement → test → refine
```

I'd rather spend an hour finding out *why* something behaves oddly than apply a random fix that makes the error go away. I explore several directions before committing, and I'm learning to cut that short sooner.

---

## Hacktoberfest 2026

Completionist, with a DEV Challenge entry every round. Each one became a real repo:

| Round | Repo |
|---|---|
| Weekend · Build for a Friend | [PrepBuddy](https://github.com/ShreyashiGupta2310/PrepBuddy) |
| Week 1 · Touch Grass | [Back to Being](https://github.com/ShreyashiGupta2310/Back-to-Being) |
| Week 2 | [Veto](https://github.com/ShreyashiGupta2310/Veto) |
| Week 3 | [ActWise](https://github.com/ShreyashiGupta2310/ActWise) |
| Week 4 · Ghost in the Machine | [HauntedShell](https://github.com/ShreyashiGupta2310/HauntedShell) |

<!--
  BADGES: save each image into assets/badges/ using the file names below.
  On your DEV profile, right-click a badge > "Copy image address" > download it.
  Keep only: the Completionist badge + the DEV Challenge badges. Skip the rest.
-->
<p>
  <img src="assets/badges/hacktoberfest-2026-completionist.png" alt="Hacktoberfest 2026 Completionist" height="80">
  <img src="assets/badges/dev-challenge-weekend.png" alt="Hacktoberfest Weekend Challenge" height="80">
  <img src="assets/badges/dev-challenge-week1.png" alt="Hacktoberfest Week 1 Challenge" height="80">
  <img src="assets/badges/dev-challenge-week2.png" alt="Hacktoberfest Week 2 Challenge" height="80">
  <img src="assets/badges/dev-challenge-week3.png" alt="Hacktoberfest Week 3 Challenge" height="80">
  <img src="assets/badges/dev-challenge-week4.png" alt="Hacktoberfest Week 4 Challenge" height="80">
</p>

[Completionist certificate](assets/hacktoberfest-2026-completionist.png)

---

## Shipped lately

Auto-refreshed twice a day by [a GitHub Action](.github/workflows/update-readme.yml) running [one small script](scripts/update-readme.mjs). The numbers come straight from the GitHub API.

<!--ACTIVITY:START-->
| when | repo | last commit |
|---|---|---|
| 2026-11-15 | [LogLens](https://github.com/ShreyashiGupta2310/LogLens) | [add readme file](https://github.com/ShreyashiGupta2310/LogLens/commit/636a88d0567a354ee0f98cac4f232d105d797bf1) |
| 2026-11-12 | [Orbis](https://github.com/ShreyashiGupta2310/Orbis) | [add decisions, progress and study notes](https://github.com/ShreyashiGupta2310/Orbis/commit/012de7113ce5c00bf22a0d735c22b68dd610ab9d) |
| 2026-11-01 | [HauntedShell](https://github.com/ShreyashiGupta2310/HauntedShell) | [updated docs/learnings.md](https://github.com/ShreyashiGupta2310/HauntedShell/commit/ae7eed4c48ebb30ce8447b85cc9c2aad60629196) |
| 2026-10-26 | [ActWise](https://github.com/ShreyashiGupta2310/ActWise) | [add detailed flow diagrams and a step by step explanation to the read…](https://github.com/ShreyashiGupta2310/ActWise/commit/b048398779384efc876eddbffc923454ca30e34d) |
| 2026-10-19 | [Veto](https://github.com/ShreyashiGupta2310/Veto) | [docs: add the README and a plain verification report](https://github.com/ShreyashiGupta2310/Veto/commit/4ac0378c2953ae9d5b0258b5e2318e8cc8a89e12) |
<!--ACTIVITY:END-->

<!--STATS:START-->
```text
public repos (own, non-fork) : 22
stars received               : 10
main languages (by repo)     : JavaScript (8) · TypeScript (6) · CSS (2) · Java (1) · HTML (1)
```
<!--STATS:END-->

---

## Stack, honestly

<details>
<summary>Where each tool sits for me right now (click)</summary>

| Level | Tools |
|---|---|
| **Used across real projects** | TypeScript, React, Next.js, Tailwind CSS, Node.js, Express |
| **Working knowledge** | Gemini API, Ollama (local open-weight models), Vitest, React Testing Library, SQLite, Socket.io / WebRTC, Java (for DSA) |
| **Exposure, strengthening** | Python, C++, MongoDB, SQL |
| **Tools** | Git, GitHub, GitHub Actions, VS Code, Figma, Vercel, Render, Google Cloud Run |

</details>

---

## Now

- **DSA (Java):** Solving problems in my own way first, then exploring alternative approaches, understanding trade-offs, and discovering when optimization actually makes a difference.
- **LogLens**: a CLI log processor I'm exploring, to practise parsing and modular design. It's a work in progress, not a finished product.
- **Backend and system design**: the part of the stack I most want to get deeper on.

Also:  GfG Technical Scripter (Quiz) winner, 2026. Academic Excellence Award (for scroring 8+ CGPA out of 10 .

---

## A Note on How I Build

I use AI tools as part of my development workflow, but I believe the engineering decisions and responsibility behind a project matter just as much. I use them to explore ideas, work through problems and speed up development, while taking ownership of understanding, testing, debugging and refining what I build.

---

## Say hi

- Email: shreyashigupta2310@gmail.com
- LinkedIn: [My LinkedIn Profile](https://www.linkedin.com/in/shreyashi-gupta-614767275/)
- DEV: [My DEV Profile](https://dev.to/shreyashigupta2310)
- GFG:[My GFG Profile (Check out the articles I wrote during the GFG Technical Scripter Challenge, where I was also a Daily Winner in the Quiz Category.)](https://www.geeksforgeeks.org/profile/shreyashigtk9m?tab=posts)

