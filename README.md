<div align="center">

# ATLAS

### Career discovery that starts with the person, not the job title.

Atlas is a full-stack career discovery and planning app for students and early-career professionals. Build a learner profile, explore roles, compare options, spot skill gaps, and turn a career goal into a practical plan.

**React + Vite** · **FastAPI + Python** · **Gemini API (optional)**

[Explore the product tour](#product-tour) · [See every feature](#feature-by-feature) · [Understand the architecture](#architecture) · [Run Atlas locally](#run-locally)

</div>

---

## Why Atlas

Choosing a career is rarely a single search. People need to understand which roles fit their background, what the work looks like, how to compare alternatives, and what they can do next. Atlas brings those decisions into one guided experience and keeps the learner's degree, self-rated skills, and goal in view throughout.

## Product tour

### Landing page

The desktop landing screen introduces Atlas, its career-discovery promise, and the main product areas. This is a crop from an actual run of the app in an independent headless browser.

![Atlas landing page showing the product identity, career-discovery headline, primary call to action, and feature links](docs/screenshots/raw/01-landing-page.png)

### Feature walkthrough

These are **actual screenshots of the running Atlas application**, captured in an independent headless browser. The sample profile is Alex, a B.Com learner exploring Financial Analyst roles. Captures use the project's local FastAPI fallback mode, so the gallery shows the real interface and its built-in demo responses. Each panel combines two original screen captures; the full-size captures are linked below each collage.

### 1 · Set up a learner profile

![Two real Atlas onboarding screens: the degree-matched skill confidence step and the final optional career goal step](docs/screenshots/gallery/01-profile-setup.png)

Full-size captures: [rate degree-matched skills](docs/screenshots/raw/13-onboarding-skills.png) · [set a career goal](docs/screenshots/raw/14-onboarding-goal.png)

### 2 · Discover careers and inspect a role

![Two real Atlas screens: a B.Com dashboard with six suggested careers and a detailed Financial Analyst Career Explorer report](docs/screenshots/gallery/02-discover-careers.png)

Full-size captures: [dashboard recommendations](docs/screenshots/raw/03-dashboard.png) · [career detail report](docs/screenshots/raw/04-career-explorer.png)

### 3 · Look beyond familiar job titles

![Two real Atlas screens: degree-aware Hidden Careers results and the Day in the Life search experience with outbound resource links](docs/screenshots/gallery/03-explore-the-work.png)

Full-size captures: [Hidden Careers results](docs/screenshots/raw/05-hidden-careers.png) · [Day in the Life results](docs/screenshots/raw/06-day-in-life.png)

### 4 · Find a direction and identify the gap

![Two real Atlas screens: four career quiz matches with reasons and first steps, alongside skill-gap readiness, existing strengths, missing skills, certifications, and project ideas](docs/screenshots/gallery/04-assess-your-fit.png)

Full-size captures: [career quiz matches](docs/screenshots/raw/15-career-quiz-results.png) · [skill-gap analysis](docs/screenshots/raw/08-skill-gap.png)

### 5 · Turn a goal into a plan and compare paths

![Two real Atlas screens: an eight-week learning roadmap with deliverables and a six-metric Career Battle comparison](docs/screenshots/gallery/05-plan-and-compare.png)

Full-size captures: [weekly roadmap](docs/screenshots/raw/09-roadmap.png) · [career comparison](docs/screenshots/raw/10-career-battle.png)

### 6 · Compare global context and ask for guidance

![Two real Atlas screens: six-country salary and cost-of-living comparison and a profile-aware AI Mentor conversation](docs/screenshots/gallery/06-global-context-and-mentor.png)

Full-size captures: [global salary comparison](docs/screenshots/raw/11-global-salaries.png) · [AI Mentor conversation](docs/screenshots/raw/12-ai-mentor.png)

## Feature-by-feature

| Feature | Route | What the learner can do |
|---|---|---|
| Landing page | `/` | Understand the product, start profile setup, or return to the saved profile in this browser. |
| Profile setup | `/onboarding` | Add a name and education background, rate relevant skills, add custom skills, and optionally name a goal. |
| Dashboard | `/dashboard` | Review six degree-aware career suggestions, salary context, demand labels, and relevant skills. |
| Career Explorer | `/explorer` | Search a role and review its work, entry paths, skills, salary bands, employers, remote context, and outlook. |
| Hidden Careers | `/hidden` | Find less familiar roles with a description, pay range, demand signal, and suggested path. |
| Day in the Life | `/day-in-life` | Find videos and written resources about the day-to-day work behind a career. |
| Career Match Quiz | `/quiz` | Answer eight questions and get career matches, fit explanations, and suggested first steps. |
| Skill Gap Detector | `/skill-gap` | Compare current skills with a target role and identify skills, certifications, and projects to work on. |
| Learning Roadmap | `/roadmap` | Generate a week-by-week plan with topics, deliverables, resources, and in-page completion tracking. |
| Career Battle | `/battle` | Compare two roles across six career decision factors and review a scored verdict. |
| Global Salaries | `/salary` | Compare salary ranges and cost-of-living context across six countries. |
| AI Mentor | `/mentor` | Ask profile-aware questions about career choices, learning, interviews, or switching paths. |

### 1. Landing page, profile setup, and dashboard

The landing page introduces the product and offers **Start exploring**, **Sign up free**, and **Log in** actions. Sign-up opens onboarding; log-in returns to the dashboard when a profile already exists in that browser, or routes to onboarding if it does not. Onboarding has four steps: name, degree or background, skill confidence, and an optional career goal. Atlas requests skills relevant to the entered background, then lets the learner mark each **Not yet**, **Somewhat**, or **Confident** and add their own skills. The dashboard uses that profile to present six suggested directions, brief reasons, demand signals, salary ranges, and relevant foundational skills. Selecting a suggestion opens its Career Explorer report. The sidebar can reopen profile editing; its log-out action asks for confirmation and then clears the local profile and cached recommendations.

### 2. Career Explorer and Hidden Careers

Career Explorer accepts any role name or a suggested search. Its report groups a role overview and future outlook with responsibilities, education or entry routes, skills, entry/mid/senior salary bands, example employers, and remote-work context.

Hidden Careers uses the learner background to surface less obvious options. Each result includes what the role does, an indicative salary, a demand label, and a possible entry path. Learners can request another set or open a role in Career Explorer.

### 3. Day in the Life

Search a career to see video and written resources with titles, creators, summaries, and outbound links. With a Gemini API key, the backend uses Google Search grounding to curate current resources. In fallback mode Atlas supplies direct YouTube, Google, and Reddit searches, rather than claiming to have curated live results inside the app.

### 4. Career Match Quiz

The eight questions cover problem solving, preferred work, computer use, numbers, presenting, project preferences, routine, and career priorities. The results show match percentages, explanations, and a practical first step for each career. A result can be opened in Career Explorer, and the quiz can be retaken.

### 5. Skill Gap Detector and Learning Roadmap

Skill Gap Detector starts with profile skills and the learner's goal, both editable before analysis. It reports readiness, skills already present, skills to develop, possible certifications, and portfolio project ideas. The **Generate my roadmap** action carries the chosen career into the roadmap flow.

Learning Roadmap takes a goal, current level, hours per week, and a duration of 4, 6, 8, 12, or 16 weeks. Each week includes a focus, topics, a practical deliverable, and resource suggestions. Week cards can be marked complete, updating a progress bar for the current page session.

### 6. Career Battle and Global Salaries

Career Battle compares average salary, entry difficulty, work-life balance, five-to-ten-year growth, remote friendliness, and competition. It displays both scores and notes, totals the points, and provides a short verdict. The interface clarifies that a higher entry-difficulty score means easier entry, while a higher competition score means a less crowded path.

Global Salaries compares annual USD estimates and local pay ranges for India, the United States, Germany, the United Kingdom, Singapore, and Canada. It also shows a cost-of-living index where New York equals 100, country notes, and a summary insight.

### 7. AI Mentor

The mentor opens with the learner's background and offers starter prompts for common career questions. Messages include the current conversation and profile context in the API request. Conversation history is kept in the active page; it is not saved to an account or synced across devices.

## Architecture

Atlas is a browser-first single-page application backed by a small JSON API. The frontend owns navigation and interaction state; FastAPI owns request validation and feature orchestration; an optional Gemini adapter supplies generated content. Every AI-backed endpoint also has a feature-specific local fallback, so core journeys remain usable in a demo without an API key or when a provider response cannot be used.

```mermaid
flowchart LR
  subgraph Browser[Browser]
    Pages[React pages and routes]
    Client["frontend/src/api.js<br/>JSON fetch helper"]
    Store[(localStorage profile and dashboard cache)]
    Pages <--> Store
    Pages --> Client
  end
  subgraph Dev[Local development]
    Vite["Vite dev server<br/>/api proxy"]
  end
  subgraph API[FastAPI service]
    Route[Feature route handlers]
    Model[Pydantic request models]
    AI["backend/ai.py<br/>Gemini adapter"]
    Fallback["backend/fallback.py<br/>Feature fallbacks"]
    Model --> Route
    Route --> AI
    Route -. key missing, provider error, or unusable JSON .-> Fallback
  end
  Client -->|POST JSON /api/*| Vite
  Vite -->|proxy to localhost:8000| Model
  AI -->|HTTPS REST, JSON or text| Gemini[Google Gemini API]
  AI -. Day in the Life grounding .-> Search[Google Search via Gemini]
  Route -->|JSON response| Vite
  Vite --> Client
  Client --> Pages
```

### Request lifecycle

1. A page calls the shared `post()` helper with a feature path and a JavaScript object. The helper serializes the body as JSON, sends a `POST` request under `/api`, checks the HTTP status, and parses the JSON response.
2. During local development, Vite forwards `/api` requests to FastAPI on port `8000`. FastAPI matches the route and parses the body into a Pydantic request model before calling the feature handler.
3. A handler creates the feature prompt and calls `backend/ai.py`. When configured, this adapter sends the request to Gemini's REST API using the API key from the backend environment. Structured features request JSON output and parse the returned JSON; the mentor requests plain text. Day in the Life uses Gemini's Google Search grounding so resource URLs can come from search results.
4. If the key is absent, the provider request fails, or a JSON response cannot be parsed, the handler calls the corresponding function in `backend/fallback.py`. The fallback module contains degree-aware and feature-specific demo responses; it does not require a database or external AI service.
5. FastAPI returns the result to the page, which renders it in the current route. The API key stays on the backend and is never sent to browser code.

### Frontend responsibilities

- `frontend/src/App.jsx` declares the landing, onboarding, and protected feature routes. The protected route checks for a browser profile before rendering the application shell.
- `frontend/src/pages/` contains the feature experiences. Pages own their interaction state and call the API helper when a feature needs data.
- `frontend/src/api.js` centralizes JSON requests and the profile read, save, and clear helpers. It also formats skill ratings for prompt context.
- `frontend/src/components/ui.jsx` provides shared UI components, while `frontend/src/styles.css` holds the application styling.
- The profile and cached degree insights use `localStorage` keys `atlas_profile` and `atlas_degree_insights`. Mentor conversation history, quiz answers, and roadmap completion state are page-session state.

### Backend responsibilities

- `backend/main.py` defines the FastAPI application, Pydantic input models, health check, and feature endpoints. It coordinates prompts, provider calls, and fallback selection.
- `backend/ai.py` is the provider boundary. It loads backend environment configuration, calls Gemini over HTTPS, parses JSON replies, and supports the grounded search request used by Day in the Life.
- `backend/fallback.py` supplies feature response functions when Gemini is not configured or available. Degree classification keeps fallback career and skill suggestions related to the learner's background.
- `backend/requirements.txt` declares the Python runtime dependencies; `frontend/package.json` declares the React and Vite toolchain.

### Data and deployment boundary

Atlas currently has no server-side database, user account service, or hosted production deployment. Browser profile data and cached dashboard recommendations stay in that browser's local storage; other page state is temporary. The API is stateless between requests and receives the relevant profile context in request bodies. Vite's `/api` proxy is a local development convenience, so a deployed frontend would need a separately hosted API and an equivalent production routing/CORS configuration. The current FastAPI configuration allows cross-origin requests broadly and does not implement authentication; treat this project as a portfolio/demo application rather than a production-hardened service.

### Technology

| Layer | Implementation |
|---|---|
| Frontend | React 18, React Router, Vite, custom responsive CSS and UI components |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| AI integration | Google Gemini REST API via `requests`; JSON responses and Google Search grounding |
| Profile storage | Browser `localStorage`; no account service or shared database |
| Local development | npm, Python virtual environment, Vite API proxy |

### API reference

All feature routes accept JSON `POST` requests. Request and response schemas are also available from FastAPI at `/docs`.

| Endpoint | Input | Response purpose |
|---|---|---|
| `GET /api/health` | — | Backend status and whether a Gemini key is configured. |
| `POST /api/degree-skills` | `degree` | Skills used to seed the onboarding confidence step. |
| `POST /api/degree-insights` | `degree`, `interests` | Career cards and foundational skills for the dashboard. |
| `POST /api/explore` | `career` | Structured career report. |
| `POST /api/hidden-careers` | `degree`, `interests` | Degree-aware less familiar career options. |
| `POST /api/day-in-life` | `career` | External workday resources or fallback search links. |
| `POST /api/quiz` | `answers` | Career matches with fit explanations and first steps. |
| `POST /api/skill-gap` | `current_skills`, `dream_career` | Readiness, existing and missing skills, certifications, and project suggestions. |
| `POST /api/roadmap` | `goal`, `weeks`, `hours_per_week`, `current_level` | Week-by-week learning plan. |
| `POST /api/battle` | `career_a`, `career_b` | Six-factor career score comparison and verdict. |
| `POST /api/salary` | `career` | Six-country salary and cost-of-living comparison. |
| `POST /api/mentor` | `message`, `history`, `profile` | Mentor response using the current profile and conversation context. |

## Run locally

### Prerequisites

- Python 3.10 or newer
- Node.js 18 or newer and npm
- Gemini API key for live Gemini features (optional; built-in fallback mode works without it)

### 1. Start FastAPI

From the project root, open a terminal and run:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

On macOS or Linux, activate the environment with `source .venv/bin/activate`.

### 2. Start Vite

Open a second terminal from the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The FastAPI health endpoint is `http://localhost:8000/api/health`, and interactive API docs are at `http://localhost:8000/docs`.

### 3. Enable Gemini (optional)

Copy `backend/.env.example` to `backend/.env`, add your own Google AI Studio key, and restart FastAPI:

```dotenv
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-3.5-flash
```

Keep `backend/.env` private; it is excluded from Git. Without a key, built-in fallback responses are used. Fallback values are examples, not live salary research. Verify salary, demand, and career requirements using current authoritative sources before relying on them.

## Data and current scope

Atlas has no production sign-in, account system, shared database, or public hosted deployment. Profile details and cached dashboard recommendations are stored in the current browser's `localStorage`. Quiz answers, mentor messages, and roadmap checkmarks are temporary page state. Data is not synced between devices. Do not enter private or sensitive information.

## Repository structure

```text
backend/
  main.py             FastAPI routes and request models
  ai.py               Gemini REST and Google Search grounding
  fallback.py         Feature-specific fallback responses
  requirements.txt    Python dependencies
  .env.example        Gemini configuration template
frontend/
  src/App.jsx         Landing page, route guard, and navigation
  src/api.js          API helper and browser profile storage
  src/components/     Shared interface components
  src/pages/          Feature screens
  src/styles.css      Application design system
  vite.config.js      Local API proxy
docs/
  screenshots/
    raw/              Original captures from each feature screen
    gallery/          Six two-screen product-tour collages
```

## About

Built by **Nagashree Avadhani** as a full-stack portfolio project exploring personalized career guidance, AI-assisted product design, and resilient API integration.

