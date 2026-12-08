# SwiftParcel — Set A

Courier booking and tracking app for ITUE301. Stack: React + Vite, Express, MongoDB/Mongoose.

## Run locally

1. Install Node.js and MongoDB (local MongoDB or Atlas). Copy `.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
2. Backend: `cd backend && npm install && npm run seed && npm start` (API at `http://localhost:5000`). Register a customer in the UI. To create an agent, update that customer's `role` to `agent` in MongoDB.
3. Frontend: `cd frontend`, create `.env` with `VITE_API_URL=http://localhost:5000`, run `npm install && npm run dev`.
4. Build: `cd frontend && npm run build`. AgentPanel is imported with React.lazy and should appear as a separate generated chunk.

## API

Base path `/api/v1`. Includes register/login, hubs list/update, parcel booking/list/cancel/status. Passwords use bcrypt; protected endpoints use bearer JWTs. The API reaches **Level 2** of the Richardson Maturity Model: it uses resource-oriented URLs and HTTP verbs/status codes, but does not provide hypermedia controls.

## Measurements (record during practical)

Bundle sizes vary with installed dependency versions; fill this table from actual `npm run build` outputs. Capture the AgentPanel chunk and Network tab with Slow 3G as required.

| Build | Main JS bundle |
|---|---:|
| Before lazy loading | — |
| After lazy loading | — |

Record six actual Postman timings; do not substitute estimates.

| Request | 1 | 2 | 3 | Average |
|---|---:|---:|---:|---:|
| MISS (X-Cache: MISS) | — | — | — | — |
| HIT (X-Cache: HIT) | — | — | — | — |

Interpretation: a cache hit should avoid the MongoDB read and usually return faster; measured values depend on the local environment.

## Scaling analysis

With three processes, each node-cache holds a different copy, so hub changes can leave stale data in other instances; use shared Redis with coordinated invalidation. The in-process EventEmitter only reaches listeners in the instance that handled the request, so notifications can be lost on restart or routing; publish durable jobs/events to a shared queue or broker. The API stays stateless when shared state and work live outside each process.

## Evidence/report checklist

Capture the requested UI, API status/error, build chunk/network, cache headers, notification ordering, and MongoDB parcel screenshots into `[RollNo]_SetA_Report.pdf`. Add actual measurements above, then submit the public repository link and final commit SHA with the PDF.
