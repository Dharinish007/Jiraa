# 📋 TeamFlow — Team Task Management Application

> A full-stack mini Jira/Trello clone built with the MERN stack.
> Designed for teams to create projects, manage tasks, assign work, track progress, and collaborate in real time.

---

## 🧭 Table of Contents

1. [Application Overview](#application-overview)
2. [Real-World Use Case](#real-world-use-case)
3. [User Roles](#user-roles)
4. [Tech Stack](#tech-stack)
5. [Folder Structure](#folder-structure)
6. [Features](#features)
7. [Pages & Routes](#pages--routes)
8. [UI Components](#ui-components)
9. [Database Collections](#database-collections)
10. [API Endpoints](#api-endpoints)
11. [Authentication & Authorization](#authentication--authorization)
12. [State Management](#state-management)
13. [Real-Time Features](#real-time-features)
14. [Environment Variables](#environment-variables)
15. [Key User Flow](#key-user-flow)

---

## Application Overview

**TeamFlow** is a collaborative team task management web application. It allows teams to:

- Create and manage projects
- Create tasks inside projects and assign them to team members
- Track task progress through a Kanban board (Todo → In Progress → Review → Done)
- Comment on tasks and collaborate asynchronously
- Receive real-time notifications when tasks are updated or assigned
- View dashboard analytics showing project and task summaries

The application follows industry-standard REST API design, JWT-based authentication, role-based access control (RBAC), and clean MVC architecture on the backend.

---

## Real-World Use Case

| Scenario | How TeamFlow Helps |
|---|---|
| Software development team | Track features, bugs, and sprints |
| Freelancer managing clients | Separate projects per client, track deliverables |
| Student group project | Assign tasks, check progress, meet deadlines |
| Small startup | Lightweight project management without paying for Jira |

---

## User Roles

| Role | Permissions |
|---|---|
| **Admin** | Full access — manage all users, projects, tasks; delete anything |
| **Project Manager (PM)** | Create/edit projects, assign members, manage tasks within their projects |
| **Member** | View assigned projects, update task status, add comments |

Role is stored on the `User` document and enforced on every protected API route via middleware.

---

## Tech Stack

### Frontend
| Tool | Purpose |
|---|---|
| React 18 | UI library |
| React Router v6 | Client-side routing |
| Axios | HTTP client for API calls |
| Context API | Global state (auth, projects, tasks) |
| react-beautiful-dnd | Drag-and-drop for Kanban board |
| Recharts | Dashboard analytics charts |
| Tailwind CSS | Utility-first styling |
| Socket.IO Client | Real-time event handling |

### Backend
| Tool | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web framework / REST API |
| Mongoose | MongoDB ODM |
| JSON Web Token (JWT) | Stateless authentication |
| bcryptjs | Password hashing |
| Socket.IO | Real-time WebSocket communication |
| dotenv | Environment variable management |
| cors | Cross-origin request handling |
| morgan | HTTP request logging |
| express-validator | Request body validation |

### Database
| Tool | Purpose |
|---|---|
| MongoDB Atlas | Cloud-hosted NoSQL database |
| Mongoose | Schema definition and query building |

### Dev Tools
| Tool | Purpose |
|---|---|
| Vite | Frontend build tool |
| Nodemon | Backend auto-restart during development |
| Thunder Client / Postman | API testing |
| Git + GitHub | Version control |
| Render | Backend deployment |
| Vercel / Netlify | Frontend deployment |

---

## Folder Structure

```
teamflow/
│
├── client/                          # React Frontend
│   ├── public/
│   └── src/
│       ├── api/                     # Axios instance + API call functions
│       │   ├── axiosInstance.js
│       │   ├── authApi.js
│       │   ├── projectApi.js
│       │   ├── taskApi.js
│       │   └── notificationApi.js
│       │
│       ├── components/              # Reusable UI components
│       │   ├── common/              # Button, Input, Modal, Loader, Toast, Avatar
│       │   ├── layout/              # Navbar, Sidebar, ProtectedRoute
│       │   ├── auth/                # LoginForm, RegisterForm
│       │   ├── dashboard/           # StatsCard, ProjectSummary, RecentTasks
│       │   ├── projects/            # ProjectCard, ProjectForm, MemberList
│       │   ├── kanban/              # KanbanBoard, KanbanColumn, TaskCard
│       │   └── tasks/               # TaskDetail, CommentBox, ActivityLog, PriorityBadge
│       │
│       ├── context/                 # React Context providers
│       │   ├── AuthContext.jsx
│       │   ├── ProjectContext.jsx
│       │   └── SocketContext.jsx
│       │
│       ├── hooks/                   # Custom React hooks
│       │   ├── useAuth.js
│       │   ├── useTasks.js
│       │   └── useSocket.js
│       │
│       ├── pages/                   # Page-level components (one per route)
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── ProjectsPage.jsx
│       │   ├── ProjectDetailPage.jsx
│       │   ├── TaskDetailPage.jsx
│       │   ├── ProfilePage.jsx
│       │   └── AdminPage.jsx
│       │
│       ├── utils/                   # Helper functions (date, format, validation)
│       ├── App.jsx                  # Root component with router setup
│       └── main.jsx                 # React entry point
│
├── server/                          # Node.js + Express Backend
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   │
│   ├── controllers/                 # Route handler logic
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── projectController.js
│   │   ├── taskController.js
│   │   ├── commentController.js
│   │   └── notificationController.js
│   │
│   ├── middleware/                  # Express middleware
│   │   ├── authMiddleware.js        # JWT verify (protect)
│   │   ├── roleMiddleware.js        # Role-based guard (authorize)
│   │   ├── errorMiddleware.js       # Global error handler
│   │   └── validateMiddleware.js    # express-validator wrapper
│   │
│   ├── models/                      # Mongoose schemas
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── Task.js
│   │   ├── Comment.js
│   │   └── Notification.js
│   │
│   ├── routes/                      # Express route definitions
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── taskRoutes.js
│   │   ├── commentRoutes.js
│   │   └── notificationRoutes.js
│   │
│   ├── utils/                       # Server utilities
│   │   ├── generateToken.js
│   │   └── sendNotification.js
│   │
│   ├── socket/
│   │   └── socketHandler.js         # Socket.IO event handlers
│   │
│   └── server.js                    # Express app entry point
│
├── .env                             # Environment variables (never commit)
├── .gitignore
└── README.md
```

---

## Features

### Core Features
- User registration and login with JWT authentication
- Password hashing using bcryptjs
- Role-based access control (Admin / PM / Member)
- Create, read, update, delete Projects
- Add and remove team members from projects
- Create tasks inside projects with title, description, priority, due date, assignee
- Task status flow: `Todo → In Progress → Review → Done`
- Kanban board view with drag-and-drop across columns
- Task detail view with full info
- Dashboard with stats (total tasks, in-progress, done, overdue)
- Protected routes — unauthenticated users redirected to login

### Advanced Features
- Task priority levels: Low / Medium / High / Critical
- Overdue task detection based on due date
- Comments on tasks
- Activity log on task changes
- In-app notifications (task assigned, status changed)
- Filter tasks by status, priority, assignee
- Search users when adding to projects
- Project progress bars
- Charts using Recharts (task distribution by status)

### Optional / Bonus Features
- Real-time updates with Socket.IO (task updated in one tab → reflects in another)
- Live notifications without page refresh
- Admin panel to manage all users
- Dark mode toggle
- Responsive UI (works on mobile and tablet)

---

## Pages & Routes

| Page | Route | Access Level | Description |
|---|---|---|---|
| Login | `/login` | Public | Email + password login form |
| Register | `/register` | Public | Account creation form |
| Dashboard | `/dashboard` | Protected (all roles) | Stats, recent tasks, project overview |
| Projects List | `/projects` | Protected (all roles) | All user's projects as cards |
| Project Detail | `/projects/:id` | Protected (member of project) | Kanban board for that project |
| Task Detail | `/tasks/:id` | Protected (member of project) | Full task info, comments, activity |
| Profile | `/profile` | Protected (all roles) | View/edit own profile |
| Admin Panel | `/admin` | Admin only | Manage all users, see all projects |

**Route protection logic:**
- `/login`, `/register` → redirect to `/dashboard` if already logged in
- All other routes → redirect to `/login` if no valid token
- `/admin` → redirect to `/dashboard` if not Admin role

---

## UI Components

### Layout Components
| Component | Purpose |
|---|---|
| `Navbar` | Top bar with user avatar, notifications bell, logout |
| `Sidebar` | Left nav with links to Dashboard, Projects, Profile |
| `ProtectedRoute` | Wraps routes — checks auth token before rendering |

### Auth Components
| Component | Purpose |
|---|---|
| `LoginForm` | Email + password inputs, submit → calls login API |
| `RegisterForm` | Name, email, password inputs, role selection |

### Dashboard Components
| Component | Purpose |
|---|---|
| `StatsCard` | Single metric box (e.g., "12 Tasks In Progress") |
| `ProjectSummary` | Project card with progress bar |
| `RecentTasks` | List of recently updated tasks across all projects |

### Project Components
| Component | Purpose |
|---|---|
| `ProjectCard` | Card showing project name, member count, task count |
| `ProjectForm` | Modal form to create or edit a project |
| `MemberList` | Shows current members, add/remove buttons |

### Kanban Components
| Component | Purpose |
|---|---|
| `KanbanBoard` | Wrapper containing 4 columns |
| `KanbanColumn` | Single status column (Todo, In Progress, Review, Done) |
| `TaskCard` | Draggable card inside a column showing task summary |
| `TaskForm` | Modal to create or edit a task |

### Task Components
| Component | Purpose |
|---|---|
| `TaskDetail` | Full task info — title, description, assignee, dates, priority |
| `CommentBox` | Add comments and view comment thread |
| `ActivityLog` | Timeline of changes made to the task |
| `PriorityBadge` | Colored badge for Low / Medium / High / Critical |

### Common Components
| Component | Purpose |
|---|---|
| `Button` | Reusable button with variants (primary, danger, ghost) |
| `Input` | Controlled text input with label and error display |
| `Modal` | Overlay modal wrapper |
| `Loader` | Spinner for loading states |
| `Toast` | Notification pop-up (success, error, info) |
| `Avatar` | User profile image with initials fallback |

---

## Database Collections

### `users`
```
_id           ObjectId
name          String (required)
email         String (required, unique)
password      String (hashed with bcrypt)
role          String (enum: admin | manager | member, default: member)
avatar        String (URL, optional)
createdAt     Date
updatedAt     Date
```

### `projects`
```
_id           ObjectId
name          String (required)
description   String
owner         ObjectId → ref: User
members       Array of { user: ObjectId → ref: User, role: String }
status        String (enum: active | completed | archived, default: active)
createdAt     Date
updatedAt     Date
```

### `tasks`
```
_id           ObjectId
title         String (required)
description   String
project       ObjectId → ref: Project (required)
assignee      ObjectId → ref: User
createdBy     ObjectId → ref: User
status        String (enum: todo | inprogress | review | done, default: todo)
priority      String (enum: low | medium | high | critical, default: medium)
dueDate       Date
labels        Array of String
attachments   Array of String (file URLs)
createdAt     Date
updatedAt     Date
```

### `comments`
```
_id           ObjectId
task          ObjectId → ref: Task (required)
author        ObjectId → ref: User (required)
content       String (required)
createdAt     Date
```

### `notifications`
```
_id           ObjectId
user          ObjectId → ref: User (required)
type          String (enum: task_assigned | status_changed | commented | added_to_project)
message       String
isRead        Boolean (default: false)
relatedTask   ObjectId → ref: Task (optional)
relatedProject ObjectId → ref: Project (optional)
createdAt     Date
```

### Relationships Summary
```
User     (1) ────────── (*) Project    [owner]
User     (*) ────────── (*) Project    [members array — many-to-many]
Project  (1) ────────── (*) Task       [project ref on Task]
User     (1) ────────── (*) Task       [assignee ref on Task]
Task     (1) ────────── (*) Comment    [task ref on Comment]
User     (1) ────────── (*) Notification [user ref on Notification]
```

---

## API Endpoints

### Auth Routes — `/api/auth`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Register new user |
| POST | `/login` | Public | Login, returns JWT |
| GET | `/me` | Protected | Get current logged-in user |

### User Routes — `/api/users`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Admin | Get all users |
| GET | `/:id` | Protected | Get user by ID |
| PUT | `/:id` | Protected (own) | Update profile |
| DELETE | `/:id` | Admin | Delete user |
| GET | `/search?q=` | Protected | Search users by name/email |

### Project Routes — `/api/projects`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/` | PM / Admin | Create project |
| GET | `/` | Protected | Get all projects user belongs to |
| GET | `/:id` | Project member | Get single project details |
| PUT | `/:id` | PM / Admin | Update project |
| DELETE | `/:id` | Admin | Delete project |
| POST | `/:id/members` | PM / Admin | Add member to project |
| DELETE | `/:id/members/:userId` | PM / Admin | Remove member from project |

### Task Routes — `/api/tasks`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/` | PM / Admin | Create task |
| GET | `/` | Protected | Get tasks (with filters) |
| GET | `/:id` | Project member | Get single task |
| PUT | `/:id` | PM / Admin / Assignee | Update task |
| DELETE | `/:id` | PM / Admin | Delete task |
| GET | `/project/:projectId` | Project member | All tasks in a project |
| PATCH | `/:id/status` | Member (assignee) | Update status only |

### Comment Routes — `/api/comments`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/task/:taskId` | Project member | Add comment |
| GET | `/task/:taskId` | Project member | Get all comments for task |
| DELETE | `/:id` | Comment author / Admin | Delete comment |

### Notification Routes — `/api/notifications`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Protected | Get own notifications |
| PATCH | `/:id/read` | Protected | Mark as read |
| DELETE | `/` | Protected | Clear all notifications |

---

## Authentication & Authorization

### How JWT Auth Works
```
1. User logs in → server validates credentials
2. Server signs a JWT with user._id + role, with expiry (e.g. 7 days)
3. JWT returned to client → stored in localStorage
4. Every subsequent API request sends JWT in Authorization header:
   Authorization: Bearer <token>
5. protect middleware on server decodes and verifies the token
6. authorize middleware checks if the user's role is allowed for that route
7. If token is expired or invalid → 401 Unauthorized response
```

### Middleware Chain (per protected route)
```
Request → protect (verify JWT) → authorize (check role) → controller
```

### Role Permission Table
| Action | Member | Manager | Admin |
|---|---|---|---|
| View own projects | ✅ | ✅ | ✅ |
| Create project | ❌ | ✅ | ✅ |
| Delete project | ❌ | ❌ | ✅ |
| Create task | ❌ | ✅ | ✅ |
| Update task status | ✅ (own) | ✅ | ✅ |
| Add member to project | ❌ | ✅ | ✅ |
| View all users | ❌ | ❌ | ✅ |
| Delete user | ❌ | ❌ | ✅ |

---

## State Management

### Approach: Context API (with custom hooks)

```
AuthContext
  └── Stores: user, token, isAuthenticated
  └── Methods: login(), logout(), updateUser()
  └── Consumed by: ProtectedRoute, Navbar, all API calls

ProjectContext
  └── Stores: projects[], selectedProject
  └── Methods: fetchProjects(), createProject(), selectProject()
  └── Consumed by: ProjectsPage, ProjectDetailPage

SocketContext
  └── Stores: socket instance
  └── Methods: emitEvent(), listenEvent()
  └── Consumed by: KanbanBoard, Navbar (for live notifications)
```

### Custom Hooks
```
useAuth()        → access AuthContext — login, logout, user info
useTasks()       → fetch/filter tasks for a project
useSocket()      → emit and listen to socket events
useNotifications() → fetch and mark notifications
```

---

## Real-Time Features

**Technology:** Socket.IO (WebSocket fallback to long polling)

### Events

| Event Name | Triggered When | Received By |
|---|---|---|
| `task:created` | New task added to project | All members of that project |
| `task:updated` | Task status/info changed | All members of that project |
| `task:deleted` | Task deleted | All members of that project |
| `notification:new` | Task assigned to user | That specific user |

### Room Strategy
- Each project has its own Socket.IO room: `project:<projectId>`
- When a user opens a project → they join that room
- When a user leaves the page → they leave the room
- Notifications are sent to a user-specific room: `user:<userId>`

---

## Environment Variables

### Server `.env`
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/teamflow
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Client `.env`
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## Key User Flow

```
1. User visits app → hits / → redirected to /login (if not authenticated)

2. User registers → POST /api/auth/register
   → JWT returned → stored in localStorage
   → Redirected to /dashboard

3. User creates a project → POST /api/projects
   → Project appears in /projects list

4. User adds team members → POST /api/projects/:id/members
   → Members get notification: "You were added to [ProjectName]"

5. PM creates a task → POST /api/tasks
   → Assignee gets notification: "Task [TaskName] assigned to you"
   → Task appears in Todo column of Kanban board

6. Member opens Kanban board → GET /api/tasks/project/:projectId
   → Sees all tasks sorted into 4 columns

7. Member drags task card to "In Progress"
   → PATCH /api/tasks/:id/status { status: "inprogress" }
   → Socket emits task:updated to all project members
   → PM sees update without refreshing

8. Member adds comment → POST /api/comments/task/:taskId
   → Comment saved, visible to all project members

9. PM drags task to "Done" → task marked complete
   → Dashboard stats update (Done count increases)

10. Admin can access /admin panel → see all users, all projects
```

---

## Summary

| Dimension | Details |
|---|---|
| **Frontend** | React 18 + Vite + Tailwind + Context API + Socket.IO Client |
| **Backend** | Node.js + Express + JWT + bcrypt + Socket.IO |
| **Database** | MongoDB Atlas + Mongoose (5 collections) |
| **Auth** | JWT stateless auth + Role-based middleware |
| **Real-time** | Socket.IO with project rooms + user rooms |
| **Deployment** | Render (backend) + Vercel (frontend) + MongoDB Atlas |
| **Key Patterns** | MVC, RBAC, REST, Event-driven (sockets), Custom Hooks |

---

*This document is the single source of truth for the TeamFlow application architecture. Any AI assistant or developer reading this should have complete context to understand, extend, or debug any part of the system.*
