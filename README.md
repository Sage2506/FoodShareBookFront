# FoodShareBookFront

FoodShareBookFront is the web client for FoodShareBook, a recipe-sharing
application. It provides screens for browsing and managing dishes and their
ingredients, as well as measures, users, roles, and permissions. The frontend
uses the ApiFoodShareBook Rails backend for data and authentication.

## Current features

- Browse, search, paginate, and view dishes; create and edit dish and ingredient
  records.
- Work with ingredient measures and dish-ingredient associations.
- Sign in against the API and use the returned token for API requests.
- Provide additional user, role, permission, and measure screens in the route
  set shown when the current user has ID `1`.

The route check for user ID `1` only controls which screens the frontend shows;
it is not a substitute for authorization in the backend. See [Wiki.md](./Wiki.md)
for the current architecture and implementation notes.

## Tech stack

- React 19, built with Vite (Vitest for tests)
- JavaScript/JSX, with TypeScript used for some interfaces and components
- React Router 7
- Redux and Redux Thunk, TanStack React Query, and Zustand for client state and data
- Axios for HTTP requests
- Bootstrap 5, React-Bootstrap 2, and MUI

## Run locally

### Prerequisites

- Node.js and npm
- A running ApiFoodShareBook backend (required for API-backed features)

Use a current Node.js LTS release (Vite requires Node 20.19+ or 22.12+).

Install dependencies and start the frontend from the repository root:

```sh
npm install
npm start
```

The development server opens at `http://localhost:3000`.

### Start the backend

In a separate terminal, start the ApiFoodShareBook backend on port `5000`.
Follow the local database and secret setup instructions in that repository's
README, then run:

```sh
bin/rails server -p 5000
```

The frontend's Axios client is configured to call
`http://localhost:5000/api/v1/`. The backend must allow requests from
`http://localhost:3000` through its CORS configuration. No frontend `.env` file
is required for the default local API URL.

## Application notes

- Sign in through the UI using an account available in the backend database.
  When "remember me" is selected, the frontend stores the returned token in an
  `Authorization` cookie; it also sets the token as Axios's default
  `Authorization` header for API requests.
- Route visibility includes a hard-coded check for `current_user.id === 1`;
  this is not a general role/permission check or a backend security boundary.
- The API base URL is currently hard-coded in
  `src/services/foodsharebook_api.js`.

## Common commands

Run the development server:

```sh
npm start
```

Run tests in non-interactive mode:

```sh
npm test
```

Create a production build:

```sh
npm run build
```
