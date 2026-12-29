# Working on MovieApp

An Expo (React Native) app for Android, iPhone and web. Read `.junie/guidelines.md` for the structure and code style.

- Every screen must work on phones and on the web. Check the web build, because some React Native props do nothing there.
- Keep keys and passwords out of the repository, which is public. Values named `EXPO_PUBLIC_*` end up readable inside the app.
- Tests must not call real movie services. Use sample data.
- Do not edit `.github/workflows/`. The hub refuses such changes.

Before you finish, run:

- `npm run typecheck` and `npm run lint`
- `npm test` for unit tests, in `__tests__/`
- `npm run test:e2e` for browser tests of the web build, in `e2e/`

Add or update a test for every behavior you change. If a check cannot run, say so.
