# Exam Cell API - Backend

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Environment:** dotenv

## Project Structure

```
Backend/
├── src/
│   ├── app.js                      # Main application file
│   ├── controller/
│   │   └── student.controller.js   # Student business logic
│   ├── db/
│   │   └── prisma.js               # Prisma client initialization
│   ├── model/
│   │   └── student.model.js        # Student validation logic
│   ├── prisma/
│   │   └── schema.prisma           # Database schema
│   └── routes/
│       └── student.routes.js       # API routes
├── .env                            # Environment variables
├── .env.example                    # Environment template
├── .gitignore
└── package.json
```

## Setup Instructions

### Option 1: Using Docker (Recommended for Teams)

**No PostgreSQL installation needed!**

1. **Start PostgreSQL with Docker** (from root `Exam` folder):
```bash
docker-compose up -d
```

2. **Install Dependencies**:
```bash
cd Backend
npm install
```

3. **Generate Prisma Client**:
```bash
npm run prisma:generate
```

4. **Run Database Migrations**:
```bash
npm run prisma:migrate
```

5. **Start the Server**:
```bash
npm run dev
```

The `.env` is already configured for Docker: `DATABASE_URL="postgresql://postgres:123@localhost:5432/exam-cell?schema=public"`

---

### Option 2: Using Local PostgreSQL

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Edit `.env` file and update the PostgreSQL connection string:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/exam-cell?schema=public"
```

Replace `username` and `password` with your PostgreSQL credentials.

### 3. Generate Prisma Client

```bash
npm run prisma:generate
```

### 4. Run Database Migrations

```bash
npm run prisma:migrate
```

This will create the `students` table in your `exam-cell` database.

### 5. Start the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Base URL: `http://localhost:3000`

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

## Database Schema

```prisma
model Test {
  id        Int      @id @default(autoincrement())
  name      String
  rollNo    String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (GUI for database)

## Testing with Prisma Studio

To view and manage your database visually:

```bash
npm run prisma:studio
```

This will open a GUI at `http://localhost:5555`

## Production Considerations

- ✅ Environment variables for sensitive data
- ✅ Error handling and logging
- ✅ Input validation
- ✅ CORS configuration
- ✅ Graceful database connection handling
- ✅ Unique constraints on roll numbers
- ✅ Pagination for large datasets

## License

ISC

docker command:-
1. compose up -d

exam cell tracked 