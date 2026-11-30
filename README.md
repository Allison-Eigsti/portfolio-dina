# Portfolio Dina

A fully responsive graphic design portfolio website with a content management system (CMS) to keep the portfolio up to date.

The project is split into two parts:

- **Backend:** REST API built with **Node.js, Express, MongoDB Atlas and Mongoose**.
- **Frontend:** application built with **React and Vite** that consumes the API and includes both the public portfolio pages and a protected admin panel.

Images uploaded from the admin panel are processed with **Multer** and stored in **Cloudinary**.

## Demo

- **Frontend:** https://dina-abouelella.vercel.app
- **API:** https://portfolio-dina-rust.vercel.app

---

## Architecture

```mermaid
flowchart LR

    subgraph Frontend["Frontend · React + Vite · Vercel"]
        Public["Public pages"]
        Admin["Admin panel"]
        Protected["ProtectedRoute"]
        AuthCtx["AuthContext<br/>token in localStorage"]
        ApiService["services/api.js"]

        Public --> ApiService
        Admin --> Protected --> ApiService
        AuthCtx -.-> Protected
    end

    subgraph Backend["Backend · Express 5 · Vercel serverless"]
        Entry["api/index.js"]
        Base["app.js<br/>DB connection · Helmet · CORS · JSON · Logger"]
        Routes["Routes<br/>/auth · /projects · /categories · /settings"]
        Guards["authorization + requireAdmin<br/>write routes only"]
        Upload["Multer<br/>thumbnail and images"]
        Controllers["Controllers"]
        Models["Mongoose models<br/>User · Project · Category · SiteSettings"]
        CloudService["cloudinaryService"]
        NotFound["404 middleware"]
        ErrorHandler["500 error handler"]

        Entry --> Base --> Routes
        Routes -->|"Public GET"| Controllers
        Routes -->|"POST · PUT · PATCH · DELETE"| Guards
        Guards -->|"with images"| Upload --> Controllers
        Guards --> Controllers
        Controllers --> Models
        Controllers --> CloudService
        Routes -.->|"route not found"| NotFound
        Controllers -.->|"error"| ErrorHandler
    end

    Seed["npm run seed"]
    DB[("MongoDB Atlas")]
    Cloudinary["Cloudinary"]

    ApiService -->|"HTTP + JWT"| Entry
    Models --> DB
    CloudService --> Cloudinary
    Seed -.->|"creates the admin"| DB
```

---

## Technologies Used

### Backend

- Node.js
- Express 5
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Multer
- Cloudinary
- Helmet
- CORS
- slugify
- Nodemon (development)

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS 4
- oxlint

### Tools and Services

- Git and GitHub
- Postman
- Prettier
- Vercel (frontend and backend deployment)
- MongoDB Atlas
- Cloudinary

---

## Project Structure

```text
portfolio-dina/
├── backend/
│   ├── api/
│   │   └── index.js            # Entry point for Vercel
│   ├── src/
│   │   ├── config/             # MongoDB and Cloudinary connection
│   │   ├── controllers/        # Logic for each resource
│   │   ├── middleware/         # Authorization, file upload, logger and errors
│   │   ├── models/             # Mongoose models and image schema
│   │   ├── routes/             # Express routes (auth, category, project, site settings)
│   │   ├── services/           # Services (Cloudinary)
│   │   └── app.js              # Express configuration
│   ├── seed.js                 # Creates the admin user
│   ├── server.js               # Server for local development
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/         # Reusable components
    │   ├── context/            # Authentication context
    │   ├── hooks/              # Custom hooks
    │   ├── layouts/            # Public and admin layouts
    │   ├── pages/              # Public and admin pages
    │   ├── services/           # API requests (api.js)
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── router.jsx          # Route definitions
    ├── vercel.json             # Route rewrites for the SPA
    └── package.json
```

---

## Installation

### Prerequisites

- Node.js 22 or higher (developed with version 22.14.0)
- npm
- Git
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account
- A [Cloudinary](https://cloudinary.com/) account

### 1. Clone the repository

```bash
git clone https://github.com/Allison-Eigsti/portfolio-dina.git
cd portfolio-dina
```

---

## Backend Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Configure environment variables

Copy the example file and fill it in:

```bash
cp .env.example .env
```

```env
PORT=3000

# Database
MONGO_URI=your_mongodb_connection_string

# Authorization
JWT_SECRET=your_jwt_secret

# Admin user (created by the seed script)
ADMIN_NAME=your_name
ADMIN_EMAIL=your_email
ADMIN_PASSWORD=your_password

# Cloudinary connection string
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
```

> The `.env` file contains sensitive information and must not be uploaded to GitHub.

| Variable         | Description                                                      |
| ---------------- | ---------------------------------------------------------------- |
| `PORT`           | Server port in local development (default `3000`).               |
| `MONGO_URI`      | MongoDB Atlas connection string.                                 |
| `JWT_SECRET`     | Key used to sign JWT tokens.                                     |
| `ADMIN_NAME`     | Name of the admin user created by the seed.                      |
| `ADMIN_EMAIL`    | Admin user's email.                                              |
| `ADMIN_PASSWORD` | Admin user's password (stored encrypted with bcrypt).            |
| `CLOUDINARY_URL` | Cloudinary connection string containing the account credentials. |

### 3. MongoDB Atlas

1. Create a MongoDB Atlas account.
2. Create a cluster.
3. Create a database user.
4. Configure the allowed IP addresses (for Vercel, access must be allowed from any IP, `0.0.0.0/0`).
5. Copy the connection string and add it to `MONGO_URI`.

Example:

```env
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/portfolioDina
```

### 4. Cloudinary

1. Create a Cloudinary account.
2. Go to the _Dashboard_.
3. Copy the **API environment variable** (`CLOUDINARY_URL`).
4. Add it to the `.env` file.

### 5. Create the admin user

The application has no registration route, since there is only one administrator. It is created once with the seed script, which uses the `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` variables:

```bash
npm run seed
```

If the user already exists, the script reports it and does not create a new one.

### 6. Run the backend

```bash
npm run dev
```

The server will be available at `http://localhost:3000`.

Available scripts:

| Script         | Description                     |
| -------------- | ------------------------------- |
| `npm run dev`  | Starts the server with Nodemon. |
| `npm start`    | Starts the server with Node.    |
| `npm run seed` | Creates the admin user.         |

---

## Frontend Setup

### 1. Install dependencies

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

### 2. Configure environment variables

Create a `.env` file inside `frontend`:

```env
VITE_API_URL=http://localhost:3000
```

This variable sets the API base URL. In production it must point to the deployed API.

### 3. Run the frontend

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

Available scripts:

| Script            | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Starts the Vite development server. |
| `npm run build`   | Generates the production build.     |
| `npm run preview` | Previews the production build.      |
| `npm run lint`    | Checks the code with oxlint.        |

### 4. Access the admin panel

With both servers running, go to `http://localhost:5173/admin/login` and log in with the email and password defined in `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

---

## Frontend Routes

### Public pages

| Route           | Description    |
| --------------- | -------------- |
| `/`             | Home page.     |
| `/category/:id` | Category page. |
| `/project/:id`  | Project page.  |
| `/about`        | About me.      |
| `/contact`      | Contact.       |

### Admin panel

All routes except login are protected and require being logged in.

| Route                        | Description         |
| ---------------------------- | ------------------- |
| `/admin/login`               | Login.              |
| `/admin/dashboard`           | Main dashboard.     |
| `/admin/site-settings/edit`  | Edit site settings. |
| `/admin/projects/:id`        | View a project.     |
| `/admin/projects/new`        | Create a project.   |
| `/admin/projects/:id/edit`   | Edit a project.     |
| `/admin/categories/:id`      | View a category.    |
| `/admin/categories/create`   | Create a category.  |
| `/admin/categories/:id/edit` | Edit a category.    |

Any other route shows the 404 page.

---

## API

### Authentication

| Method | Route         | Protected | Description                      |
| ------ | ------------- | --------- | -------------------------------- |
| POST   | `/auth/login` | No        | Logs in and returns a JWT token. |
| GET    | `/auth/me`    | Yes       | Returns the current user's data. |

### Projects

| Method | Route           | Protected | Description                                       |
| ------ | --------------- | --------- | ------------------------------------------------- |
| GET    | `/projects`     | No        | Gets all projects.                                |
| GET    | `/projects/:id` | No        | Gets a specific project.                          |
| POST   | `/projects`     | Yes       | Creates a project.                                |
| PUT    | `/projects/:id` | Yes       | Updates a project.                                |
| PATCH  | `/projects/:id` | Yes       | Changes the order (not yet used in the frontend). |
| DELETE | `/projects/:id` | Yes       | Deletes a project.                                |

The file fields accepted when creating or editing a project are `thumbnail` (1 image) and `images` (up to 20 images).

### Categories

| Method | Route             | Protected | Description                                       |
| ------ | ----------------- | --------- | ------------------------------------------------- |
| GET    | `/categories`     | No        | Gets all categories.                              |
| GET    | `/categories/:id` | No        | Gets a specific category.                         |
| POST   | `/categories`     | Yes       | Creates a category.                               |
| PUT    | `/categories/:id` | Yes       | Updates a category.                               |
| PATCH  | `/categories/:id` | Yes       | Changes the order (not yet used in the frontend). |
| DELETE | `/categories/:id` | Yes       | Deletes a category.                               |

The file field accepted when creating or editing a category is `thumbnail` (1 image).

### Site Settings

| Method | Route       | Protected | Description                |
| ------ | ----------- | --------- | -------------------------- |
| GET    | `/settings` | No        | Gets the site settings.    |
| PATCH  | `/settings` | Yes       | Updates the site settings. |

### Request Format

- Requests that include images (projects and categories) use `multipart/form-data` via `FormData`.
- All other requests (login and settings) use JSON.
- Protected routes require the header `Authorization: Bearer <token>`.

---

## Image Upload

```text
Frontend (FormData)
    ↓
Multer (receives the files)
    ↓
Cloudinary (stores the images)
    ↓
Image URL
    ↓
MongoDB (saved along with the project or category data)
```

---

## Authentication and Authorization

The system uses **JWT** to manage sessions:

1. The administrator logs in with their email and password (`POST /auth/login`).
2. The server checks the credentials (the password is encrypted with **bcrypt**) and returns a JWT token along with the user's data.
3. The frontend stores the token and the user in `localStorage` and in a React context (`AuthContext`).
4. On every protected request, the frontend sends the token in the `Authorization` header.
5. On the backend, the `authorization` middleware verifies the token and the `requireAdmin` middleware checks that the user has the admin role.

On the frontend, the `ProtectedRoute` component protects the admin panel routes.

---

## Middleware

| Middleware      | Description                                            |
| --------------- | ------------------------------------------------------ |
| `helmet`        | Adds security HTTP headers.                            |
| `cors`          | Allows cross-origin requests (enabled for any origin). |
| `express.json`  | Parses JSON request bodies.                            |
| `logger`        | Logs requests made to the server.                      |
| `authorization` | Verifies the JWT token.                                |
| `requireAdmin`  | Checks that the user is an administrator.              |
| `upload`        | Multer configuration for receiving files.              |
| `notFound`      | Handles routes that don't exist (404).                 |
| `serverError`   | Handles internal server errors (500).                  |

---

## Testing with Postman

The API can be tested with **Postman**. The tests cover CRUD operations for projects, categories and settings, as well as authentication.

For protected routes:

1. Send `POST /auth/login` with `email` and `password` in the body (JSON).
2. Copy the token you receive.
3. In the protected request, add the header `Authorization: Bearer <token>`.

Example of creating a category with an image (`multipart/form-data`):

| Field          | Type |
| -------------- | ---- |
| `name`         | Text |
| `description`  | Text |
| `displayOrder` | Text |
| `thumbnail`    | File |

---

## Deployment

The backend and frontend are deployed as two separate projects on **Vercel**.

### Backend

1. Push the project to GitHub.
2. In Vercel, import the repository and select the `backend` folder as the _Root Directory_.
3. Add the environment variables: `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_URL` (and `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` if you plan to run the seed against that database).
4. Deploy.
5. Check that the API responds, for example at `https://your-api.vercel.app/projects`.

On Vercel, the `api/index.js` file exports the Express app as a serverless function. The `server.js` file is only used for local development.

### Frontend

1. In Vercel, import the same repository and select the `frontend` folder as the root directory.
2. Add the environment variable:

```env
VITE_API_URL=https://your-api.vercel.app
```

3. Deploy.

The `frontend/vercel.json` file redirects all routes to `index.html`, which allows React Router to work when reloading the page or entering a route like `/admin/login` directly.

> `VITE_` variables are baked in at build time, so the frontend must be redeployed after changing them.

---

## Local Development vs. Production

| Environment | `VITE_API_URL`                |
| ----------- | ----------------------------- |
| Local       | `http://localhost:3000`       |
| Production  | `https://your-api.vercel.app` |

This way the API URL changes between environments without modifying the frontend code.

---

## Important Notes

- Never push the `.env` file to the repository.
- Don't include the Cloudinary keys or the `JWT_SECRET` directly in the code.
- Restart the Vite server after modifying environment variables.
- Don't manually set the `Content-Type` header when using `FormData`, since the browser automatically generates the `boundary` required for `multipart/form-data`.
- The seed script should only be run once to create the administrator.