# InterviewAI

InterviewAI is a JavaScript project for AI-assisted mock interview practice. The current app is an image-free, responsive landing page introducing role-specific technical, behavioral, and HR interview preparation. The interview session, AI feedback, and progress-tracking flows are planned product features and are not implemented yet.

## Project structure

- `Client/` - React frontend built with Vite.
- `Server/` - Express API server.

## Requirements

- Node.js and npm

## Get started

Install dependencies from the repository root:

```sh
npm install
```

Start the frontend:

```sh
npm run dev
```

To run the API as well, start it in a second terminal:

```sh
npm run server
```

The frontend is served by Vite (by default at `http://localhost:5173`) and the API listens on port `5000` by default.

## Available scripts

Run these commands from the repository root:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Build the frontend for production. |
| `npm run preview` | Preview the production frontend build locally. |
| `npm run lint` | Run ESLint on the frontend. |
| `npm run server` | Start the Express API server. |

## API health check

With the API running, request `GET http://localhost:5000/api/health`. A successful response is:

```json
{
  "success": true,
  "message": "InterviewAI server is running"
}
```

## Configuration

The server reads optional settings from environment variables:

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `5000` | Port used by the Express server. |
| `CLIENT_URL` | `http://localhost:5173` | Allowed frontend origin for CORS. |

Create a local `.env` file in the repository root to override these values. Do not commit credentials or other secrets.
