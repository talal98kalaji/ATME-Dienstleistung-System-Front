# ATME Dienstleistung — Frontend

React + Vite frontend for the ATME Dienstleistung management system (Django 6 +
DRF + Channels backend).

## Stack

- **React 18** + **Vite 6**
- **Material UI 6** (+ `@mui/x-data-grid`)
- **Redux Toolkit** + **RTK Query**
- **React Router 6**

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

The backend must be running at the URL in `.env`:

```
VITE_API_URL=http://127.0.0.1:8000
VITE_WS_URL=ws://127.0.0.1:8000
```

## Project structure

```
src/
  app/store.js                 Redux store
  services/baseApi.js          RTK Query base (JWT injection + 401 handling)
  features/
    auth/                      authSlice, authApi, roles, Login
    ui/uiSlice.js              snackbar + dark-mode state
  components/
    ProtectedRoute.jsx
    GlobalSnackbar.jsx
    layout/                    AppLayout (AppBar + Drawer), navConfig
  pages/                       Dashboard, Placeholder, NotFound
  constants/enums.js           backend enums + labels + chip colors
  utils/errors.js              error message normaliser
  theme/index.js               MUI theme (light/dark)
  App.jsx, main.jsx
```

## Build status

- [x] **1.** Scaffold + theme + Redux + RTK Query base + `.env`
- [x] **2.** Auth (login, token storage, ProtectedRoute, layout, logout)
- [ ] **3.** Employees
- [ ] **4.** Customers
- [ ] **5.** Projects (projects + tasks + comments)
- [ ] **6.** Operations (sites + assignments + my-assignments)
- [ ] **7.** Chat (REST + WebSocket + image upload)

## Auth notes

- JWT (SimpleJWT). Access token ~1h, refresh ~7d.
- No token-refresh endpoint is exposed yet, so a `401` clears the session and
  redirects to `/login`.
- The login payload omits `level` / `is_staff`; after login we best-effort fetch
  `/accounts/employees/<id>/` to enrich the user for role gating.
