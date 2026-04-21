# Backend Developer Intern Assignment

## Project Structure
```
backend-intern-assignment/
├── backend/     # Node.js/Express API
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── README.md
└── frontend/    # Coming: Basic React UI
```

## Backend Setup
See `backend/README.md`

## Frontend
Basic React app for demoing APIs (auth, dashboard, CRUD tasks).

## Scalability Considerations
- **Modular**: Separate concerns (auth, tasks routes).
- **Database**: MongoDB sharding ready.
- **Caching**: Add Redis for sessions/queries.
- **Deployment**: Docker, Kubernetes; horizontal scaling.
- **Security**: Helmet.js, rate-limiting, input sanitization (done).
- **Monitoring**: Winston logging, Prometheus.
- **Microservices**: Easy split (auth service, task service).

