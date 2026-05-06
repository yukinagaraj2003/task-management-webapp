# Task Management Webapp

Simple React + Vite frontend to interact with the three backend services in this workspace:
- User Management Service: http://localhost:8081
- Project Management Service: http://localhost:8082
- Task Management Service: http://localhost:8083

Run locally:

1. From this folder install dependencies:

```bash
cd task-mgmt-webapp
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Open http://localhost:5173 (Vite default) and login using a user from the backend (or create a user via /users if backend allows unauthenticated create).

Notes:
- The app stores JWT in localStorage under `token` and sends it as `Authorization: Bearer <token>`.
- Endpoints are directly wired to ports found in backend application.yaml files.
- This is a minimal UI intended as a working starting point; feel free to improve accessibility, UX and error handling.
