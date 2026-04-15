# mst-redux-state-posts

This project compares two state-management approaches for the same small Twitter-style UI:

- Redux + redux-saga
- MobX State Tree (MST)

The app and tooling have been modernized to a Vite + React 19 stack.

## Requirements

- Node `v24.14.1` (see `.nvmrc`)
- npm `11.11.0+`

## Install dependencies

```bash
npm install
```

## Starting the backend server

```bash
npm run backend:start
```

This starts the JSON API at `http://localhost:3000`.

## Start the frontend server

```bash
npm run start
```

Then visit `http://localhost:3001`.

## Run tests

```bash
npm test
```

## Optional configuration

You can override the backend URL with:

```bash
VITE_API_BASE_URL=http://localhost:3000/
```
