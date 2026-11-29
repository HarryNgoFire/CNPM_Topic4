# Project Quality Checklist

## 1. Code Quality

Before completing a development task, review the following items:

- Check the code for syntax errors.
- Follow the existing project structure.
- Keep naming conventions consistent.
- Avoid unnecessary code duplication.
- Review changes before committing.

## 2. Backend Verification

The project provides several commands for backend verification:

| Command | Purpose |
|---|---|
| `npm run lint` | Check code quality and potential errors |
| `npm run typecheck` | Check TypeScript types |
| `npm run build` | Build the backend application |
| `npm test` | Run backend unit and HTTP tests |
| `npm run test:integration` | Run integration tests |

## 3. Frontend Verification

Run the following command to test frontend modules:

```bash
npm run test:web
```

## 4. Database Verification

Before applying database changes:

- Review the Prisma schema.
- Check migration history.
- Verify database relationships.
- Avoid running test operations against important development data.

## 5. Git Workflow

Before pushing changes:

- Check the current branch.
- Review modified files using `git status`.
- Stage only the files related to the task.
- Use a clear and descriptive commit message.
- Review the commit after completion.

## 6. Final Review

A development task should be reviewed for correctness, consistency, and compatibility with the existing project before being considered complete.