<div align="center">

<img src="https://img.shields.io/badge/MERN-Stack-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
<img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" />

# ✅ TaskFlow

### A full-stack MERN task management application

**Organize your work. Track your progress. Stay productive.**

[Features](#-features) • [Screenshots](#-screenshots) • [Quick Start](#-quick-start) • [API Docs](#-rest-api-reference) • [Tech Stack](#️-tech-stack)

</div>

---

## 📸 Screenshots

| Login | Dashboard |
|:---:|:---:|
| ![Login](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Create Task Modal | My Tasks (Search, Filter & Sort) |
|:---:|:---:|
| ![Create Task](docs/screenshots/create-task.png) | ![My Tasks](docs/screenshots/tasks.png) |

| User Profile | MongoDB Atlas Collections |
|:---:|:---:|
| ![Profile](docs/screenshots/profile.png) | ![MongoDB Atlas](docs/screenshots/mongodb-atlas.png) |

---

## 🌟 Features

### 🔐 Authentication & Security
- Secure **user registration** with field validation
- **JWT-based login** with configurable token expiry (default 7 days)
- **bcrypt** password hashing (salt rounds: 12) — plain-text passwords never stored
- **Protected API routes** — every endpoint validates the JWT
- **Data isolation** — users can only access their own tasks (enforced at DB query level)
- Sensitive fields (`password`) excluded from all API responses

### 📋 Task Management (Full CRUD)
- Create tasks with **title, description, priority, status, and due date**
- View, update, and delete your tasks
- **Status tracking** — `Pending` → `In Progress` → `Completed`
- **Priority levels** — `Low` / `Medium` / `High`
- **Overdue highlighting** — tasks past their due date are visually flagged

### 🔍 Search, Filter & Sort
- **Case-insensitive partial search** by task title
- Filter by **status** and **priority** simultaneously
- Sort by **creation date** (newest/oldest) or **due date**
- **Pagination** — 10 tasks per page with navigation controls

### 📊 Dashboard Statistics
- Total tasks count
- Pending / In Progress / Completed counts
- **Overdue task** count (non-completed tasks past due date)
- **Completion percentage** — `(Completed / Total) × 100`
- Animated progress bar

### 👤 User Profile
- View your name, email, and account creation date
- Update your display name

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | v18+ |
| npm | v9+ |
| MongoDB | Local or [Atlas](https://cloud.mongodb.com) |

---

### 1. Clone the repository

```bash
git clone https://github.com/Keerthanareddy1106/taskflow-mern.git
cd taskflow-mern
```

### 2. Configure environment variables

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_long_random_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

> ⚠️ **Never commit `.env` to version control.** It is already listed in `.gitignore`.

### 3. Install dependencies

```bash
# Install both server and client dependencies
cd server && npm install
cd ../client && npm install
```

### 4. Run the application

**Terminal 1 — Backend (port 5000):**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend (port 5173):**
```bash
cd client
npm run dev
```

### 5. Open in browser

```
http://localhost:5173
```

> Register a new account and start managing your tasks!

---

## 📡 REST API Reference

**Base URL:** `http://localhost:5000/api`

**Authentication:** Add `Authorization: Bearer <token>` header to all protected requests.

---

### 🔑 Auth Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `POST` | `/auth/register` | ❌ | Register a new user |
| `POST` | `/auth/login` | ❌ | Login and receive JWT |
| `GET` | `/auth/me` | ✅ | Get current user info |

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123",
  "confirmPassword": "secret123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "secret123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "user": { "_id": "...", "name": "Jane Doe", "email": "jane@example.com" }
  }
}
```

---

### 📋 Task Endpoints

> All task endpoints require `Authorization: Bearer <token>`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/tasks` | Create a new task |
| `GET` | `/tasks` | Get all tasks (filterable) |
| `GET` | `/tasks/stats` | Get dashboard statistics |
| `GET` | `/tasks/:id` | Get a single task |
| `PUT` | `/tasks/:id` | Update a task |
| `DELETE` | `/tasks/:id` | Delete a task |

#### Query Parameters for `GET /tasks`

| Parameter | Type | Values | Default |
|-----------|------|--------|---------|
| `search` | string | Any text | — |
| `status` | string | `Pending` \| `In Progress` \| `Completed` | — |
| `priority` | string | `Low` \| `Medium` \| `High` | — |
| `sortBy` | string | `createdAt` \| `dueDate` \| `title` | `createdAt` |
| `order` | string | `asc` \| `desc` | `desc` |
| `page` | number | — | `1` |
| `limit` | number | max `100` | `10` |

**Example:**
```http
GET /api/tasks?status=Pending&priority=High&sortBy=dueDate&order=asc&page=1&limit=10
Authorization: Bearer <token>
```

#### Create / Update Task Body

```json
{
  "title": "Design database schema",
  "description": "Define collections, fields, and relationships",
  "priority": "High",
  "status": "In Progress",
  "dueDate": "2024-12-31"
}
```

#### Stats Response

```json
{
  "success": true,
  "data": {
    "stats": {
      "total": 15,
      "pending": 5,
      "inProgress": 4,
      "completed": 6,
      "overdue": 2,
      "completionPercentage": 40
    }
  }
}
```

---

### 👤 User Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/users/profile` | Get user profile |
| `PATCH` | `/users/profile` | Update profile name |

---

### 📋 HTTP Status Codes

| Code | Meaning |
|------|---------|
| `200` | Success |
| `201` | Created |
| `400` | Bad Request / Validation Error |
| `401` | Unauthorized (missing / invalid / expired token) |
| `403` | Forbidden |
| `404` | Not Found |
| `409` | Conflict (e.g., duplicate email) |
| `500` | Internal Server Error |

---

## 🗄️ Database Design

### Users Collection

```js
{
  _id:       ObjectId,
  name:      String  (required, 2–50 chars),
  email:     String  (required, unique, lowercase),
  password:  String  (bcrypt hash — never returned in responses),
  createdAt: Date,
  updatedAt: Date
}
```

### Tasks Collection

```js
{
  _id:         ObjectId,
  title:       String  (required, max 200 chars),
  description: String  (optional, max 1000 chars),
  status:      "Pending" | "In Progress" | "Completed",
  priority:    "Low" | "Medium" | "High",
  dueDate:     Date | null,
  userId:      ObjectId (ref: User),  // ownership field
  createdAt:   Date,
  updatedAt:   Date
}
```

**Indexes:**
- `{ userId: 1 }` — fast per-user queries
- `{ userId: 1, status: 1 }` — status filtering
- `{ userId: 1, priority: 1 }` — priority filtering
- `{ userId: 1, dueDate: 1 }` — due date sorting
- `{ title: "text" }` — full-text search

---

## 🏗️ Project Structure

```
taskflow-mern/
│
├── client/                        # React.js frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── Sidebar.jsx        # Navigation sidebar
│       │   ├── TaskModal.jsx      # Create/Edit task form
│       │   ├── ConfirmDialog.jsx  # Delete confirmation
│       │   └── Shared.jsx         # Badges, Spinner, EmptyState
│       ├── context/
│       │   └── AuthContext.jsx    # Auth state & token management
│       ├── pages/
│       │   ├── Login.jsx          # Login page
│       │   ├── Register.jsx       # Registration page
│       │   ├── Dashboard.jsx      # Stats & recent tasks
│       │   ├── Tasks.jsx          # Task list with CRUD
│       │   └── Profile.jsx        # Profile management
│       ├── routes/
│       │   └── ProtectedRoute.jsx # Route guards
│       ├── services/
│       │   ├── api.js             # Axios instance + interceptors
│       │   └── taskflowService.js # API service functions
│       ├── App.jsx                # Router & providers
│       ├── main.jsx               # Entry point
│       └── index.css              # Custom responsive CSS
│
├── server/                        # Node.js / Express backend
│   └── src/
│       ├── config/
│       │   └── database.js        # MongoDB connection
│       ├── controllers/
│       │   ├── authController.js  # Register, Login, GetMe
│       │   ├── taskController.js  # Task CRUD + Stats
│       │   └── userController.js  # Profile CRUD
│       ├── middleware/
│       │   ├── authMiddleware.js  # JWT protect middleware
│       │   ├── errorMiddleware.js # Centralized error handler
│       │   └── validationMiddleware.js
│       ├── models/
│       │   ├── User.js            # Mongoose User schema
│       │   └── Task.js            # Mongoose Task schema
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── taskRoutes.js
│       │   └── userRoutes.js
│       ├── utils/
│       │   └── generateToken.js   # JWT signing helper
│       ├── validators/
│       │   ├── authValidators.js  # Registration & login rules
│       │   └── taskValidators.js  # Task create/update rules
│       └── server.js              # Express app entry point
│
├── .gitignore
├── package.json                   # Root dev scripts
└── README.md
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend** | React 18, React Router v6, Vite |
| **HTTP Client** | Axios (with interceptors) |
| **Backend** | Node.js 18+, Express.js 4.x |
| **Database** | MongoDB, Mongoose ODM |
| **Authentication** | JSON Web Tokens (JWT), bcryptjs |
| **Validation** | express-validator |
| **Icons** | Lucide React |
| **Notifications** | react-hot-toast |

---

## 🧪 Testing Guide

### Using Postman

1. **Register** → `POST /api/auth/register`
2. **Login** → `POST /api/auth/login` → copy `token`
3. Set header `Authorization: Bearer <token>` on all task requests
4. **Create tasks** → `POST /api/tasks`
5. **Test filtering** → `GET /api/tasks?status=Pending&priority=High`
6. **Test isolation** → Register a second user and verify you cannot see the first user's tasks
7. **Dashboard** → `GET /api/tasks/stats`

### Test Checklist

- [ ] Register with valid data
- [ ] Register with duplicate email → expect `409`
- [ ] Login with wrong password → expect `401`
- [ ] Access `/tasks` without token → expect `401`
- [ ] Create task without title → expect `400`
- [ ] Create, read, update, delete a task
- [ ] Filter by status and priority
- [ ] Search by partial title (case-insensitive)
- [ ] Verify another user's tasks are not returned
- [ ] Verify dashboard stats are accurate

---

## 🔒 Security Considerations

| Measure | Implementation |
|---------|---------------|
| Password hashing | bcrypt with 12 salt rounds |
| Token secret | Stored in `.env`, never in source code |
| Password field | `select: false` in Mongoose — excluded from all responses |
| Ownership enforcement | `userId` filter on every task query/mutation |
| Input validation | express-validator on all POST/PUT/PATCH endpoints |
| Error messages | Generic messages for auth failures (no user enumeration) |
| Production errors | Stack traces only in `development` mode |

---

## 🗺️ Roadmap

| Priority | Feature |
|----------|---------|
| 🔵 High | Automated tests (Jest + Supertest) |
| 🔵 High | CI/CD pipeline (GitHub Actions) |
| 🟡 Medium | Refresh token + revocation |
| 🟡 Medium | Email reminders for approaching deadlines |
| 🟡 Medium | Kanban drag-and-drop board |
| 🟢 Low | Team collaboration & task assignment |
| 🟢 Low | Real-time updates via Socket.IO |
| 🟢 Low | Google OAuth login |
| 🟢 Low | File attachments |
| 🟢 Low | Admin dashboard |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "feat: add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

Built with ❤️ using the MERN Stack

**[⬆ Back to Top](#-taskflow)**

</div>
