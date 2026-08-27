# 🚙 Jeep Inventory Manager — Simple MERN App

A minimal MERN stack (MongoDB, Express, React, Node) CRUD app for managing jeeps.
Each jeep has **four tires** (Front-Left, Front-Right, Rear-Left, Rear-Right), each with
its own condition — matching the four CRUD operations: **C**reate, **R**ead, **U**pdate, **D**elete.

No Docker included — run everything locally with Node + MongoDB.

## Folder structure

```
mern-jeep-app/
├── backend/
│   ├── models/Jeep.js
│   ├── routes/jeepRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/JeepForm.jsx
    │   ├── components/JeepList.jsx
    │   ├── App.jsx
    │   ├── api.js
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Prerequisites

- Node.js v18+ (`node -v`)
- MongoDB running locally, OR a MongoDB Atlas connection string
  - Local install: https://www.mongodb.com/docs/manual/installation/
  - Or just run: `mongod` (if installed) to start the local server on port 27017

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` if needed (defaults to a local MongoDB at `mongodb://127.0.0.1:27017/jeepDB`):

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jeepDB
```

Start the backend:

```bash
npm run dev
```

You should see:
```
MongoDB connected
Server running on port 5000
```

Test it directly: open `http://localhost:5000/api/jeeps` in your browser — should return `[]`.

## 2. Frontend setup

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
npm run dev
```

Vite will print a local URL, typically:
```
http://localhost:5173
```

Open that in your browser. You should see the Jeep Inventory Manager UI.

## 3. Using the app

- **Create**: Fill the form (name, model, year, color, price, and the 4 tire conditions) and click "Add Jeep".
- **Read**: All jeeps load automatically and display as cards.
- **Update**: Click "Edit" on a card, change fields (including individual tire conditions), then "Update Jeep".
- **Delete**: Click "Delete" on a card to remove it.

## API Reference (backend only)

| Method | Endpoint            | Description        |
|--------|----------------------|---------------------|
| GET    | /api/jeeps            | Get all jeeps       |
| GET    | /api/jeeps/:id         | Get one jeep        |
| POST   | /api/jeeps             | Create a jeep       |
| PUT    | /api/jeeps/:id         | Update a jeep       |
| DELETE | /api/jeeps/:id         | Delete a jeep       |

Example POST body:
```json
{
  "name": "Wrangler Rubicon",
  "model": "Rubicon 4xe",
  "year": 2024,
  "color": "Sarge Green",
  "price": 55000,
  "tires": {
    "frontLeft": "New",
    "frontRight": "New",
    "rearLeft": "Good",
    "rearRight": "Good"
  }
}
```

## Troubleshooting

- **"Could not reach the backend"** in the UI → make sure the backend is running on port 5000.
- **MongoDB connection error** → make sure `mongod` is running locally, or update `MONGO_URI` in `.env` to your Atlas connection string.
- **Port conflicts** → change `PORT` in `backend/.env` and update `API_BASE` in `frontend/src/api.js` to match.

## Notes

- This is intentionally minimal (no auth, no Docker, no TypeScript) so it's easy to read and extend.
- Add a Dockerfile yourself whenever you're ready — the app doesn't assume any container setup.
