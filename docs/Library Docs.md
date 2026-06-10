# Library Docs

## Next.js

Version:
Latest

Rules:
- Use App Router
- Prefer Server Components
- Use Server Actions
- Route Handlers for APIs

Avoid:
- Pages Router
- Legacy patterns

---

## TypeScript

Rules:
- Avoid any
- Create interfaces
- Use strict typing

---

## Tailwind CSS

Rules:
- Use utility classes
- Mobile first
- Follow UI_TOKENS.md

Avoid:
- Inline styles
- Large CSS files

---

## shadcn/ui

Rules:
- Use existing components first
- Customize with Tailwind
- Maintain accessibility

Avoid:
- Rebuilding common UI components

---

## Prisma

Rules:
- Use Prisma Client
- UUID primary keys
- Repository pattern

Avoid:
- Raw SQL unless necessary

---

## PostgreSQL

Rules:
- Normalize data
- Use indexes where needed
- Use foreign keys

---

## Clerk

Rules:
- Use Clerk authentication
- Use middleware protection
- Use Clerk user management

Avoid:
- Custom auth systems

---

## Gemini API

Rules:
- Keep prompts in dedicated files
- Validate AI responses
- Handle rate limits

Avoid:
- Directly trusting AI output
