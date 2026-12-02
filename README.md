# Exam Cell

The React client in `exam-cell-frontend` sends student records to an Express API backed by Prisma and PostgreSQL. Use fictitious records for demonstrations. The student routes currently lack access control.

## Run locally

Use Node 24 and a disposable PostgreSQL database. In `exam-cell/Backend`, set DATABASE_URL, run `npm ci`, `npx prisma generate`, `npx prisma migrate deploy` and `npm start`. In `exam-cell-frontend`, run `npm ci` and `npm run dev`. Set VITE_API_ORIGIN if the API is outside localhost port 3000.

In the backend directory, run `node --test student*.test.js`. Setting TEST_DATABASE_URL to a migrated disposable database also exercises create, fetch, edit and delete over HTTP. Keep this service local until record-level authorization and data minimization have been reviewed.

## Backend container

From the repository root, build the Node 24 image:

```sh
docker build -f exam-cell/Backend/dockerfile -t exam-cell-api exam-cell/Backend
docker run --rm --env-file ./local-database.env -p 127.0.0.1:3000:3000 exam-cell-api
```

Supply `DATABASE_URL` for a disposable PostgreSQL database reachable from inside the container. Keep the port published only to loopback and use fictitious records. Check startup at http://127.0.0.1:3000/. The application runs migrations before listening.

## Implementation flow

```mermaid
flowchart TD
    F["React student form"] --> C["Express controller"]
    C --> V["Create-input validation"]
    V --> P["Prisma student service"]
    C --> P
    P --> D["PostgreSQL"]
```
