# AI Coding Agent Instructions for Bookstore MERN App

## Architecture Overview
This is a full-stack MERN (MongoDB, Express, React, Node.js) bookstore application with separate backend and frontend directories.

**Backend** (`/backend`): Express.js API server with MongoDB/Mongoose
- Routes: `/book`, `/user`, `/contact`
- Controllers handle CRUD operations with async/await and try/catch error handling
- Models: Simple Mongoose schemas (Book, User, Contact)
- Auth: bcrypt for password hashing, no JWT - user data stored in localStorage

**Frontend** (`/frontend`): React 18 with Vite, Tailwind CSS + DaisyUI
- Routing: React Router with protected routes (e.g., `/cours` requires auth)
- Auth: Context API with localStorage persistence
- API calls: Axios to `http://localhost:4001` (hardcoded, no env config)
- Forms: React Hook Form with validation
- Notifications: React Hot Toast

## Key Patterns & Conventions
- **File Structure**: Backend uses `controller/`, `model/`, `route/` subdirs; Frontend uses `components/`, `context/`, feature dirs
- **Imports**: ES modules throughout (`import/export`)
- **Error Handling**: Backend controllers use try/catch with 500 status; Frontend uses axios .catch with toast notifications
- **Auth Flow**: Signup/login stores user object in localStorage, reloads page; Protected routes check `authUser` from context
- **Styling**: Tailwind utility classes; DaisyUI components for modals/buttons
- **Data Fetching**: Axios GET/POST directly in components (no custom hooks or RTK Query)

## Development Workflows
- **Backend**: `cd backend && npm start` (production) or `npm run dev` (nodemon)
- **Frontend**: `cd frontend && npm run dev` (Vite dev server)
- **MongoDB**: Local instance at `mongodb://localhost:27017/bookstore`
- **Ports**: Backend on 4001, Frontend on 5173 (Vite default)
- **Linting**: `npm run lint` in frontend (ESLint)

## Common Tasks
- **Add new API endpoint**: Create model → controller function → route → import in `index.js`
- **Add component**: Place in `components/` or feature dir, import in relevant page
- **Handle auth**: Check `authUser` from `useAuth()` hook; redirect to `/signup` if not authenticated
- **API calls**: Use axios with full URL `http://localhost:4001/{route}`; handle responses in .then/.catch

## Gotchas
- Backend has commented-out CommonJS code - ignore, use ES modules
- Frontend reloads page after auth (not SPA-friendly) - preserves localStorage
- No environment variables in frontend - API URLs hardcoded
- Book schema has both `name` and `title` fields (potential duplication)
- User model lacks timestamps or additional validation

Reference: [backend/index.js](backend/index.js), [frontend/src/App.jsx](frontend/src/App.jsx), [frontend/src/context/AuthProvider.jsx](frontend/src/context/AuthProvider.jsx)</content>
<parameter name="filePath">c:\Users\nadim\OneDrive\Desktop\book store\.github\copilot-instructions.md