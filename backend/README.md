# Atlas Backend API

FastAPI-based backend for the Atlas platform.

## Endpoints
- `GET /` - Health check
- `GET /api/health` - API health status
- `POST /api/login` - User authentication
- `GET /api/events` - Fetch geopolitical events

## Tech Stack
- Python 3.11
- FastAPI
- PostgreSQL
- Redis

## Getting Started
```bash
pip install -r requirements.txt
uvicorn main:app --reload
```
