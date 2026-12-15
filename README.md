<div align="center">

# InterviewAI

### Practice with purpose. Prepare for what's next.

A role-focused mock interview practice app built with React, Vite, Express, Supabase, and Gemini.

[Get started](#-get-started) · [Explore the app](#-how-to-use-the-current-app) · [API](#-run-and-check-the-api)

</div>

> **Project status:** InterviewAI includes a responsive landing page, authentication, dashboard, interview setup, evaluated text-chat sessions, skip/next actions, history, profile settings, Supabase persistence, and Gemini integration with local fallbacks. Apply the database migration and expose the custom schema in Supabase before using the live database. Gemini evaluation requires `GEMINI_API_KEY`.

## Contents

- [What InterviewAI is](#-what-interviewai-is)
- [What you can do today](#-what-you-can-do-today)
- [Get started](#-get-started)
- [How to use the current app](#-how-to-use-the-current-app)
- [Run and check the API](#-run-and-check-the-api)
- [Configuration](#-configuration)
- [Useful commands](#-useful-commands)
- [Project structure](#-project-structure)
- [Troubleshooting](#-troubleshooting)
- [Current limitations](#-current-limitations)

## 🎯 What InterviewAI is

InterviewAI is being developed as a text-first mock interview practice tool. The product concept is to let candidates focus on a target role and interview type, practice answering questions, and use feedback to guide their preparation.

The public website includes dedicated `/process`, `/capabilities`, and `/contact` pages alongside the landing page. Its visual artwork is created with CSS; the pages do not require external image assets to display.

## ✨ What you can do today

| Available in this version | Requires external configuration |
| --- | --- |
| Browse the responsive landing page on desktop and mobile. | Apply the database migration and expose the custom schema in Supabase. |
| Configure sessions, submit answers for feedback, skip, and advance with Next. | Content-aware AI feedback requires a Gemini API key. |
| Review interview history, chat transcripts, evaluations, and reports. | Production hosting requires Vercel and Render configuration. |
| Create an account and edit a candidate profile. |  |

## 🚀 Get started

### Requirements

- **Node.js:** `20.19+` or `22.12+` (required by the Vite version in this project).
- **npm:** included with Node.js.
- A modern web browser.

Check your installed versions:

```sh
node --version
npm --version
```

### 1. Get the code and install dependencies

If you have not already cloned the repository:

```sh
git clone https://github.com/Sam78Svg/AiInterviewer.git
cd AiInterviewer
npm install
```

Install dependencies once from the **repository root**. The root scripts run the frontend in `Client/` and the API in `Server/`.

### 2. Start the website

From the repository root, run:

```sh
npm run dev
```

Open the local address printed by Vite, normally <http://localhost:5173>. Keep this terminal open while using the development site. Stop the server with `Ctrl+C`.

### 3. (Optional) Start the API

The frontend uses the API for authentication and interview workflows. Start the backend in a **second terminal** from the repository root:

```sh
npm run server
```

The API listens on port `5000` by default. Keep this terminal open too; stop it with `Ctrl+C`.

## 🧭 How to use the current app

Use the landing page to explore the product, then select **Get started** to register or sign in. Configure a session and submit an answer to see the evaluation and suggested answer. Select **Next question** to advance; skipping also waits for the Next action. Interview history and profile details are available in the workspace.

| Navigation item | Page section |
| --- | --- |
| **Work** | Overview of the InterviewAI experience. |
| **Process** | A conceptual five-step interview-practice flow. |
| **Capabilities** | Example interview topics and skills. |
| **Team** | Information for candidates at different career stages. |
| **Contact** | A get-started callout and links back to topics. |

The header navigation and footer link to the landing-page sections. On narrower screens, open the menu with its menu button.

## 🔌 Run and check the API

With the API running, open <http://localhost:5000/api/health> in a browser or request it from a terminal:

```sh
curl http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "demoMode": true
  },
  "message": "InterviewAI server is running"
}
```

The versioned API is under `/api/v1`; `/api/v1/ready` checks whether the Supabase schema is reachable. Without configured Supabase credentials, the API runs in in-memory demo mode.

## ⚙️ Configuration

The server supports these environment variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Port on which the Express server listens. |
| `CLIENT_URL` | `http://localhost:5173` | Frontend origin allowed by the server's CORS configuration. |
| `SUPABASE_URL` | — | Supabase Project API URL (`https://<project-ref>.supabase.co`). |
| `SUPABASE_ANON_KEY` | — | Supabase anon/publishable key used only for server-side Auth requests. |
| `SUPABASE_SERVICE_ROLE_KEY` | — | Backend-only Supabase service key. Never expose it to the frontend. |
| `GEMINI_API_KEY` | — | Enables Gemini question generation and answer evaluation. |
| `GEMINI_MODEL` | `gemini-3.1-flash-lite` | Gemini model used by the backend. Set to `gemini-3.5-flash-lite` to use that stable model instead. |
| `LOG_LEVEL` | `debug` locally, `info` in production | Structured server logs: `debug`, `info`, `warn`, or `error`. |

Gemini evaluates answers against the question type and difficulty, with separate marks for overall quality, accuracy, clarity, and demonstrated understanding. Feedback includes specific strengths, gaps, an actionable improvement, and an example answer. Without `GEMINI_API_KEY`, the API labels results as demo evaluation. If Gemini is configured but its request fails, the API reports an evaluation error and logs the model and upstream error details rather than returning demo scores.

API logs include a request ID, method, path, status, and duration (never request bodies or authorization tokens). Use the response's `X-Request-Id` to match browser API errors with server logs. Gemini fallback and unexpected API errors are also logged; stack traces are limited to development.

The API is limited to 300 requests per IP per 15 minutes. Registration, login, token refresh, and password recovery endpoints additionally allow 10 unsuccessful requests per IP per 15 minutes; successful responses do not count toward this limit. Limits use an in-memory store per API process.

The database migration creates application tables in the quoted PostgreSQL schema `"InterviewAi Codebase"` (not `public`). Apply `supabase/migrations/20261212221932_initial_interviewai.sql`, then add `InterviewAi Codebase` to **Project Settings → API → Exposed schemas** for a hosted project. The allowlist for local Supabase is in `supabase/config.toml`. `SUPABASE_URL` must be the project HTTP(S) API URL, not a PostgreSQL connection string.

Without Supabase and Gemini credentials, the API can still be tried in demo mode, but demo data is in memory and will not persist across restarts. To change `PORT`, create a `.env` file in the repository root:

```env
PORT=5001
```

Then start the API with `npm run server` and check `http://localhost:5001/api/health`. `.env` files are ignored by Git; do not commit secrets. If you host the frontend on a different origin, set `CLIENT_URL` in the server process environment to that exact origin before starting the API.

## 🛠️ Useful commands

Run these at the repository root:

| Command | What it does |
| --- | --- |
| `npm install` | Installs project dependencies. |
| `npm run dev` | Starts the Vite frontend development server. |
| `npm run build` | Builds the frontend into `Client/dist/`. |
| `npm run preview` | Serves the production build locally for a quick check. |
| `npm run lint` | Runs ESLint on the frontend code. |
| `npm run server` | Starts the Express API. |
| `npm run server-test` | Starts the API with Nodemon, which restarts it when server files change. This is a watch-mode command, not an automated test suite. |

To check the frontend before sharing a change:

```sh
npm run lint
npm run build
```

## 🗂️ Project structure

```text
InterviewAI/
├── Client/
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── App.jsx         # Landing page sections, navigation, and Tailwind utilities
│   │   ├── app.css         # Tailwind import and global base styles
│   │   └── main.jsx        # React application entry point
│   ├── package.json        # Frontend dependencies and scripts
│   ├── package-lock.json   # Locked frontend dependency versions
│   ├── index.html          # Page metadata and HTML mount point
│   └── vite.config.js      # Vite, React, and Tailwind configuration
├── Server/
│   └── src/
│       ├── app.js          # Express app, CORS, and /api/health route
│       └── server.js       # Loads environment and starts the HTTP server
├── package.json            # Root scripts and dependencies
└── package-lock.json       # Locked dependency versions
```

## 🧰 Troubleshooting

<details>
<summary><strong>Vite reports that my Node.js version is unsupported</strong></summary>

Install Node.js `20.19` or later in the 20.x line, or `22.12` or later (including newer major versions). Then open a new terminal, check `node --version`, and run `npm install` again if needed.

</details>

<details>
<summary><strong>The site or API says the port is already in use</strong></summary>

Another process may already be using the default port. Stop that process, or use another `PORT` for the API. Vite prints its selected local URL when it starts; open that URL rather than assuming it used the default.

</details>

<details>
<summary><strong>The browser cannot reach the API from a different frontend origin</strong></summary>

The server allows `http://localhost:5173` by default. Set `CLIENT_URL` in the API process environment to the frontend's origin, including the scheme and port, then restart the API. For example, an origin is `http://localhost:3000` (not a full page path).

</details>

<details>
<summary><strong>The interview API reports DATABASE_NOT_READY</strong></summary>

Apply the SQL migration, then add `InterviewAi Codebase` to the hosted project's exposed API schemas. Check `/api/v1/ready` after changing the Supabase API settings.

</details>

## 📌 Current limitations

- Live Supabase persistence requires applying the migration and exposing its custom schema in the hosted Supabase API settings.
- Without Supabase credentials, demo user and interview data is held in memory and is lost when the server restarts.
- Gemini answer evaluation requires a valid `GEMINI_API_KEY`; the no-key feedback is explicitly marked as demo evaluation.
- Scheduling and template endpoints are still in-memory scaffolding.

---

<div align="center">

**InterviewAI · Practice with purpose**

</div>
