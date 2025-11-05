# 🚗 Car Pricing API

A backend service built with **NestJS** and **TypeORM** for managing car price reports and user authentication.  
The API allows users to register, sign in, submit car price reports, and retrieve aggregated pricing information.  
Designed for scalability, running seamlessly in **Docker** with a **PostgreSQL** database.

---

## 🧩 Tech Stack

- **NestJS** — Modular and scalable Node.js framework
- **TypeORM** — ORM for PostgreSQL integration
- **PostgreSQL** — Relational database
- **Docker Compose** — Container orchestration for local development
- **Class Validator / Transformer** — DTO validation and serialization
- **cookie-session** — Lightweight session management

## ⚙️ Environment Variables

The project uses `.env` files to manage environment configuration.  
By default, `docker-compose.yml` will load variables from **`.env.development`**.

Example `.env.development`:

```bash
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_DATABASE=car-api-db
DB_SYNC=true
```

## 🐳 Running with Docker Compose

### Build and Start

```bash
docker compose up --build
```

This command:

    Builds the NestJS API container.

    Starts a PostgreSQL container.

    Loads environment variables from .env.development.

The app will be available at:
👉 http://localhost:3000

## API Endpoints

| Route           | Method  | Description            | Authentication   |
| --------------- | ------- | ---------------------- | ---------------- |
| `/auth/signup`  | `POST`  | Register a new user    | No               |
| `/auth/signin`  | `POST`  | Login a user           | No               |
| `/auth/signout` | `POST`  | Logout a user          | Yes              |
| `/auth/profile` | `GET`   | Get the current user   | Yes              |
| `/auth/:id`     | `GET`   | Get other user profile | No               |
| `/auth/:id`     | `PATCH` | Update profile info    | Yes              |
| `/reports`      | `POST`  | Create a new report    | Yes              |
| `/reports/:id`  | `PATCH` | Approve report         | Yes (Admin only) |
| `/reports`      | `GET`   | Get the estimate       | No               |
