# SplitSmart

A responsive shared expense management application
built with ReactJS and Python FastAPI.

## Technology Stack

- ReactJS
- TypeScript
- Vite
- Tailwind CSS
- Python
- FastAPI

## Project Structure

- frontend/ - React application
- backend/ - FastAPI application

## Frontend Setup

    cd frontend
    npm ci
    cp .env.example .env
    npm run dev

## Backend Setup

    cd backend
    python3.12 -m venv .venv
    source .venv/bin/activate
    python -m pip install -r requirements.txt
    cp .env.example .env
    python -m uvicorn app.main:app --reload

## Development URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Swagger: http://localhost:8000/docs

## Current Version

0.1.0

## Development Status

Initial project setup.
Features will be implemented incrementally.