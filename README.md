# TV Shows & Movies Backend

This is the backend server for the TV Shows & Movies application, built with Express.js, Prisma ORM, and PostgreSQL.

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn package manager

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up your environment variables by creating a `.env` file:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/your_database"
JWT_SECRET="your-jwt-secret-key"
PORT=4000
```

3. Run Prisma migrations to set up your database:
```bash
npx prisma migrate dev
```

4. Start the development server:
```bash
npm run start
# or
node server.js
```

The server will start on port 4000 (or the port specified in your .env file).

## API Endpoints

### Authentication
- POST `/api/auth/signup` - Register a new user
- POST `/api/auth/login` - Login and get JWT token

### Entries (Movies/TV Shows)
- GET `/api/entries` - List all entries (with pagination)
  - Query params: `skip` (default: 0), `take` (default: 20)
- POST `/api/entries/create` - Create new entry
- PUT `/api/entries/:id` - Update an entry
- DELETE `/api/entries/:id` - Delete an entry

### Entry Schema
```typescript
{
  id: number;
  title: string;
  type: string;          // Movie or TV Show
  director: string;
  budget: number;
  location: string;
  duration: number;      // in minutes
  yearTime: string;
  genre?: string;
  rating?: number;
  releaseDate?: Date;
  posterURL?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## Authentication

All entry endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Development

- Run in development mode (if nodemon is installed):
```bash
npm run dev
```

- Run Prisma Studio to view/edit database:
```bash
npx prisma studio
```

## Project Structure

```
backend/
├── controllers/        # Route controllers
├── middleware/         # Auth & validation middleware
├── prisma/            # Database schema & migrations
├── routes/            # API route definitions
├── utils/             # Helper utilities
├── app.js            # Express app setup
└── server.js         # Server entry point
```

## Error Handling

The API returns standard HTTP status codes:
- 200: Success
- 201: Created
- 204: Deleted
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

Response format for errors:
```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```