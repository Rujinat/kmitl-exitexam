---
name: frontend-contract-guard
description: >-
  MANDATORY guard for all tasks in this repository. Activate before making any
  file edits, deletions, renames, or git operations to verify that changes stay
  strictly on the `frontend` branch and do NOT modify, delete, or rename
  protected backend/contract files (`src/types/`, `src/lib/`, `src/data/`,
  `src/app/api/`, `supabase/`) or break the `@/context/AppContext` (`useApp()`)
  and `@/data` contracts. If a prompt would affect any protected item, warn the
  user and cancel immediately.
---

# Frontend & Backend Contract Guard

This skill enforces strict boundaries so Frontend work can integrate automatically with the Backend without breaking shared contracts.

## 1. Branch Restriction

- All edits must be made **only on the `frontend` branch**.
- Before editing files, verify the active branch is `frontend` (do not commit or modify code on `main` or `backend`).

## 2. Protected Paths (DO NOT Modify, Delete, or Rename)

Never edit, delete, move, or rename any file inside:
- `src/types/`
- `src/lib/`
- `src/data/`
- `src/app/api/`
- `supabase/`

## 3. Protected Frontend-Backend Contracts (DO NOT Delete or Rename)

Frontend pages and components must consume state, actions, and data exclusively through the following contracts. Do not rename, remove, or alter the signatures/exports of these interfaces:

### `useApp()` from `@/context/AppContext`

- **Read state:**
  - `state.profile` (`examDate`, `targetScore`, `dailyGoalQuestions`, `dailyQuestionsDone`, `streakDays`, `totalXp`, `weeklyXp`, `hearts`, `onboardingCompleted`)
  - `state.completedLessons`
  - `state.skillStats`
  - `state.mistakes`
  - `state.knownFlashcards`
  - `state.mockAttempts`
  - `state.placementResult`
- **Save / Action functions (auto-sync LocalStorage + Supabase):**
  - `updateStudyPlan({ examDate, targetScore, dailyGoalQuestions })`
  - `completePlacementTest(result, newMistakes)` / `skipOnboarding()`
  - `completeLesson(...)`
  - `recordMockAttempt(...)`
  - `resolveMistake(questionId)`
  - `toggleKnownFlashcard(id)`
  - `openAuthModal()` (opens Google / Email login modal)

### Data Exports from `@/data`

- `UNITS`
- `QUESTIONS`
- `MOCK_QUESTIONS`
- `FLASHCARDS`
- `PLACEMENT_QUESTIONS`
- `THEORY_TOPICS`

## 4. Enforcement Procedure (Pre-Execution Check)

Whenever a user prompt requests changes:

1. **Check Impact:** Determine if fulfilling the request requires:
   - Editing, deleting, or renaming anything in `src/types/`, `src/lib/`, `src/data/`, `src/app/api/`, or `supabase/`.
   - Deleting, renaming, or changing the contract of any `useApp()` state/action or `@/data` export listed above.
   - Working on a branch other than `frontend`.
2. **If Affected -> Warn and Cancel Immediately:**
   - **DO NOT** perform any file edits, deletions, renames, or git commits.
   - **Notify the user immediately** listing the exact protected paths, contracts, or branch rules that would be affected.
   - **Stop / Cancel the operation** and wait for explicit user confirmation or a revised instruction.
3. **If Safe:** Proceed with the task strictly within the `frontend` branch and frontend UI/component files, using `useApp()` and `@/data` as specified.
