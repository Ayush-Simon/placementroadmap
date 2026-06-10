# Build Plan

## Phase 1 - Project Setup

Goal:
Create project foundation.

Tasks:
- Create Next.js project
- Configure TypeScript
- Configure Tailwind CSS
- Configure ESLint
- Configure Prettier
- Setup project folders

Done When:
- Project runs locally
- Lint passes
- Folder structure exists

---

## Phase 2 - Authentication

Goal:
Users can create accounts.

Tasks:
- Install Clerk
- Configure Clerk
- Create Sign In page
- Create Sign Up page
- Add middleware protection

Done When:
- User can register
- User can login
- Protected routes work

---

## Phase 3 - Database

Goal:
Store user data.

Tasks:
- Setup PostgreSQL
- Setup Prisma
- Create User model
- Create Roadmap model
- Create Progress model

Done When:
- Database connected
- Migrations complete

---

## Phase 4 - AI Roadmap Generator

Goal:
Generate personalized, up-to-date career roadmaps.

Tasks:
- Create career selection modal with predefined and custom options
- Integrate Gemini AI for latest career path discovery
- Build dynamic onboarding flow within a popup/modal
- Support diverse career paths (Web Dev, AI, Cloud, Mobile, etc.)
- Save generated roadmaps to user profiles

Done When:
- Users can click "New Roadmap" and see a career selection popup
- AI successfully generates a structured path for the chosen role
- Roadmap is stored and accessible on the dashboard

---

## Phase 5 - Dashboard & Daily Engagement

Goal:
Enable daily progress tracking and user engagement.

Tasks:
- Dashboard overview page
- Daily check-in & Streak tracking
- Progress visualization cards
- Interactive roadmap viewer
- Daily challenges system (AI-integrated)
- Task completion workflow

Done When:
- Users can track daily progress
- Streaks are recorded
- Daily challenges are accessible
- Task completion updates progress

---

## Phase 6 - Deployment

Goal:
Launch MVP.

Tasks:
- Deploy to Vercel
- Configure production database
- Configure environment variables

Done When:
- Application is publicly accessible
