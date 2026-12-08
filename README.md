# SwiftParcel — Set A

Courier booking and tracking app for ITUE301. Stack: React + Vite, Express, MongoDB/Mongoose.

## Run locally

1. Install Node.js and MongoDB (local MongoDB or Atlas). Copy `.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
2. Backend: `cd backend && npm install && npm run seed && npm start` (API at `http://localhost:5000`). Register a customer in the UI. To create an agent, update that customer's `role` to `agent` in MongoDB.
3. Frontend: `cd frontend`, create `.env` with `VITE_API_URL=http://localhost:5000`, run `npm install && npm run dev`.
4. Build: `cd frontend && npm run build`. AgentPanel is imported with React.lazy and should appear as a separate generated chunk.

## API

Base path `/api/v1`. Includes register/login, hubs list/update, parcel booking/list/cancel/status. Passwords use bcrypt; protected endpoints use bearer JWTs. The API reaches **Level 2** of the Richardson Maturity Model: it uses resource-oriented URLs and HTTP verbs/status codes, but does not provide hypermedia controls.

## Measured performance

Bundle sizes below are from the recorded local Vite builds. Capture the AgentPanel chunk in the build output and the Network tab under Slow 3G for the PDF report.

| Build | Main JS bundle |
|---|---:|
| Before lazy loading (static AgentPanel import) | 267.91 kB (gzip 84.98 kB) |
| After lazy loading (current build) | 269.25 kB (gzip 85.55 kB) |

Current AgentPanel chunk: 0.52 kB (gzip 0.30 kB). The initial main bundle is similar in size because AgentPanel is small; lazy loading makes it a separate chunk that is fetched only when `/agent` opens.

The six timings below were recorded in Postman on the local setup.

| Request | 1 | 2 | 3 | Average |
|---|---:|---:|---:|---:|
| MISS (X-Cache: MISS) | 15 ms | 5 ms | 7 ms | 9 ms |
| HIT (X-Cache: HIT) | 4 ms | 6 ms | 5 ms | 5 ms |

Interpretation: these local samples show HIT averaging 5 ms versus 9 ms for MISS, consistent with avoiding the MongoDB read; timings vary with machine and database load.

## Scaling analysis

With three processes, each node-cache holds a different copy, so hub changes can leave stale data in other instances; use shared Redis with coordinated invalidation. The in-process EventEmitter only reaches listeners in the instance that handled the request, so notifications can be lost on restart or routing; publish durable jobs/events to a shared queue or broker. The API stays stateless when shared state and work live outside each process.

## Evidence/report checklist

Include the requested UI, API status/error, build chunk/network, cache headers, notification ordering, and MongoDB parcel screenshots in `24DCE049_SetA_Report.pdf`. Submit the public repository link and final commit SHA with the PDF.
