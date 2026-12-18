# CareerTrack – Job Application Tracker

A beginner-friendly MERN application for tracking job applications, interview progress, and outcomes.

## Features
- Create, view, edit, and delete job applications
- Track status: Applied, Interview, Assessment, Selected, Rejected
- Search by company or role and filter by status
- Dashboard statistics
- MongoDB persistence through Express REST APIs
- Form validation and API error handling

## Tech stack
React + Vite, Node.js, Express, MongoDB, Mongoose, Axios.

## Requirements
- Node.js 18+ and npm
- MongoDB Atlas account or a local MongoDB server

## 1. Configure the backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI`. Example:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careertrack
CLIENT_URL=http://localhost:5173
```
For MongoDB Atlas, use your Atlas connection string instead.

Start the backend:
```bash
npm run dev
```
The API runs at `http://localhost:5000`.

## 2. Configure the frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | List applications; optional `?status=Applied&search=Google` |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |
| GET | `/api/health` | Health check |

### Example POST body
```json
{
  "company": "Frigga Cloud",
  "role": "Software Developer Intern",
  "status": "Applied",
  "location": "Hyderabad",
  "jobType": "Internship",
  "package": "To be discussed",
  "appliedDate": "2026-12-18",
  "notes": "MERN practical assessment"
}
```

## Project structure
```text
CareerTrack/
├── client/                 # React frontend
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── App.css
└── server/                 # Express backend
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── server.js
```

## Testing checklist
- Add an application with valid details.
- Try submitting without a company or role; validation should stop it.
- Edit an existing application and confirm the change persists after refresh.
- Change status and use the status filter.
- Search by company and role.
- Delete an application and confirm it disappears.
- Stop MongoDB or use an invalid connection string and verify the server reports a database error.

## Code0 development log
Complete this section with your actual Code0 sessions while developing. Do not claim activities that were not performed.

| Activity | What Code0 helped with | What I independently verified | Outcome |
|---|---|---|---|
| 1. Project understanding | [Fill in] | [Fill in] | [Fill in] |
| 2. API implementation | [Fill in] | [Fill in] | [Fill in] |
| 3. React components | [Fill in] | [Fill in] | [Fill in] |
| 4. Debugging/refactoring | [Fill in] | [Fill in] | [Fill in] |
| 5. Testing | [Fill in] | [Fill in] | [Fill in] |

## Known limitations
- No user authentication; this starter is intended as a single-user local demo.
- No deployment configuration has been added yet.
- Package is stored as a text field and is not normalized to a currency.
- Add authentication and authorization before using this with multiple real users.

## Screenshots / demo
Add screenshots after running the application, then link them here.
