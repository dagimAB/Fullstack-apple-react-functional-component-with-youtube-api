# Apple Home Page (React) — README

Short project summary
- A minimal, responsive clone of Apple's home page built with React (functional components + hooks) and React Router.
- Integrates YouTube API to display product videos.
- Includes a small backend that serves product data for the /iphones and /iphones/:id routes (IDs 1–3). The backend fetch logic is present but currently commented in the project — instructions below explain how to enable it.

Features
- Home page layout similar to Apple's hero/product sections
- Client-side routing: /, /iphones, /iphones/:id
- YouTube videos embedded via the YouTube Data API (by video ID or search)
- Backend API that returns JSON for iPhone listings and detail pages
- Simple, componentized functional React code (hooks only)

Tech stack
- Frontend: React (functional components + hooks), React Router, fetch/axios
- Backend: Node.js + Express (simple JSON endpoints)
- YouTube Data API v3 (API key required)

Getting started

Prerequisites
- Node.js >= 14 and npm/yarn
- A YouTube Data API key (Google Cloud Console)

Repository layout (example)
- Client/             # React app
    - src/
        - components/
        - pages/
        - App.js
        - index.js
    - .env               # REACT_APP_YOUTUBE_API_KEY, REACT_APP_BACKEND_URL
- Server/             # Express backend (optional)
    - server.js
    - data.json
    - package.json
- README.md

Environment variables
- Client/.env
    - REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key
    - REACT_APP_BACKEND_URL=http://localhost:5000    # or deployed URL
- Server/.env (if used)
    - PORT=5000

Install and run (frontend)
1. cd Client
2. npm install
3. Create Client/.env with REACT_APP_YOUTUBE_API_KEY and REACT_APP_BACKEND_URL
4. npm start

Install and run (backend)
1. cd Server
2. npm install
3. Create Server/.env (optional) with PORT
4. npm start
     or for development: npm run dev (if using nodemon)

API (Server) — available endpoints
- GET /api/iphones
    - Returns: JSON array of 3 iPhone objects
    - Example item:
        {
            "id": 1,
            "name": "iPhone Example",
            "price": "$999",
            "summary": "Short description",
            "images": ["..."],
            "youtubeVideoId": "VIDEO_ID",
            "specs": { "display": "...", "battery": "..." }
        }
- GET /api/iphones/:id  (id = 1, 2, 3)
    - Returns detail object for the requested id
    - 404 if not found

Notes about commented backend code
- The frontend currently contains commented code that fetches data from the backend (for offline/demo reasons the app may use local mocks).
- To enable real backend data:
    - Start the backend server (see steps above).
    - In the React client code, locate the files where fetch/axios calls are commented (search for /* fetch or // fetch ... or "mock data" comments).
    - Uncomment the fetch/axios calls and comment out or remove the static/mock data sections.
    - Ensure REACT_APP_BACKEND_URL is set in Client/.env and the client is restarted.
    - If running client and server on different ports, enable CORS in the server (the Server includes simple CORS middleware by default).

YouTube integration
- The client uses REACT_APP_YOUTUBE_API_KEY to search or embed videos.
- If embedding a single video, store its videoId in the backend data (youtubeVideoId) and use an iframe or react-youtube to render.
- If using the search endpoint, limit requests and store results if needed to avoid quota issues.

Development tips
- Use React DevTools and network tab to debug API calls.
- Keep YouTube API key secret — do not check .env into source control.
- For deployment, replace REACT_APP_BACKEND_URL with the production API URL.

Troubleshooting
- 401/403 from YouTube: confirm API key and billing/quota on Google Console.
- CORS errors: enable CORS on the server (npm package cors or simple header).
- Backend still commented: ensure files edited are saved and client rebuilt.

Contributing
- Small project — open an issue or submit a PR with improvements (UI, accessibility, caching, tests).

License
- MIT (or choose preferred license)

Contact
- Document is minimal; follow code comments for exact file paths and uncomment instructions.

Enjoy building and customizing the clone.
