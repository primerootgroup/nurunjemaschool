import type {
  Student,
  Application,
  Staff,
  InventoryItem,
  Book,
  BorrowRecord,
  Room,
  HostelVisitor,
  Route,
  Lesson,
  ExamResult,
  Announcement,
} from '../../types';

// NOTE:
// This repo currently stores seed data only inside src/lib/mockDb.ts as private constants.
// To seed MySQL, we will add explicit exported seed constants from mockDb.ts in a later step.
// For now, keep this file as a placeholder so TypeScript compiles.

export const MockDatabaseSeeds = {
  students: [] as Student[],
  applications: [] as Application[],
  staff: [] as Staff[],
  inventoryItems: [] as InventoryItem[],
  libraryBooks: [] as Book[],
  borrowRecords: [] as BorrowRecord[],
  rooms: [] as Room[],
  hostelVisitors: [] as HostelVisitor[],
  routes: [] as Route[],
  lessons: [] as Lesson[],
  examResults: [] as ExamResult[],
  announcements: [] as Announcement[],
};

