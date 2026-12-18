# Placement Roadmap

A study planner for students preparing for company placements. Choose a target company during onboarding, generate a preparation plan and come back to it from the dashboard.

## How a plan gets saved

[Onboarding](src/app/onboarding/) collects the student's goal. The [generation route](src/app/api/generate-roadmap/) uses Gemini to draft the plan. [Prisma](prisma/schema.prisma) connects users to saved roadmaps in Postgres. Clerk handles sign-in.

## Local development

Use Node.js 22.12 or later and a separate Neon development database.

1. Run `npm ci`.
2. Set `DATABASE_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` and `GEMINI_API_KEY` in a private .env file.
3. Run `npx prisma generate` and `npx prisma db push` against an empty development database.
4. Run `npm run dev` and open http://localhost:3000.

Sign in with a test account, generate a roadmap and check that the plan is still available after refreshing the dashboard. Generation uses the configured Gemini account and may incur charges.

## Interface

![Placement Roadmap preview](Screenshot%202026-06-10%20at%202.17.29%E2%80%AFPM.png)
