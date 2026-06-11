# Task Manager Full Stack App

A beginner-friendly full stack task manager built with React, Vite, Spring Boot, MySQL, JWT authentication, Axios, React Router, and Context API.

## Folder Structure

- `backend/` - Spring Boot API
  - `pom.xml` - Maven build file
  - `src/main/java/com/example/taskmanager/` - Java source code
    - `controller/` - Auth and task REST controllers
    - `service/` - Business logic for users and tasks
    - `repository/` - JPA repositories
    - `security/` - JWT and Spring Security configuration
    - `dto/` - request/response DTO objects
    - `model/` - `User` and `Task` entities
  - `src/main/resources/application.properties` - DB and JWT config

- `frontend/` - React Vite app
  - `package.json` - app dependencies and scripts
  - `src/` - React components, pages, context, API helper, CSS

- `schema.sql` - MySQL schema for `users` and `tasks`

## Backend Setup

1. Create the database and user in MySQL.
2. Update `backend/src/main/resources/application.properties` with your MySQL credentials.
3. Run the backend:
   - `cd backend`
   - `mvn spring-boot:run`

## Frontend Setup

1. Install dependencies:
   - `cd frontend`
   - `npm install`
2. Start the app:
   - `npm run dev`

## API Endpoints

### Authentication
- `POST /api/auth/register`
  - body: `{ name, email, password }`
- `POST /api/auth/login`
  - body: `{ email, password }`
  - response: `{ token, email, name }`

### Tasks
- `GET /api/tasks` - get logged-in user's tasks
- `POST /api/tasks` - create a task
  - body: `{ title, description, status }`
- `PUT /api/tasks/{id}` - update a task
  - body: `{ title, description, status }`
- `DELETE /api/tasks/{id}` - delete a task

## Frontend Notes

- Uses React Router for navigation between `Login`, `Register`, `Dashboard`, and `Tasks`.
- Uses `AuthContext` for authentication state.
- JWT token is stored in `localStorage` and sent in Axios requests.
- `ProtectedRoute` guards private pages.

## Security

- JWT secret lives in `application.properties`.
- All `/api/tasks/**` routes require authentication.
- `AuthController` allows open access to `/api/auth/**`.
