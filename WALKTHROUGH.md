# QuizPro: Step-by-Step Architecture Walkthrough

This document provides a detailed breakdown of how **QuizPro** is built, how data flows through the application, and how the various components interact to create a seamless user experience.

---

## 1. Core Architecture: Next.js App Router
The application is built on the modern **Next.js 15 App Router** paradigm. 

*   **File-System Routing**: Pages are defined by folder structures in the `src/app/` directory (e.g., `src/app/login/page.tsx` maps to the `/login` route).
*   **Client Components**: Because this application relies heavily on interactive state (timers, tracking quiz answers, local storage), key pages and components are marked with the `"use client"` directive. This allows the use of React hooks like `useState` and `useEffect`.

---

## 2. Authentication Flow (NextAuth.js)
Security and Role-Based Access Control (RBAC) are handled by **NextAuth.js** (`src/auth.ts`).

1.  **Provider Configuration**: We use the `Credentials` provider. In a production environment, this would verify a password hash against a secure database. For this project, it verifies against hardcoded demo credentials.
2.  **JWT & Session Injection**: Upon successful login, the user's `role` (either `"admin"` or `"user"`) is attached to their JSON Web Token (JWT). The session callback then makes this role available to the client.
3.  **Client-Side Protection**: The Admin Dashboard (`src/app/admin/page.tsx`) checks `session.user.role`. If a standard user attempts to load the page, they are immediately redirected back to the login screen.

---

## 3. Data Management (State & LocalStorage)
Since this is an offline-ready Progressive Web App (PWA), data persistence is handled natively in the browser.

1.  **Initial Seeding**: The app ships with a static array of questions defined in `src/data/questions.ts`. 
2.  **Hydration**: When the application loads (either the Home page or Admin Dashboard), a `useEffect` hook checks the browser's `localStorage` for a key called `quiz_questions`.
3.  **Syncing**: 
    *   If `quiz_questions` exists, the app parses the JSON and uses that data (preserving any questions added by an admin).
    *   If it does not exist, the app falls back to the static `src/data/questions.ts` data and seeds the local storage.
4.  **Admin Updates**: Whenever an admin adds, edits, or deletes a question, the state is updated, and `localStorage.setItem` is called to ensure data is not lost on a page refresh.

---

## 4. The `QuizEngine` Component
The core interactive experience takes place inside `src/components/QuizEngine.tsx`.

### State Variables
*   `currentIndex`: Tracks which question the user is currently answering.
*   `score`: Accumulates points for correct answers.
*   `selectedOption`: Records the user's current choice to style the UI (showing correct/incorrect colors).
*   `timeLeft`: An integer that counts down from 30 via a `setInterval` hook.

### The Flow
1.  **Initialization**: The engine receives a filtered array of questions based on the user's selected category.
2.  **Timer Loop**: A `useEffect` hook ticks down every second. If it reaches 0, the question is marked as "answered" automatically.
3.  **Interaction**: When a user clicks an option, the engine immediately checks it against the `currentQuestion.answer`, updates the score if correct, and stops the timer.
4.  **Transitions**: Framer Motion (`<AnimatePresence>`) is used to smoothly slide questions in and out when the "Next Question" button is clicked.
5.  **Results**: Upon completing the final question, the engine calculates the accuracy percentage and displays the completion screen.

---

## 5. UI and Design System (Emerald & Black Theme)
The application eschews generic design in favor of a striking, gamified aesthetic.

1.  **Global CSS Variables**: `src/app/globals.css` defines the core color palette. We use pure black (`#050505`) for backgrounds and varying shades of Emerald green for primary accents.
2.  **Glassmorphism**: The `.glass-card` CSS class applies semi-transparent white/green backgrounds paired with `backdrop-filter: blur(12px)`. This creates the illusion of frosted glass floating above the dark background.
3.  **Tailwind Utility Classes**: We utilize Tailwind extensively for responsive design (e.g., `md:grid-cols-4`), flexible layouts, and state management (e.g., `hover:bg-emerald-500/10`).
4.  **Micro-Animations**: Buttons feature `transform: scale(1.02)` on hover, and icons utilize Lucide-React combined with Tailwind's `animate-pulse` or `animate-bounce` for a dynamic feel.

---

## 6. Recent Admin Dashboard Enhancements
The Admin Console was deeply differentiated from the student view to act as a "Control Center".

*   **Tabbed Navigation**: State management (`activeTab`) switches the view between Questions, Users, and Settings without triggering a full page reload.
*   **Edit Capabilities**: Clicking "Edit" populates the `newQuestion` state object with existing data and temporarily stores the `editingId`. Upon saving, the app uses `.map()` to replace the specific question in the array rather than appending a new one.
*   **Data Export**: The "Export Data as JSON" feature dynamically generates a downloadable URI payload using `encodeURIComponent` of the serialized JSON state, allowing admins to physically back up their changes.
