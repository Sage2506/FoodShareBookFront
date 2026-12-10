# FoodShareBookFront — Project Wiki

## What this project is

FoodShareBookFront is the browser-based React client for FoodShareBook. It
provides recipe and ingredient workflows and administrative screens, using the
separate ApiFoodShareBook Rails application for persistence and authentication.

## Current application scope

### Recipe and ingredient workflows

- Browse dishes, view a dish, and use the dish form to create or edit dishes.
- Search and paginate dish results.
- Browse and view ingredients, create or edit ingredients, and associate
  measures with ingredients.
- Work with dish-ingredient associations when editing recipes.

### Administrative screens

The route set for a current user whose ID is `1` also includes measure
management and screens for users, roles, and permissions. The current routing
code selects this expanded set with a hard-coded `current_user.id === 1`
condition. Other users see the dish and ingredient routes. This is a
presentation-level route choice, not a robust authorization policy; the API
must enforce access independently.

## Technology and architecture

- React 16 with Create React App (`react-scripts`), JavaScript/JSX, and some
  TypeScript interfaces/components.
- React Router 5 for browser routes.
- Redux and Redux Thunk for application state/actions, React Query for the dish
  list query, and Zustand for dish-list filters.
- Axios for HTTP requests; Bootstrap 4, React-Bootstrap, and Material-UI 4 for
  interface components.

The main code areas are:

- `src/routes.js` — route definitions and the current-user route-set check.
- `src/components/` — dish, ingredient, measure, user, role, permission, and
  common UI components.
- `src/services/` — Axios setup and API resource requests.
- `src/actions/` and `src/reducers/` — Redux actions and reducers.
- `src/store.js` — Redux store setup with thunk middleware.
- `src/bff/dishesBff.js` — dish-list request/data shaping used by the query
  screen.

## API and sign-in flow

The app communicates with ApiFoodShareBook under `/api/v1`. Resource service
modules call endpoints for users, dishes, ingredients, measures, roles,
permissions, and user permissions.

Sign-in posts credentials to `/users/login`. On success, the app places the
returned token in Axios's default `Authorization` header, then requests
`/users/current_user_data` to populate the current user. If "remember me" is
selected, the token is also stored in an `Authorization` cookie.

The active Axios base URL is hard-coded in
`src/services/foodsharebook_api.js` as `http://localhost:5000/api/v1/`. There is
no `.env`-based URL selection in the current setup. For local development,
start ApiFoodShareBook on port 5000 and allow the frontend origin
`http://localhost:3000` in the backend CORS configuration.

## Run and test

Use the setup steps in [README.md](./README.md). In brief, install dependencies
from the repository root, run `npm start`, and start the Rails API separately.
Available checks include:

```sh
npm test -- --watchAll=false
npm run build
```

The project has a small number of component tests; they do not represent
comprehensive end-to-end coverage of all screens and API workflows.

## Current constraints

- `package.json` declares Node `10.16.0` and npm `6.9.0`, but the checked-in
  lockfile is version 3. The README documents a compatible local setup using
  Node `16.20.x` and npm `9.x`.
- The API URL is hard-coded in the Axios client rather than configured by
  environment or build target.
- The client route check uses the numeric user ID `1`, rather than deriving
  administrative access from a general permission/role policy.
- The codebase combines several state-management libraries; Redux is the
  general store, while React Query and Zustand are used in specific dish-list
  behavior.

