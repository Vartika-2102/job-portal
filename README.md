# Job Portal

## Run Backend

```bash
cd server
npm run dev
```

The API runs at `http://localhost:5000/api`.

## Run Frontend

```bash
cd client
npm run dev
```

The frontend expects the backend at `http://localhost:5000/api`.

## API Endpoints

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/jobs`
- `POST /api/jobs`
- `GET /api/applications`
- `POST /api/applications`
- `GET /api/notifications?role=recruiter`
- `PATCH /api/notifications/:id`
- `DELETE /api/notifications/:id`
