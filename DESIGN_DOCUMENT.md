# Fitness App - Design Document

## Document Info

| Field | Value |
|-------|-------|
| Version | 1.0 |
| Status | Draft |
| Last Updated | 2025-11-27 |

---

# Part 1: Functional Specifications

## 1.1 Overview

### Purpose
A web-based fitness application that enables users to plan and track their weekly exercise routines and nutritional meal plans over a 2-week period.

### Target Users
Individuals looking to organize their fitness and nutrition schedules in a simple, guided manner.

### Key Value Proposition
- Unified planning for both exercise and meals
- Step-by-step wizard simplifies the planning process
- Pre-populated exercise library reduces setup time
- Nutritional tracking with macro information

---

## 1.2 User Stories

### Exercise Management
| ID | User Story | Priority |
|----|------------|----------|
| US-01 | As a user, I want to browse exercises by muscle group so I can find relevant workouts | High |
| US-02 | As a user, I want to see exercise details (sets, reps, duration, difficulty) so I can plan effectively | High |
| US-03 | As a user, I want to add custom exercises to the library so I can include my preferred workouts | Medium |
| US-04 | As a user, I want to assign exercises to specific days so I can create a weekly routine | High |

### Meal Planning
| ID | User Story | Priority |
|----|------------|----------|
| US-05 | As a user, I want to configure the number of meals per day (3-5) so it matches my eating schedule | High |
| US-06 | As a user, I want to add meals with nutritional info (calories, macros) so I can track my intake | High |
| US-07 | As a user, I want to assign meals to specific days and time slots so I can plan my nutrition | High |

### Weekly Planning
| ID | User Story | Priority |
|----|------------|----------|
| US-08 | As a user, I want to use a wizard to create my 2-week plan so the process is guided and simple | High |
| US-09 | As a user, I want to mark specific days as rest days so I can schedule recovery time | High |
| US-10 | As a user, I want to view my complete 2-week plan at a glance so I can see my schedule | High |
| US-11 | As a user, I want to edit my plan after creation so I can make adjustments | Medium |

---

## 1.3 Feature Specifications

### 1.3.1 Exercise Library

**Description:** A browsable collection of exercises organized by muscle group.

**Muscle Groups (6 categories):**
1. Chest
2. Back
3. Shoulders
4. Arms
5. Legs
6. Core

**Exercise Data Model:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Unique identifier |
| name | string | Yes | Exercise name |
| muscleGroup | enum | Yes | One of the 6 muscle groups |
| description | string | Yes | How to perform the exercise |
| sets | number | Yes | Recommended number of sets |
| reps | number | Yes | Recommended reps per set |
| duration | number | No | Duration in minutes (for timed exercises) |
| difficulty | enum | Yes | Easy, Medium, Hard |
| isCustom | boolean | Yes | Whether user-created |

**Behaviors:**
- Library loads with pre-populated exercises (minimum 5 per muscle group)
- Users can filter exercises by muscle group
- Users can search exercises by name
- Users can add custom exercises
- Custom exercises are stored in session

---

### 1.3.2 Meal Planning

**Description:** System for planning daily meals with nutritional information.

**Meal Configuration:**
- Users can configure 3, 4, or 5 meals per day
- Default meal slots: Breakfast, Lunch, Dinner (+ Snack 1, Snack 2 if configured)

**Meal Data Model:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Unique identifier |
| name | string | Yes | Meal name |
| mealType | enum | Yes | Breakfast, Lunch, Dinner, Snack |
| calories | number | Yes | Total calories |
| protein | number | Yes | Protein in grams |
| carbs | number | Yes | Carbohydrates in grams |
| fat | number | Yes | Fat in grams |

**Behaviors:**
- Users create meals with nutritional information
- Meals can be reused across multiple days
- Daily nutritional totals are calculated and displayed

---

### 1.3.3 Rest Days

**Description:** Explicit rest day management for recovery scheduling.

**Behaviors:**
- Users can mark any day as a rest day
- Rest days cannot have exercises assigned
- Rest days can still have meals assigned
- Visual indicator distinguishes rest days from workout days
- Wizard prompts user to select rest days before exercise assignment

---

### 1.3.4 Weekly Plan Wizard

**Description:** Step-by-step guided flow for creating a 2-week plan.

**Wizard Steps:**

| Step | Name | Description |
|------|------|-------------|
| 1 | Welcome | Introduction and overview of the planning process |
| 2 | Configure Meals | Set number of meals per day (3-5) |
| 3 | Select Rest Days | Mark which days are rest days for the 2-week period |
| 4 | Assign Exercises | For each workout day, select exercises from library |
| 5 | Plan Meals | For each day, assign meals to configured slots |
| 6 | Review | View complete plan summary before confirmation |
| 7 | Confirmation | Plan saved, redirect to dashboard |

**Navigation:**
- Back/Next buttons for step navigation
- Progress indicator showing current step
- Users can jump to previous steps to edit
- Validation prevents advancing with incomplete required fields

---

### 1.3.5 Plan Dashboard

**Description:** Overview of the current 2-week plan.

**Views:**
- **Calendar View:** 14-day grid showing exercises and meals per day
- **Day Detail View:** Expanded view of a single day's schedule

**Features:**
- Visual distinction between workout days and rest days
- Daily summary: exercise count, total calories, macro totals
- Click to expand day details
- Edit capabilities for individual days

---

## 1.4 Screen Inventory

| Screen | Route | Description |
|--------|-------|-------------|
| Home | `/` | Landing page with option to start wizard or view plan |
| Wizard | `/wizard` | Multi-step plan creation wizard |
| Dashboard | `/dashboard` | 2-week plan overview |
| Day Detail | `/day/:date` | Single day detailed view |
| Exercise Library | `/exercises` | Browse and manage exercises |
| Add Exercise | `/exercises/new` | Form to create custom exercise |
| Meal Library | `/meals` | Browse and manage meals |
| Add Meal | `/meals/new` | Form to create new meal |

---

## 1.5 Business Rules

| ID | Rule |
|----|------|
| BR-01 | A day marked as rest cannot have exercises assigned |
| BR-02 | Meals per day must be between 3 and 5 |
| BR-03 | Plan duration is fixed at 14 days (2 weeks) |
| BR-04 | Each workout day should have at least 1 exercise assigned |
| BR-05 | Each day should have meals assigned for all configured meal slots |
| BR-06 | Custom exercises persist only for the current session |
| BR-07 | Nutritional values must be non-negative numbers |
| BR-08 | Exercise sets and reps must be positive integers |

---

# Part 2: Technical Specifications

## 2.1 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (Browser)                      │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                  React Application                       ││
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐              ││
│  │  │  Pages   │  │Components│  │  Hooks   │              ││
│  │  └──────────┘  └──────────┘  └──────────┘              ││
│  │  ┌──────────────────────────────────────┐              ││
│  │  │         State Management             │              ││
│  │  │      (React Context + Hooks)         │              ││
│  │  └──────────────────────────────────────┘              ││
│  └─────────────────────────────────────────────────────────┘│
│                              │                               │
│                         HTTP/REST                            │
│                              │                               │
└──────────────────────────────┼───────────────────────────────┘
                               │
┌──────────────────────────────┼───────────────────────────────┐
│                        Backend Server                         │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                Express.js Application                    │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐              │ │
│  │  │  Routes  │  │Controllers│ │ Services │              │ │
│  │  └──────────┘  └──────────┘  └──────────┘              │ │
│  │  ┌──────────────────────────────────────┐              │ │
│  │  │        In-Memory Data Store          │              │ │
│  │  └──────────────────────────────────────┘              │ │
│  └─────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────┘
```

---

## 2.2 Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI framework |
| TypeScript | 5.x | Type safety |
| Material UI | 5.x | Component library |
| React Router | 6.x | Client-side routing |
| Axios | 1.x | HTTP client |
| Vite | 5.x | Build tool and dev server |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20.x LTS | Runtime environment |
| Express | 4.x | Web framework |
| TypeScript | 5.x | Type safety |
| UUID | 9.x | ID generation |
| CORS | 2.x | Cross-origin requests |
| Express Session | 1.x | Session management |

---

## 2.3 Project Structure

```
/fitness-app
├── /frontend
│   ├── /src
│   │   ├── /components        # Reusable UI components
│   │   │   ├── /common        # Generic components (Button, Card, etc.)
│   │   │   ├── /exercise      # Exercise-related components
│   │   │   ├── /meal          # Meal-related components
│   │   │   ├── /wizard        # Wizard step components
│   │   │   └── /layout        # Layout components (Header, Footer)
│   │   ├── /pages             # Route page components
│   │   ├── /hooks             # Custom React hooks
│   │   ├── /context           # React context providers
│   │   ├── /services          # API service functions
│   │   ├── /types             # TypeScript type definitions
│   │   ├── /utils             # Utility functions
│   │   ├── /data              # Static data (pre-populated exercises)
│   │   ├── App.tsx            # Root component
│   │   ├── main.tsx           # Entry point
│   │   └── theme.ts           # Material UI theme config
│   ├── /public                # Static assets
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── /backend
│   ├── /src
│   │   ├── /routes            # Express route definitions
│   │   ├── /controllers       # Request handlers
│   │   ├── /services          # Business logic
│   │   ├── /models            # Data models/interfaces
│   │   ├── /middleware        # Express middleware
│   │   ├── /data              # Pre-populated data
│   │   ├── /store             # In-memory data store
│   │   ├── /utils             # Utility functions
│   │   ├── app.ts             # Express app setup
│   │   └── server.ts          # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── /shared                    # Shared types between frontend/backend
│   └── /types
│       ├── exercise.ts
│       ├── meal.ts
│       └── plan.ts
│
├── DESIGN_DOCUMENT.md
├── PROJECT_PLAN.md
└── README.md
```

---

## 2.4 API Specification

### Base URL
```
http://localhost:3001/api
```

### Session Management
- Sessions managed via `express-session` with cookie-based session ID
- Session ID automatically sent with each request
- All user data scoped to session

---

### 2.4.1 Exercise Endpoints

#### GET /exercises
Retrieve all exercises (pre-populated + user custom).

**Response:** `200 OK`
```json
{
  "exercises": [
    {
      "id": "ex-001",
      "name": "Bench Press",
      "muscleGroup": "chest",
      "description": "Lie on bench, lower bar to chest, press up",
      "sets": 3,
      "reps": 10,
      "duration": null,
      "difficulty": "medium",
      "isCustom": false
    }
  ]
}
```

#### GET /exercises/:muscleGroup
Retrieve exercises filtered by muscle group.

**Parameters:**
- `muscleGroup`: chest | back | shoulders | arms | legs | core

**Response:** `200 OK`
```json
{
  "exercises": [...]
}
```

#### POST /exercises
Create a custom exercise.

**Request Body:**
```json
{
  "name": "Custom Exercise",
  "muscleGroup": "chest",
  "description": "Description here",
  "sets": 3,
  "reps": 12,
  "duration": null,
  "difficulty": "easy"
}
```

**Response:** `201 Created`
```json
{
  "exercise": {
    "id": "ex-custom-001",
    "isCustom": true,
    ...
  }
}
```

---

### 2.4.2 Meal Endpoints

#### GET /meals
Retrieve all meals for the session.

**Response:** `200 OK`
```json
{
  "meals": [
    {
      "id": "meal-001",
      "name": "Grilled Chicken Salad",
      "mealType": "lunch",
      "calories": 450,
      "protein": 35,
      "carbs": 20,
      "fat": 15
    }
  ]
}
```

#### POST /meals
Create a new meal.

**Request Body:**
```json
{
  "name": "Oatmeal with Berries",
  "mealType": "breakfast",
  "calories": 350,
  "protein": 12,
  "carbs": 55,
  "fat": 8
}
```

**Response:** `201 Created`
```json
{
  "meal": {
    "id": "meal-002",
    ...
  }
}
```

#### DELETE /meals/:id
Delete a meal.

**Response:** `204 No Content`

---

### 2.4.3 Plan Endpoints

#### GET /plan
Retrieve the current 2-week plan.

**Response:** `200 OK`
```json
{
  "plan": {
    "id": "plan-001",
    "startDate": "2025-11-27",
    "endDate": "2025-12-10",
    "mealsPerDay": 4,
    "days": [
      {
        "date": "2025-11-27",
        "isRestDay": false,
        "exercises": ["ex-001", "ex-003"],
        "meals": {
          "breakfast": "meal-001",
          "lunch": "meal-002",
          "dinner": "meal-003",
          "snack1": "meal-004"
        }
      }
    ]
  }
}
```

#### POST /plan
Create a new plan (from wizard).

**Request Body:**
```json
{
  "startDate": "2025-11-27",
  "mealsPerDay": 4,
  "days": [
    {
      "date": "2025-11-27",
      "isRestDay": false,
      "exercises": ["ex-001", "ex-003"],
      "meals": {
        "breakfast": "meal-001",
        "lunch": "meal-002",
        "dinner": "meal-003",
        "snack1": "meal-004"
      }
    }
  ]
}
```

**Response:** `201 Created`

#### PUT /plan/day/:date
Update a specific day in the plan.

**Request Body:**
```json
{
  "isRestDay": false,
  "exercises": ["ex-001", "ex-002"],
  "meals": {
    "breakfast": "meal-001",
    "lunch": "meal-002",
    "dinner": "meal-003"
  }
}
```

**Response:** `200 OK`

#### DELETE /plan
Delete the current plan.

**Response:** `204 No Content`

---

### 2.4.4 Configuration Endpoints

#### GET /config
Get user configuration.

**Response:** `200 OK`
```json
{
  "mealsPerDay": 4,
  "mealSlots": ["breakfast", "lunch", "dinner", "snack1"]
}
```

#### PUT /config
Update user configuration.

**Request Body:**
```json
{
  "mealsPerDay": 5
}
```

**Response:** `200 OK`

---

## 2.5 Data Models (TypeScript Interfaces)

```typescript
// shared/types/exercise.ts
export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'arms' | 'legs' | 'core';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  description: string;
  sets: number;
  reps: number;
  duration: number | null;  // minutes, for timed exercises
  difficulty: Difficulty;
  isCustom: boolean;
}

// shared/types/meal.ts
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack1' | 'snack2';

export interface Meal {
  id: string;
  name: string;
  mealType: MealType;
  calories: number;
  protein: number;  // grams
  carbs: number;    // grams
  fat: number;      // grams
}

export interface DayMeals {
  breakfast?: string;  // meal ID
  lunch?: string;
  dinner?: string;
  snack1?: string;
  snack2?: string;
}

// shared/types/plan.ts
export interface PlanDay {
  date: string;  // ISO date string (YYYY-MM-DD)
  isRestDay: boolean;
  exercises: string[];  // exercise IDs
  meals: DayMeals;
}

export interface Plan {
  id: string;
  startDate: string;
  endDate: string;
  mealsPerDay: number;
  days: PlanDay[];
}

// shared/types/config.ts
export interface UserConfig {
  mealsPerDay: 3 | 4 | 5;
  mealSlots: MealType[];
}
```

---

## 2.6 In-Memory Store Design

```typescript
// backend/src/store/store.ts

interface SessionData {
  config: UserConfig;
  customExercises: Exercise[];
  meals: Meal[];
  plan: Plan | null;
}

interface Store {
  sessions: Map<string, SessionData>;
  defaultExercises: Exercise[];  // Pre-populated, shared across sessions
}
```

**Behavior:**
- `defaultExercises` loaded at server startup from static JSON file
- Each session gets its own `SessionData` object
- Session data initialized on first request
- Data cleared when session expires or server restarts

---

## 2.7 Frontend State Management

### Context Structure

```typescript
// PlanContext - manages wizard and plan state
interface PlanContextType {
  plan: Plan | null;
  currentStep: number;
  wizardData: WizardData;
  actions: {
    nextStep: () => void;
    prevStep: () => void;
    setRestDays: (dates: string[]) => void;
    assignExercise: (date: string, exerciseId: string) => void;
    assignMeal: (date: string, slot: MealType, mealId: string) => void;
    savePlan: () => Promise<void>;
  };
}

// ExerciseContext - manages exercise library
interface ExerciseContextType {
  exercises: Exercise[];
  loading: boolean;
  addExercise: (exercise: Omit<Exercise, 'id' | 'isCustom'>) => Promise<void>;
  filterByMuscleGroup: (group: MuscleGroup) => Exercise[];
}

// MealContext - manages meals
interface MealContextType {
  meals: Meal[];
  loading: boolean;
  addMeal: (meal: Omit<Meal, 'id'>) => Promise<void>;
  deleteMeal: (id: string) => Promise<void>;
}

// ConfigContext - manages user configuration
interface ConfigContextType {
  config: UserConfig;
  updateMealsPerDay: (count: 3 | 4 | 5) => void;
}
```

---

## 2.8 Component Hierarchy

```
App
├── ThemeProvider (Material UI)
├── AppProviders (Context Providers)
│   ├── ConfigProvider
│   ├── ExerciseProvider
│   ├── MealProvider
│   └── PlanProvider
└── Router
    ├── Layout
    │   ├── Header
    │   └── Main Content
    │       ├── HomePage
    │       ├── WizardPage
    │       │   ├── WizardProgress
    │       │   ├── WizardStep (dynamic)
    │       │   │   ├── WelcomeStep
    │       │   │   ├── MealConfigStep
    │       │   │   ├── RestDaysStep
    │       │   │   ├── ExerciseAssignmentStep
    │       │   │   ├── MealAssignmentStep
    │       │   │   └── ReviewStep
    │       │   └── WizardNavigation
    │       ├── DashboardPage
    │       │   ├── CalendarGrid
    │       │   └── DaySummaryCard
    │       ├── DayDetailPage
    │       │   ├── ExerciseList
    │       │   └── MealList
    │       ├── ExerciseLibraryPage
    │       │   ├── MuscleGroupFilter
    │       │   ├── ExerciseSearch
    │       │   └── ExerciseCard
    │       ├── AddExercisePage
    │       │   └── ExerciseForm
    │       ├── MealLibraryPage
    │       │   └── MealCard
    │       └── AddMealPage
    │           └── MealForm
```

---

## 2.9 Responsive Design Breakpoints

Using Material UI's default breakpoints:

| Breakpoint | Width | Target |
|------------|-------|--------|
| xs | 0-599px | Mobile phones |
| sm | 600-899px | Tablets portrait |
| md | 900-1199px | Tablets landscape |
| lg | 1200-1535px | Desktops |
| xl | 1536px+ | Large desktops |

**Key Responsive Behaviors:**
- Calendar grid: 7 columns on desktop, 2 columns on mobile
- Navigation: Full menu on desktop, hamburger menu on mobile
- Wizard: Full-width steps on mobile, centered card on desktop
- Forms: Single column on mobile, multi-column on desktop

---

## 2.10 Error Handling

### Frontend
- API errors displayed via Material UI Snackbar notifications
- Form validation with inline error messages
- Loading states for async operations
- Fallback UI for failed data loads

### Backend
- Consistent error response format:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human readable message",
    "details": {}
  }
}
```

**Error Codes:**
| Code | HTTP Status | Description |
|------|-------------|-------------|
| VALIDATION_ERROR | 400 | Invalid request data |
| NOT_FOUND | 404 | Resource not found |
| SESSION_ERROR | 401 | Session invalid or expired |
| SERVER_ERROR | 500 | Internal server error |

---

## 2.11 Pre-populated Exercise Data

Initial library includes 30 exercises (5 per muscle group):

**Chest:** Bench Press, Push-ups, Incline Dumbbell Press, Cable Flyes, Dips

**Back:** Pull-ups, Bent-over Rows, Lat Pulldown, Deadlift, Seated Cable Row

**Shoulders:** Overhead Press, Lateral Raises, Front Raises, Face Pulls, Arnold Press

**Arms:** Bicep Curls, Tricep Pushdowns, Hammer Curls, Skull Crushers, Concentration Curls

**Legs:** Squats, Lunges, Leg Press, Romanian Deadlift, Calf Raises

**Core:** Planks, Crunches, Russian Twists, Leg Raises, Mountain Climbers

---

## 2.12 Development & Build

### Scripts

**Frontend:**
```bash
npm run dev      # Start dev server (Vite)
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
npm run test     # Run tests
```

**Backend:**
```bash
npm run dev      # Start with ts-node-dev (hot reload)
npm run build    # Compile TypeScript
npm run start    # Run compiled JavaScript
npm run lint     # Run ESLint
npm run test     # Run tests
```

### Environment Variables

**Frontend (.env):**
```
VITE_API_URL=http://localhost:3001/api
```

**Backend (.env):**
```
PORT=3001
SESSION_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:5173
```

---

## 2.13 Future Considerations (Out of Scope for MVP)

The following features are not included in the current scope but noted for future development:

- Persistent database storage (PostgreSQL/MongoDB)
- User authentication and accounts
- Exercise images and video demonstrations
- Recipe library with ingredients
- Progress tracking and analytics
- Social features (share plans)
- Mobile native apps
- Push notifications/reminders
- Export plans to PDF/calendar
- Integration with fitness trackers

---

## Appendix A: Wireframes

*To be added during design phase*

## Appendix B: Pre-populated Exercise Data (Full)

*See `/backend/src/data/exercises.json` after implementation*
