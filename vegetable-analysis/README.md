# Vegi Platform
Vegi — AI-powered vegetable analysis platform that helps farmers, vendors, and consumers analyze vegetables using images.

## Features
- Vegetable Detection (Tomato, Potato, Carrot, Bell Pepper, Cucumber)
- Freshness Analysis (Fresh, Medium Fresh, Spoiled)
- Quality Grading (A, B, C)
- Disease Detection
- Nutrition Information
- User Dashboard & Analysis History

## Tech Stack
- Frontend: React.js (Vite), Tailwind CSS v4, Framer Motion, Recharts, Context API
- Backend: Flask, OpenCV, PyTorch, SQLite, SQLAlchemy, JWT Authentication

## Setup Instructions

### Backend (Server)
1. `cd server`
2. Create virtual environment: `python -m venv venv`
3. Activate virtual environment:
   - Mac/Linux: `source venv/bin/activate`
   - Windows: `venv\Scripts\activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Run the server: `python app.py` (Runs on http://localhost:5000)

### Frontend (Client)
1. `cd client`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev` (Runs on http://localhost:5173 or similar)

## API Documentation
### Authentication
- `POST /api/register`
  - Body: `{ "username": "user", "password": "password" }`
- `POST /api/login`
  - Body: `{ "username": "user", "password": "password" }`
  - Returns: `{ "token": "jwt...", "username": "user" }`

### Analysis
- `POST /api/analyze`
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data` with `image` file.
  - Returns: `{ "message": "...", "results": {...}, "history_id": 1 }`

### History
- `GET /api/history`
  - Headers: `Authorization: Bearer <token>`
  - Returns list of past analyses.
- `GET /api/report/:id`
  - Headers: `Authorization: Bearer <token>`
  - Returns specific report details.

## Deployment Guide

### Backend Deployment (Heroku / Render)
1. Ensure `gunicorn` is installed: `pip install gunicorn` and add to `requirements.txt`.
2. Create a `Procfile` in the `server` directory: `web: gunicorn app:app`
3. Deploy the `server` folder to Render/Heroku and set the environment variables (e.g., `SECRET_KEY`).
4. Ensure the database path works in production (e.g., use PostgreSQL instead of SQLite via `SQLALCHEMY_DATABASE_URI`).

### Frontend Deployment (Vercel / Netlify / Vercel)
1. In the `client` directory, ensure the API URL points to your production backend. You can use an environment variable (e.g. `VITE_API_URL`).
2. Run `npm run build` to generate the `dist` folder.
3. Deploy the `client` folder directly to Vercel or Netlify. Provide `npm install` and `npm run build` as build commands.
