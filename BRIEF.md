# Question review: practical task

You may not finish, and that's OK: working and clear beats complete.

## The app

AI writes training questions. An admin searches them and fixes any that need it. The requirements for this screen are in `SPEC.md`.

The fake API is in `questions-api.ts`. It waits like a real server would. Please don't change that file.

| Version | Folder | Address |
|---|---|---|
| React | `react-starter` | http://localhost:4300 |
| Angular | `angular-starter` | http://localhost:4200 |

Use either version for Parts 1 and 2. Part 3 uses the Angular version, whichever you choose.

## Part 1: Fix a bug

Users say: "When I type quickly in the search box, I sometimes see the wrong results."

Find the cause, explain it, and fix it.

## Part 2: Save an edit

Already working: **Edit** opens a text box and **Cancel** closes it.

Make **Save** work, using `saveQuestion` from the API file. Follow the requirements in `SPEC.md`.

## Part 3: Read some Angular

In the Angular app, open the **Part 3** tab and the file `src/app/question-filter/question-filter.ts`.

1. Tell us what this component does. If you know React, what would each part be in React?
2. Make the filter ignore upper and lower case.
3. Show "2 of 3 questions" above the list.

## Rules

- You can use documentation and web search.
- Think aloud, so we can follow your reasoning.
- Ask questions at any time.
- Plain styling is fine.
