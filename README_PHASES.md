# 🗺️ TeamFlow — Development Phases & Learning Roadmap

> This document is a structured phase-by-phase development guide for the TeamFlow MERN stack application.
> It is designed to be used WITH an AI assistant. When you start a phase, tell the AI:
> **"I am starting Phase X of TeamFlow. Guide me step by step."**
> The AI will walk you through each sub-task (X.1, X.2, ...) with code, explanations, and mini questions.

---

## 📌 How to Use This Document With an AI

1. Read the phase overview before starting
2. Tell the AI which phase and sub-task you are on
3. The AI will explain the concept → give you code → ask you a mini question to test understanding
4. Complete the task → confirm to AI → move to next sub-task
5. Do NOT skip sub-tasks — each one builds on the previous

**Example prompt to give the AI:**
> "I am working on TeamFlow (MERN task management app). I am on Phase 2, Sub-task 2.3 — JWT middleware. Guide me step by step. Ask me questions and give me the code with explanation."

---

## 📋 Phase Overview Table

| Phase | Name | Focus Area | Difficulty |
|---|---|---|---|
| 1 | Foundation Setup | Project structure, server, DB connection | ⭐ Beginner |
| 2 | Authentication System | Register, Login, JWT, Protected Routes | ⭐⭐ Beginner+ |
| 3 | Project Management | Project CRUD, Members, Role guards | ⭐⭐ Intermediate |
| 4 | Task Management | Task CRUD, Kanban board, Drag-and-drop | ⭐⭐⭐ Intermediate |
| 5 | Dashboard & Analytics | Aggregation, Charts, Stats | ⭐⭐⭐ Intermediate |
| 6 | Team Collaboration | Comments, Activity Log, Notifications | ⭐⭐⭐ Intermediate |
| 7 | Real-Time Features | Socket.IO, Live updates, Live notifications | ⭐⭐⭐⭐ Advanced |
| 8 | Deployment | Build, Deploy, Production config | ⭐⭐⭐ Intermediate |

---

## ✅ Completion Checklist (Before Moving to Next Phase)

Before marking any phase as done, ALL of the following must be true:

- [ ] All backend APIs for this phase tested in Thunder Client / Postman
- [ ] Frontend renders the feature correctly with no console errors
- [ ] JWT auth works on every protected route in this phase
- [ ] All new Mongoose models/schemas created and connected
- [ ] Git committed with a clear message (e.g., `feat: phase 2 - auth system complete`)

---

---

# PHASE 1 — Foundation Setup

## 🎯 Goal
Set up a clean, working skeleton for both the frontend and backend.
By the end of this phase, the Express server runs on port 5000, React runs on port 5173, MongoDB is connected, and both communicate correctly.

## 📚 What You Will Learn
- How to structure a MERN project professionally
- How Express.js server works (`app.use`, `app.listen`, middleware chain)
- How to connect MongoDB with Mongoose
- What CORS is and why it's needed
- How environment variables work with `dotenv`
- How to set up React with Vite
- How Axios base instance works
- How React Router v6 works (basic setup)

## 🏗️ Sub-Tasks

### 1.1 — Initialize Backend Project
- Create `server/` folder
- `npm init -y` inside server
- Install: `express mongoose dotenv cors morgan nodemon`
- Create `server.js` entry point
- Set up basic Express app with a health check route: `GET /api/health`
- Test: hitting `localhost:5000/api/health` returns `{ status: "ok" }`

### 1.2 — Backend Folder Structure
- Create folders: `config/` `controllers/` `models/` `routes/` `middleware/` `utils/` `socket/`
- Add placeholder `index.js` files inside each folder
- Understand why this separation exists (MVC pattern)

### 1.3 — MongoDB Connection
- Create `config/db.js` with Mongoose connection logic
- Add `MONGO_URI` to `.env`
- Call `connectDB()` in `server.js` before starting server
- Test: console shows "MongoDB Connected" on server start

### 1.4 — Global Error Middleware
- Create `middleware/errorMiddleware.js`
- Set up a global error handler as the last `app.use()` in `server.js`
- Understand why error middleware must have 4 parameters `(err, req, res, next)`

### 1.5 — Initialize Frontend Project
- Create `client/` folder
- `npm create vite@latest` → React → JavaScript
- Install: `axios react-router-dom`
- Clean up default Vite files (App.jsx, index.css)

### 1.6 — Frontend Folder Structure
- Create folders: `api/` `components/` `context/` `hooks/` `pages/` `utils/`
- Set up `App.jsx` with `BrowserRouter` and basic routes (just placeholder pages for now)
- Create placeholder pages: `LoginPage`, `RegisterPage`, `DashboardPage`

### 1.7 — Axios Instance Setup
- Create `api/axiosInstance.js`
- Set `baseURL` from environment variable `VITE_API_BASE_URL`
- Create `.env` in client with `VITE_API_BASE_URL=http://localhost:5000/api`
- Test: make a simple GET request from React to `/api/health` and log the response

### 1.8 — React Router Basic Setup
- Set up routes in `App.jsx`:
  - `/login` → LoginPage
  - `/register` → RegisterPage
  - `/dashboard` → DashboardPage
- Add a basic `Navigate` redirect from `/` to `/login`
- Understand difference between `BrowserRouter` and `HashRouter`

## ✅ Phase 1 Expected Outcome
- Backend: Express server running, MongoDB connected, health check route working
- Frontend: React app running, basic routing working between 3 pages
- Both can communicate (Axios call from React hits Express successfully)
- Clean folder structure established for both client and server

---

---

# PHASE 2 — Authentication System

## 🎯 Goal
Build a complete auth system — register, login, logout — using JWT. Protect backend routes so only authenticated users can access them. Build login/register UI in React with AuthContext.

## 📚 What You Will Learn
- How bcryptjs hashes passwords (salt rounds, compare)
- How JWT works — sign, verify, payload, expiry
- What stateless authentication means
- How to write Express middleware (`protect`, `authorize`)
- How `AuthContext` works in React
- How Axios request interceptors work (auto-attach token)
- What protected routes are in React Router
- How to store and read JWT from localStorage
- Role-based access — storing role in JWT payload

## 🏗️ Sub-Tasks

### 2.1 — User Model
- Create `models/User.js` with Mongoose schema
- Fields: `name`, `email` (unique), `password`, `role` (enum: admin/manager/member), `avatar`, `timestamps`
- Add pre-save hook to hash password with bcryptjs before saving
- Add instance method `matchPassword(enteredPassword)` to compare hashes

### 2.2 — Auth Controller (Register + Login)
- Create `controllers/authController.js`
- `register`: validate input → check if email exists → create user → return JWT
- `login`: find user by email → compare password → return JWT
- `getMe`: return current user from `req.user` (set by middleware)
- Handle errors: duplicate email (400), wrong password (401), user not found (404)

### 2.3 — JWT Utility + Token Generation
- Create `utils/generateToken.js`
- Sign JWT with `user._id` and `role` in payload
- Use `JWT_SECRET` and `JWT_EXPIRE` from `.env`
- Understand: what goes inside JWT payload, what NOT to put (sensitive data)

### 2.4 — Protect Middleware (JWT Verification)
- Create `middleware/authMiddleware.js`
- Extract token from `Authorization: Bearer <token>` header
- Verify token with `jwt.verify()`
- Attach decoded user to `req.user`
- Return 401 if no token, 401 if token invalid/expired

### 2.5 — Authorize Middleware (Role Guard)
- Add `authorize(...roles)` function to authMiddleware
- Takes allowed roles as arguments: `authorize('admin', 'manager')`
- Checks `req.user.role` against allowed roles
- Returns 403 Forbidden if role not allowed

### 2.6 — Auth Routes
- Create `routes/authRoutes.js`
- Wire up: POST `/register`, POST `/login`, GET `/me` (protected)
- Mount in `server.js`: `app.use('/api/auth', authRoutes)`
- Test all 3 routes in Thunder Client / Postman

### 2.7 — AuthContext in React
- Create `context/AuthContext.jsx`
- State: `user`, `token`, `isAuthenticated`, `loading`
- Methods: `login(email, password)`, `logout()`, `loadUser()`
- On mount: check localStorage for token → call `/api/auth/me` to restore session
- Wrap entire app with `<AuthProvider>` in `main.jsx`

### 2.8 — Axios Interceptor (Auto-attach Token)
- Update `api/axiosInstance.js`
- Add request interceptor: before every request, read token from localStorage and attach as `Authorization: Bearer <token>` header
- Add response interceptor: if 401 received → call logout() and redirect to `/login`

### 2.9 — Login & Register Pages (UI)
- Build `LoginPage.jsx` with controlled form (email, password)
- Build `RegisterPage.jsx` with controlled form (name, email, password, role)
- On submit: call `authApi.login()` or `authApi.register()`
- On success: store token → update AuthContext → navigate to `/dashboard`
- Show error messages below form on failure

### 2.10 — ProtectedRoute Component
- Create `components/layout/ProtectedRoute.jsx`
- If `isAuthenticated` is false → redirect to `/login`
- If `isAuthenticated` is true → render the children (the actual page)
- Wrap `/dashboard` and all future protected routes with this component

### 2.11 — Role-Based Route Guard (AdminRoute)
- Create `components/layout/AdminRoute.jsx`
- If user role is not `admin` → redirect to `/dashboard`
- Use for `/admin` route

## ✅ Phase 2 Expected Outcome
- Register new user → JWT returned → stored in localStorage
- Login → JWT verified → user loaded into AuthContext
- Protected routes redirect unauthenticated users to `/login`
- On page refresh → session restored from localStorage via `/api/auth/me`
- Admin-only routes reject non-admin users

---

---

# PHASE 3 — Project Management

## 🎯 Goal
Build full CRUD for projects. Allow managers/admins to create projects, add/remove members, and control access. Members can only see projects they belong to.

## 📚 What You Will Learn
- Mongoose references (`ref`) and `populate()` for relational data
- How to build many-to-many relationships in MongoDB (users ↔ projects via members array)
- How to filter MongoDB queries based on logged-in user
- Middleware chaining on routes (protect → authorize → controller)
- Modal forms in React
- Conditional rendering based on role
- How to lift state and pass data through props

## 🏗️ Sub-Tasks

### 3.1 — Project Model
- Create `models/Project.js`
- Fields: `name`, `description`, `owner` (ref: User), `members` (array of `{user: ref:User, role: String}`), `status` (active/completed/archived), `timestamps`
- Understand embedding vs referencing — why members is an array of refs here

### 3.2 — Project Controller (CRUD)
- Create `controllers/projectController.js`
- `createProject`: create project, auto-add creator as owner + first member
- `getProjects`: return only projects where `req.user._id` is in `members` array
- `getProjectById`: return project with members populated, check if user is a member
- `updateProject`: only owner or admin can update
- `deleteProject`: only admin can delete

### 3.3 — Member Management Controller
- `addMember`: add user to `project.members` — check if already a member
- `removeMember`: remove user from `project.members` — owner cannot be removed
- Both require manager or admin role

### 3.4 — Project Routes
- Create `routes/projectRoutes.js`
- Mount: `app.use('/api/projects', projectRoutes)`
- Apply `protect` to all routes
- Apply `authorize('admin', 'manager')` to create, update, delete, member routes
- Test all routes in Thunder Client

### 3.5 — Projects Page (UI)
- Build `ProjectsPage.jsx`
- Fetch all projects with `GET /api/projects` on mount
- Display as `ProjectCard` grid
- Each card shows: project name, description, member count, task count (placeholder), status badge

### 3.6 — Create Project Modal
- Build `ProjectForm.jsx` modal with controlled form (name, description)
- Show "Create Project" button only if user role is manager or admin
- On submit: POST to `/api/projects` → refresh project list

### 3.7 — Project Detail Page (Shell)
- Build `ProjectDetailPage.jsx` (Kanban content comes in Phase 4)
- Show project name, description, members list
- "Add Member" button (for PM/Admin): opens search input → search users by name/email → add to project
- "Remove Member" button next to each member (for PM/Admin)

### 3.8 — ProjectContext
- Create `context/ProjectContext.jsx`
- State: `projects[]`, `selectedProject`, `loading`
- Methods: `fetchProjects()`, `createProject()`, `selectProject()`
- Wrap app (or just project pages) with `<ProjectProvider>`

## ✅ Phase 3 Expected Outcome
- Managers can create, update projects
- Members only see their own projects
- Members can be added/removed from a project
- Project detail page shows members correctly
- All project API routes protected and role-guarded

---

---

# PHASE 4 — Task Management

## 🎯 Goal
Build the full task system — create tasks, assign them, update status, and visualize on a Kanban board with drag-and-drop between columns.

## 📚 What You Will Learn
- Complex query filtering in Mongoose (`?status=`, `?assignee=`, `?project=`)
- Mongoose `populate()` with multiple refs in one query
- How drag-and-drop works with `react-beautiful-dnd`
- Controlled modal forms with dynamic data (user list for assignee)
- Organizing tasks into columns by status on the frontend
- PATCH vs PUT — when to use each
- How nested routes work (`/api/tasks/project/:projectId`)

## 🏗️ Sub-Tasks

### 4.1 — Task Model
- Create `models/Task.js`
- Fields: `title`, `description`, `project` (ref: Project), `assignee` (ref: User), `createdBy` (ref: User), `status` (todo/inprogress/review/done), `priority` (low/medium/high/critical), `dueDate`, `labels[]`, `timestamps`

### 4.2 — Task Controller (CRUD)
- Create `controllers/taskController.js`
- `createTask`: manager/admin only, auto-set `createdBy`
- `getTasksByProject`: fetch all tasks for a project, support query filters `?status=&priority=&assignee=`
- `getTaskById`: return single task with assignee + createdBy populated
- `updateTask`: manager/admin or the assignee themselves
- `deleteTask`: manager/admin only
- `updateTaskStatus`: any project member (assignee) — PATCH endpoint

### 4.3 — Task Routes
- Create `routes/taskRoutes.js`
- Mount: `app.use('/api/tasks', taskRoutes)`
- Wire up all task endpoints with correct middleware
- Test all routes with various filter combinations in Thunder Client

### 4.4 — Kanban Board (UI Shell)
- Inside `ProjectDetailPage.jsx`, build the Kanban board layout
- 4 columns: Todo | In Progress | Review | Done
- Fetch tasks with `GET /api/tasks/project/:projectId`
- Group tasks by `status` field on the frontend
- Render tasks inside the correct column

### 4.5 — TaskCard Component
- Build `TaskCard.jsx`
- Display: task title, assignee avatar, priority badge, due date
- Color-code priority (Low=green, Medium=yellow, High=orange, Critical=red)
- Show overdue indicator if `dueDate < today`

### 4.6 — Drag-and-Drop with react-beautiful-dnd
- Install `react-beautiful-dnd`
- Wrap Kanban board with `<DragDropContext onDragEnd={handleDragEnd}>`
- Each column is a `<Droppable>`
- Each TaskCard is a `<Draggable>`
- `handleDragEnd`: when card dropped in new column → call `PATCH /api/tasks/:id/status` with new status

### 4.7 — Task Create/Edit Modal
- Build `TaskForm.jsx` modal
- Fields: title, description, assignee (dropdown of project members), priority, due date
- Show this modal on "Add Task" button click (PM/Admin only)
- On submit: POST to `/api/tasks` → re-fetch tasks for Kanban

### 4.8 — Task Detail Page
- Build `TaskDetailPage.jsx`
- Show: all task fields, assignee info, priority badge, due date, status
- "Edit" button for PM/Admin → opens TaskForm in edit mode
- CommentBox placeholder (wired in Phase 6)
- ActivityLog placeholder (wired in Phase 6)

## ✅ Phase 4 Expected Outcome
- Full Kanban board visible with tasks in correct columns
- Drag-and-drop works — dropping card updates status in DB
- Task create/edit modal fully functional
- Task detail page shows complete task info
- Tasks filtered correctly by project

---

---

# PHASE 5 — Dashboard & Analytics

## 🎯 Goal
Build a meaningful dashboard that shows real-time stats using MongoDB aggregation and Recharts visualizations.

## 📚 What You Will Learn
- MongoDB Aggregation Pipeline — `$match`, `$group`, `$count`, `$lookup`
- When to use aggregation vs regular queries
- How to design a dashboard API that returns multiple stats in one call
- Recharts library — BarChart, PieChart, LineChart basics
- Skeleton loaders for better UX during data fetch
- `Promise.all()` for parallel async calls

## 🏗️ Sub-Tasks

### 5.1 — Dashboard API (Backend)
- Create `controllers/dashboardController.js`
- Single endpoint: `GET /api/dashboard`
- Returns all of these in one response:
  - Total tasks assigned to `req.user`
  - Tasks by status count (todo, inprogress, review, done)
  - Overdue tasks (dueDate < today AND status != done)
  - Projects user belongs to (count + list)
  - Recent task updates (last 5 tasks updated)

### 5.2 — Aggregation Queries
- Use `Task.aggregate()` with `$match` + `$group` to count tasks by status
- Use `$match` with date comparison for overdue detection
- Understand pipeline stages: data flows through each stage sequentially

### 5.3 — Dashboard Page (UI)
- Build `DashboardPage.jsx`
- Fetch from `GET /api/dashboard` on mount
- Show loading skeleton while fetching

### 5.4 — StatsCard Component
- Build `StatsCard.jsx`
- Props: `title`, `value`, `icon`, `color`
- Display 4 cards: Total Tasks / In Progress / Done / Overdue
- Style with color-coded left border

### 5.5 — Charts with Recharts
- Install `recharts`
- Add `PieChart` showing task distribution by status
- Add `BarChart` showing tasks per project
- Connect to dashboard API data

### 5.6 — Recent Tasks & Project Summary
- Build `RecentTasks.jsx` — list of last 5 updated tasks with status badge
- Build `ProjectSummary.jsx` — each project shows a progress bar (done / total tasks)

## ✅ Phase 5 Expected Outcome
- Dashboard loads with real stats from DB
- Charts render correctly with actual data
- Stats cards show correct task counts
- Overdue tasks highlighted
- Project progress visible

---

---

# PHASE 6 — Team Collaboration

## 🎯 Goal
Add comments on tasks, activity logs for every task change, and in-app notifications when tasks are assigned or status changes.

## 📚 What You Will Learn
- Embedding vs referencing — why comments are a separate collection (not embedded in Task)
- How to trigger side effects inside controllers (create notification when task assigned)
- Activity log pattern — storing "what changed" as records
- How to show unread notification count in UI
- Real-time readiness — structuring notifications for later Socket.IO integration

## 🏗️ Sub-Tasks

### 6.1 — Comment Model + Controller
- Create `models/Comment.js` — fields: `task` (ref), `author` (ref), `content`, `timestamps`
- Create `controllers/commentController.js`
- `addComment`: any project member, create comment, populate author before returning
- `getCommentsByTask`: return all comments for a task, sorted by createdAt ascending
- `deleteComment`: only the comment author or admin

### 6.2 — Comment Routes
- Create `routes/commentRoutes.js`
- Wire up POST `/task/:taskId`, GET `/task/:taskId`, DELETE `/:id`
- Apply `protect` middleware to all

### 6.3 — CommentBox Component (UI)
- Build `CommentBox.jsx`
- Show existing comments in chronological order (author avatar, name, content, time)
- Input box at bottom — on submit → POST comment → prepend to list
- Delete button on own comments

### 6.4 — Notification Model + Controller
- Create `models/Notification.js` — fields: `user` (ref), `type`, `message`, `isRead`, `relatedTask`, `relatedProject`, `timestamps`
- Create `controllers/notificationController.js`
- `getNotifications`: return all notifications for `req.user`, sorted by newest first
- `markAsRead`: set `isRead = true` for a notification
- `clearAll`: delete all notifications for `req.user`

### 6.5 — Notification Triggers (In Controllers)
- Inside `taskController.createTask` → if assignee is set → create Notification for that user
- Inside `taskController.updateTask` → if assignee changes → create Notification for new assignee
- Inside `projectController.addMember` → create Notification for added user
- Create `utils/sendNotification.js` helper to avoid duplicate code

### 6.6 — Notification Routes
- Create `routes/notificationRoutes.js`
- Wire up GET `/`, PATCH `/:id/read`, DELETE `/`
- Mount in server.js

### 6.7 — Notification Bell (UI)
- Add bell icon in `Navbar.jsx`
- Show unread count badge (red dot with number)
- On click → open dropdown showing last 10 notifications
- Mark as read when clicked → update UI instantly

### 6.8 — ActivityLog Component
- On every task update (status change, reassign, priority change), store a log entry
- Add `activityLog` field to Task model: array of `{ user, action, timestamp }`
- Or create a separate lightweight `ActivityLog` model
- Display in `TaskDetailPage.jsx` as a timeline

## ✅ Phase 6 Expected Outcome
- Users can comment on any task
- Notifications created automatically when tasks assigned or members added
- Notification bell shows unread count
- Activity log shows task change history
- All actions reflected in UI without page refresh

---

---

# PHASE 7 — Real-Time Features

## 🎯 Goal
Add Socket.IO so that task updates, new tasks, and notifications appear live without page refresh. Users in the same project see each other's changes instantly.

## 📚 What You Will Learn
- How WebSockets differ from HTTP
- Socket.IO architecture — server, client, events, rooms
- How to join and leave rooms (per project)
- How to emit events from REST API controllers
- How to listen to events in React
- SocketContext pattern in React
- How to update React state from socket events without full re-render

## 🏗️ Sub-Tasks

### 7.1 — Socket.IO Server Setup
- Install `socket.io` in server
- Attach Socket.IO to the HTTP server in `server.js`
- Create `socket/socketHandler.js`
- Handle `connection` and `disconnect` events
- Log connected clients for debugging

### 7.2 — Project Rooms
- On client connection, listen for `join:project` event with `projectId`
- Server: `socket.join('project:' + projectId)`
- On page leave / disconnect: `socket.leave('project:' + projectId)`
- Each project has its own isolated room

### 7.3 — User-Specific Rooms (For Notifications)
- On connection, also join `user:<userId>` room
- This allows sending notifications to specific users without broadcasting to everyone

### 7.4 — Emit Events from Controllers
- In `taskController.createTask` → emit `task:created` to `project:<projectId>` room
- In `taskController.updateTask` → emit `task:updated` to `project:<projectId>` room
- In `taskController.updateTaskStatus` → emit `task:updated` to `project:<projectId>` room
- In `notificationController` (or sendNotification util) → emit `notification:new` to `user:<userId>` room
- Access socket.io instance from controllers via `req.app.get('io')`

### 7.5 — Socket.IO Client Setup (React)
- Install `socket.io-client` in client
- Create `context/SocketContext.jsx`
- Initialize socket with server URL + auth token on login
- Expose socket instance via context

### 7.6 — useSocket Custom Hook
- Create `hooks/useSocket.js`
- Methods: `joinProject(projectId)`, `leaveProject(projectId)`, `on(event, handler)`, `off(event, handler)`

### 7.7 — Live Kanban Board Updates
- In `ProjectDetailPage.jsx`, use `useSocket` to:
  - Join project room on mount, leave on unmount
  - Listen for `task:created` → add task to correct column state
  - Listen for `task:updated` → find and update task in state
- No page refresh needed — board updates automatically

### 7.8 — Live Notifications
- In `Navbar.jsx` (or NotificationContext), listen for `notification:new`
- When received → prepend to notification list → increment unread count badge
- Show toast popup for new notifications

## ✅ Phase 7 Expected Outcome
- Open the same project in two browser tabs
- Create a task in Tab 1 → appears in Tab 2 without refresh
- Drag task to new column in Tab 1 → Tab 2 updates instantly
- Assign task to a user → they see notification badge update live
- Socket connections properly cleaned up when navigating away

---

---

# PHASE 8 — Deployment

## 🎯 Goal
Deploy the complete application so it is live on the internet. Backend on Render, frontend on Vercel, database on MongoDB Atlas.

## 📚 What You Will Learn
- Difference between development and production environments
- How to build a React/Vite app for production (`npm run build`)
- How environment variables work differently in production
- How Render handles Node.js apps (free tier, cold starts)
- How to configure CORS for production origin
- How MongoDB Atlas IP whitelisting works for production
- How to write a good README with setup instructions

## 🏗️ Sub-Tasks

### 8.1 — Prepare Backend for Production
- Add `NODE_ENV=production` to production env
- Update CORS config: allow only the Vercel frontend URL in production
- Make sure all secrets are in env (no hardcoded values)
- Add `engines` field to `package.json`: `"node": ">=18.0.0"`
- Test that server starts cleanly with `node server.js` (no nodemon)

### 8.2 — MongoDB Atlas Production Config
- In Atlas → Network Access → allow `0.0.0.0/0` (all IPs) for production
- Make sure `MONGO_URI` is correct and working from outside localhost
- Test connection string from a different machine or Render shell

### 8.3 — Deploy Backend to Render
- Create account at render.com
- New Web Service → connect GitHub repo → select `server/` as root
- Set build command: `npm install`
- Set start command: `node server.js`
- Add all env variables from `.env` in Render dashboard
- Test: `https://your-app.onrender.com/api/health` returns OK

### 8.4 — Prepare Frontend for Production
- Update `client/.env.production`:
  - `VITE_API_BASE_URL=https://your-render-app.onrender.com/api`
  - `VITE_SOCKET_URL=https://your-render-app.onrender.com`
- Run `npm run build` → check `dist/` folder generated correctly
- Test locally with `npm run preview`

### 8.5 — Deploy Frontend to Vercel
- Create account at vercel.com
- Import GitHub repo → select `client/` as root directory
- Set framework: Vite
- Add environment variables in Vercel dashboard
- Deploy → test live URL

### 8.6 — End-to-End Testing on Production
- Register a new user on live app
- Create a project, add member
- Create tasks, drag between columns
- Check that Socket.IO works on production (look for connection in browser console)
- Check notifications work

### 8.7 — Final README & GitHub Polish
- Write a proper project `README.md` with:
  - Project description + screenshots
  - Tech stack
  - Local setup instructions
  - Live demo link
  - Features list
- Add `.gitignore` (node_modules, .env, dist)
- Make sure no secrets are committed to GitHub
- Add meaningful commit history

## ✅ Phase 8 Expected Outcome
- Live backend URL (Render) responding correctly
- Live frontend URL (Vercel) loading and functioning
- Full app works end-to-end on production
- GitHub repo clean, professional, ready to show recruiters

---

---

## 🎓 Complete Learning Outcomes Summary

### React Concepts
| Concept | Learned In Phase |
|---|---|
| Component architecture | 1 |
| React Router v6, protected routes | 1, 2 |
| useState, useEffect | 2, 3 |
| Context API (AuthContext, ProjectContext) | 2, 3 |
| Custom hooks (useAuth, useSocket) | 2, 7 |
| Controlled forms + validation | 2, 3, 4 |
| Conditional rendering by role | 3 |
| Drag-and-drop (react-beautiful-dnd) | 4 |
| Charts (Recharts) | 5 |
| Real-time state updates from socket events | 7 |
| Axios interceptors | 2 |

### Backend / Node.js Concepts
| Concept | Learned In Phase |
|---|---|
| Express setup + middleware chain | 1 |
| REST API design + status codes | 1, 2 |
| Global error handling | 1 |
| bcryptjs + password hashing | 2 |
| JWT — sign, verify, expiry | 2 |
| Protect + authorize middleware | 2 |
| Mongoose schema + model | 2, 3 |
| Refs + populate() | 3 |
| Query filtering with params | 4 |
| Aggregation pipeline | 5 |
| Side effects in controllers (notifications) | 6 |
| Socket.IO server setup + rooms | 7 |
| Production config + deployment | 8 |

### Database Concepts
| Concept | Learned In Phase |
|---|---|
| Schema design | 2, 3 |
| Embedding vs referencing | 3, 6 |
| Many-to-many via array of refs | 3 |
| populate() for joins | 3, 4 |
| Query filtering | 4 |
| Aggregation pipeline | 5 |
| Indexing (email unique) | 2 |

### System Design Concepts
| Concept | Learned In Phase |
|---|---|
| MVC folder structure | 1 |
| Stateless auth with JWT | 2 |
| Role-based access control (RBAC) | 2, 3 |
| API contract design | 1–6 |
| Event-driven architecture | 7 |
| Frontend-backend separation | 8 |
| Production vs development environments | 8 |

---

## 📅 Suggested Timeline

| Week | Phases |
|---|---|
| Week 1 | Phase 1 + Phase 2 |
| Week 2 | Phase 3 + Phase 4 (Part A — backend + basic UI) |
| Week 3 | Phase 4 (Part B — Kanban + drag-drop) + Phase 5 |
| Week 4 | Phase 6 + Phase 7 |
| Week 5 | Phase 8 + polish + GitHub cleanup |

---

## 💬 AI Prompt Templates

Use these exact prompts to get the best guidance from an AI assistant:

**Starting a new phase:**
> "I am building TeamFlow — a MERN team task management app. I am starting Phase [X]: [Phase Name]. Read my context and guide me through sub-task [X.1] step by step. Explain the concept first, then give me the code with comments, then ask me a mini question to confirm I understood."

**When stuck on a sub-task:**
> "I am on TeamFlow Phase [X], sub-task [X.Y]. I am stuck on [specific problem]. Here is my current code: [paste code]. What am I doing wrong and why?"

**Moving to next sub-task:**
> "Phase [X], sub-task [X.Y] is done. Move me to sub-task [X.Z] and guide me."

**Concept doubt mid-phase:**
> "While working on Phase [X] of TeamFlow, I got confused about [concept]. Explain it to me clearly with a simple example and then connect it back to my current sub-task."

---

*This roadmap is designed to be used iteratively. Share this document with any AI at the start of a session and it will have full context to guide you through any phase of the TeamFlow project.*
