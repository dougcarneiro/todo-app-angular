# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server at http://localhost:4200 (uses environment.development.ts)
npm run build      # Production build to dist/projeto-p4/
npm test           # Karma/Jasmine tests
npm run watch      # Dev build in watch mode
```

To run a single test file:
```bash
npx ng test --include='**/task.service.spec.ts'
```

## Architecture

Angular 19 NgModule-based app (not standalone). Uses traditional `platformBrowserDynamic().bootstrapModule(AppModule)` bootstrap. The `app.config.ts` and `app.routes.ts` files exist but are unused.

**Feature modules:**
- `auth/` — Login and registration components
- `tasks/` — Task CRUD UI (list, card, form, search)
- `shared/` — Services, guards, models, reusable components, Material module

**Data flow:**
1. Firebase Auth (`AuthFirebaseService`) handles login/register, stores `accessToken` + `userId` in localStorage
2. `AuthGuard` / `NoAuthGuard` check localStorage for route protection
3. `TaskService` makes HTTP calls to REST backend at `environment.apiUrl` (default: `http://localhost:8080`)
4. Tasks use soft delete (`removido: true`) rather than actual deletion

**Dependency injection pattern:** `IAuthService` is an abstract class in `src/app/interfaces/auth-service.interface.ts`. `AppModule` provides `AuthFirebaseService` as the implementation. To swap auth backends, change the provider in `app.module.ts`.

**Material imports** are centralized in `src/app/shared/modules/material.module.ts`. Add new Material components there.

## Key Files

| Purpose | Path |
|---|---|
| Routes | `src/app/app-routing.module.ts` |
| Root module & DI | `src/app/app.module.ts` |
| Auth service interface | `src/app/interfaces/auth-service.interface.ts` |
| Firebase auth impl | `src/app/shared/services/auth-firebase/auth-firebase.service.ts` |
| Task HTTP service | `src/app/shared/services/task/task.service.ts` |
| LocalStorage utils | `src/app/utils/localStorage.ts` |
| Dev environment | `src/environments/environment.development.ts` |
| Task model | `src/app/shared/model/Task.ts` |

## Environment

Development config (`environment.development.ts`) is active during `npm start`. It sets `apiUrl: 'http://localhost:8080'` for the REST backend and contains the Firebase project config for `todo-angular-pweb-1`. The production `environment.ts` is a placeholder replaced at build time.

## Styling

Tailwind CSS (v3) + Angular Material (azure-blue theme). Component styles go in the component's CSS file; global utilities in `src/styles.css`. Tailwind is configured via `tailwind.config.js` with PostCSS.

## Task Priority Values

Valid values for `Task.prioridade`: `'baixa'`, `'normal'`, `'media'`, `'alta'`  
Valid values for `Task.status`: `'feito'`, `'pendente'`
