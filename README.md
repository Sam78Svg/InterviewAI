# InterviewAI

InterviewAI is a JavaScript MERN application for AI-powered, text-first mock interviews. The current frontend uses Vite and CSS-built artwork rather than copied imagery.

## Run locally

From the repository root:

```sh
npm install
npm run dev
```

The frontend lives in `Client/`. Root scripts forward frontend commands to that Vite app:

```sh
npm run build
npm run lint
npm run preview
```

The Express server is started separately with `npm run server`. Verify it at `GET http://localhost:5000/api/health`, which returns:

```json
{
  "success": true,
  "message": "InterviewAI server is running"
}
```

The initial product scope is text-based role-specific technical, behavioral, and HR interview practice. Resume analysis and voice sessions are later roadmap items.
