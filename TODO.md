# TODO - MySQL Migration

## Step 0: Prerequisites
- [ ] Confirm MySQL credentials via `.env` (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT)
- [ ] Add mysql2 dependency

## Step 1: Backend DB Layer
- [ ] Create MySQL pool helper (e.g., `src/server/db/mysql.ts`)
- [ ] Create schema (tables for students, applications, staff, library_books, rooms, routes, lessons, exam_results, announcements, etc.)

## Step 2: Backend API Routes
- [ ] Implement REST endpoints for UI needs (students/apps/teacher marks/results/lessons/announcements/fees/payments)
- [ ] Implement marks save + ranking rebuild persistence

## Step 3: Frontend Data Access Refactor
- [ ] Add `src/lib/apiClient.ts` wrapper for `/api/*` calls
- [ ] Replace `MockDatabase` usage in components with API calls

## Step 4: Seed & Migration
- [ ] Create seed script/route to import initial mock data into MySQL
- [ ] Verify one-time seed behavior (no duplicates)

## Step 5: QA
- [ ] App submission -> admin approval -> student appears
- [ ] Teacher marks entry -> results show and ranks update
- [ ] Parent fee payment -> fees balance updates
- [ ] Student reload -> data persists

