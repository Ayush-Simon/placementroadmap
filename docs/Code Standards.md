# Code Standards

## General Rules

- Use TypeScript
- Use ESLint
- Use Prettier
- Avoid code duplication

## Naming

Variables:
camelCase

Functions:
camelCase

Components:
PascalCase

Files:
kebab-case

Constants:
UPPER_SNAKE_CASE

## Components

- Maximum 200 lines
- Single responsibility
- Reusable UI goes into components

## TypeScript

- Avoid any
- Use interfaces
- Explicit return types

## API Design

Response format:

{
  success: boolean,
  data: object,
  message?: string
}

## Database

Every table includes:

- id
- createdAt
- updatedAt

Use UUID primary keys.

## Styling

- Tailwind CSS only
- Mobile first
- Responsive by default

## Error Handling

- Use try/catch
- Return meaningful errors
- Log unexpected failures

## Performance

- Use server components where possible
- Lazy load heavy components
- Optimize images
