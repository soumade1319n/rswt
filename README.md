# QuizPro 🧠

An interactive, premium Quiz and Exam Practice Progressive Web Application (PWA) built with **Next.js**. QuizPro is designed with a sleek, gamified interface (featuring a modern Matrix-style Emerald & Black theme) to make learning and practicing for exams engaging and distraction-free.

## 🌟 Key Features

*   **7 Comprehensive Modules**: Practice questions across Mathematics, General Knowledge, Reasoning, Computer Science, Science, History, and Geography.
*   **Gamified User Experience**: Smooth micro-animations (Framer Motion), interactive elements, timer-based challenges, and real-time score tracking.
*   **Advanced Admin Console**: A powerful, tabbed industrial-grade dashboard for administrators to:
    *   Perform full CRUD operations on the question database (Add, Edit, Delete).
    *   Filter and search through the question bank.
    *   Manage user accounts (Demo).
    *   Export database to JSON for backups.
    *   Perform a safe factory reset of the local database.
*   **Offline-Ready Data**: Uses robust Local Storage syncing, ensuring the application works seamlessly without requiring a constant backend database connection for the question bank.
*   **Role-Based Access Control**: Secure login via NextAuth.js separating standard users (Students) from System Admins.

## 🛠️ Technology Stack

*   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
*   **Styling**: Vanilla CSS & [Tailwind CSS](https://tailwindcss.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Authentication**: [NextAuth.js v5](https://next-auth.js.org/)
*   **Language**: TypeScript

## 🚀 Getting Started

First, install the dependencies if you haven't already:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Default Accounts

To test the role-based features, you can log in using the following predefined credentials:

**Student Account:**
*   **Email**: `user@quizpro.com`
*   **Password**: `user123`

**Admin Account:**
*   **Email**: `admin@quizpro.com`
*   **Password**: `admin123`

*(Note: Navigate to the `Admin Panel` button in the top right after logging in as an admin).*

## 🎨 Design Philosophy

QuizPro rejects generic, boring UI. It utilizes a striking "Emerald & Pure Black" color palette, leveraging glassmorphism (frosted glass effects), glowing accents, and dynamic hover states to provide a highly premium feel typically reserved for high-end SaaS products or video games.

## 📁 Project Structure

*   `src/app/` - Next.js App Router pages (Home, Login, Admin Dashboard).
*   `src/components/` - Reusable UI components like the `QuizEngine`.
*   `src/data/` - Initial static question bank and type definitions.
*   `src/auth.ts` - NextAuth.js configuration and credential handling.
