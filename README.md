# AI Mock Interview

A JavaScript MERN starter for junior developer interview practice. Pick a difficulty,
answer five questions, and open a reference report or request Gemini scoring.

## Run locally

Use Node.js 22.12 or newer. From the project root:

```sh
npm install
npm run api
```

In another terminal, run:

```sh
npm run dev
```

Open http://localhost:5173. With no environment configuration, the Express API
keeps the most recent 100 reference reports in memory until it restarts.

## Add MongoDB and Gemini

Copy `.env.example` to `.env` and set `MONGODB_URI` to your Atlas Free connection
string. Allow the API host's network access in Atlas and use a database user
with access scoped to the `mock_interview` database. Reports are configured to
expire after 30 days. Each report URL contains a random identifier and works
as a share link. Anyone with the URL can view the report.

To enable AI feedback, also set `GEMINI_API_KEY` and `GEMINI_MODEL` to an API key
and a currently free-tier model available to that key. Keep the Gemini project
on the free tier. The daily application-wide request cap defaults to 10 and
persists in MongoDB. A failed provider call uses one reserved attempt. Answers
are sent to Gemini only when a user chooses AI feedback. Use practice text
without personal information.

## Deploy on free tiers

Push this folder to your own Git repository. Import the same repository into both
hosting providers, leaving the root directory at the repository root.

| Service | Settings |
| --- | --- |
| Render Free web service | Node, build command `npm install`, start command `npm run api`. Set `CLIENT_ORIGIN` to the full Vercel origin without a trailing slash. Configure Atlas and Gemini variables in Render. |
| Vercel Hobby | Vite, build command `npm run build`, output directory `client/dist`. Set `VITE_API_URL` to the full Render origin. Redeploy after updating the variable. |

Render may need time to wake after inactivity. If the API host needs a fixed
allowlist, use the outbound network details in your hosting dashboard.

## Verification

`npm test` runs the question-bank and mocked Gemini tests. `npm run build`
builds the React client. Run the local walkthrough in reference mode before
adding credentials.

## Interview notes

- React state tracks the current question and draft answers. Drafts live in the
  current page until the run is submitted.
- Express validates all five answers and keeps the Gemini key on the server.
- One Gemini request evaluates the whole interview. Saved reports can be opened
  again without spending AI quota.
- MongoDB uses a TTL index for report expiry and an atomic conditional update
  for the daily AI request limit.
