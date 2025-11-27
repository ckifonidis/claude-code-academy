# Fitness App

A web-based fitness application for planning and tracking weekly exercise routines and nutritional meal plans.

## Features

- **Exercise Library**: 30+ pre-populated exercises organized by muscle group (Chest, Back, Shoulders, Arms, Legs, Core)
- **Meal Planning**: Track calories and macros (protein, carbs, fat) for each meal
- **2-Week Planning**: Create comprehensive workout and meal schedules
- **Step-by-Step Wizard**: Guided plan creation flow
- **Rest Day Management**: Explicitly mark rest days in your schedule
- **Responsive Design**: Works on both desktop and mobile devices

## Tech Stack

### Frontend
- React 18.3
- TypeScript 5.x
- Material UI 5.16
- React Router 6.x
- Vite 5.4
- Axios

### Backend
- Node.js 20.x
- Express 4.21
- TypeScript 5.x
- In-memory storage (session-based)

## Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

### Installation

1. Clone the repository and navigate to the fitness-app directory:
```bash
cd fitness-app
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

### Running the Application

1. Start the backend server (from the backend directory):
```bash
npm run dev
```
The backend will run on http://localhost:3001

2. In a new terminal, start the frontend (from the frontend directory):
```bash
npm run dev
```
The frontend will run on http://localhost:5173

3. Open your browser and navigate to http://localhost:5173

## Project Structure

```
fitness-app/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── context/    # React context providers
│   │   ├── pages/      # Page components
│   │   ├── services/   # API service functions
│   │   └── ...
│   └── ...
├── backend/            # Express backend API
│   ├── src/
│   │   ├── controllers/# Request handlers
│   │   ├── routes/     # API route definitions
│   │   ├── store/      # In-memory data store
│   │   ├── data/       # Pre-populated exercise data
│   │   └── ...
│   └── ...
└── shared/             # Shared TypeScript types
    └── types/
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/exercises | Get all exercises |
| GET | /api/exercises/:muscleGroup | Get exercises by muscle group |
| POST | /api/exercises | Create custom exercise |
| GET | /api/meals | Get all meals |
| POST | /api/meals | Create new meal |
| DELETE | /api/meals/:id | Delete a meal |
| GET | /api/plan | Get current plan |
| POST | /api/plan | Create new plan |
| PUT | /api/plan/day/:date | Update a specific day |
| DELETE | /api/plan | Delete current plan |
| GET | /api/config | Get user configuration |
| PUT | /api/config | Update configuration |

## Notes

- Data is stored in-memory and will be lost when the server restarts
- Session-based user identification (no authentication required)
- The exercise library comes pre-populated with 30 exercises (5 per muscle group)
