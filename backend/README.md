# Backend Intern Assignment API

## Features
- JWT Authentication & Role-based Access (user/admin)
- CRUD Tasks API (user: own tasks, admin: all)
- Input validation (Joi)
- MongoDB with Mongoose
- Swagger API Docs
- Error handling & status codes

## Setup

1. Copy `.env.example` to `.env` and fill values:
   ```
   MONGO_URI=mongodb://localhost:27017/intern-assignment  # or MongoDB Atlas
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
   PORT=5000
   ```

2. Install dependencies:
   ```
   cd backend
   npm install
   ```

3. Start MongoDB (local or Atlas)

4. Run server:
   ```
   npm run dev  # development with nodemon
   # or npm start
   ```

5. API Docs: http://localhost:5000/api-docs

## API Endpoints

### Auth
- `POST /api/v1/auth/register` - Register (body: username, email, password, role?)
- `POST /api/v1/auth/login` - Login (body: email, password) → returns JWT
- `GET /api/v1/auth/me` - Get user (Authorization: Bearer <token>)

### Tasks (Auth required)
- `GET /api/v1/tasks` - List tasks
- `GET /api/v1/tasks/:id` - Get task
- `POST /api/v1/tasks` - Create (body: title, description)
- `PUT /api/v1/tasks/:id` - Update
- `DELETE /api/v1/tasks/:id` - Delete

**Roles:**
- User: CRUD own tasks
- Admin: CRUD all tasks

## Testing
Use Postman/Swagger. Register admin (role:'admin'), login, use token.

## Scalability Notes
- Modular routes/middleware
- Ready for microservices (separate auth/tasks services)
- Add Redis for caching sessions/queries
- Docker: Add Dockerfile
- PM2 clustering for production
- Rate limiting (express-rate-limit)

