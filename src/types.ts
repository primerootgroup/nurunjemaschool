export interface Student {
  id: string; // e.g., NNS/2026/001
  name: string;
  parentName: string;
  phone: string;
  email: string;
  gender: 'Male' | 'Female';
  dob: string;
  level: 'Nursery' | 'Primary' | 'Secondary';
  currentClass: string; // Baby Class, Middle Class, Pre Unit, Standard I..VII, Form I..IV
  stream: 'A' | 'B' | 'C';
  status: 'Day' | 'Boarding';
  attendanceRate: number; // percentage
  feesTotal: number;
  feesPaid: number;
  boardingFee: number;
  transportFee: number;
  mealFee: number;
  hostelId?: string;
  roomId?: string;
  bedNo?: string;
  routeId?: string;
  pickupPoint?: string;
  disciplineScore: number; // out of 100
  disciplineRecords: Array<{ date: string; offense: string; action: string; status: string }>;
  teacherComments: string;
  reportCardUrl?: string;
}

export interface Application {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  gender: 'Male' | 'Female';
  dob: string;
  previousSchool: string;
  classApplying: string;
  address: string;
  birthCertUrl: string;
  photoUrl: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  dateApplied: string;
}

export interface SubjectMarks {
  subject: string;
  testScore: number; // out of 20 or 30 (midterm/test)
  examScore: number; // out of 70 or 80
  totalScore: number; // out of 100
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  rank: number;
  remarks: string;
}

export interface ExamResult {
  studentId: string;
  studentName: string;
  currentClass: string;
  term: 'Term I' | 'Term II';
  examType: 'Midterm' | 'Terminal' | 'Annual' | 'Mock';
  subjectMarks: SubjectMarks[];
  totalMarks: number;
  averageMarks: number;
  division: 'Division I' | 'Division II' | 'Division III' | 'Division IV' | 'Division 0';
  position: number;
  gpa: number;
  remark: string;
  classTeacherSignature: string;
  headmasterSignature: string;
  schoolStamp: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
}

export interface BorrowRecord {
  id: string;
  studentId: string;
  studentName: string;
  bookId: string;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  fine: number;
}

export interface Room {
  id: string;
  hostelName: string;
  roomNo: string;
  capacity: number;
  occupied: number;
  beds: Array<{ bedNo: string; studentId?: string; studentName?: string }>;
}

export interface HostelVisitor {
  id: string;
  visitorName: string;
  relation: string;
  studentName: string;
  date: string;
  timeIn: string;
  timeOut?: string;
}

export interface Route {
  id: string;
  routeName: string;
  vehicleNo: string;
  driverName: string;
  driverPhone: string;
  stops: string[];
}

export interface Staff {
  id: string;
  name: string;
  role: 'Teacher' | 'Driver' | 'Accountant' | 'Security' | 'Librarian' | 'Storekeeper' | 'Nurse';
  phone: string;
  email: string;
  salary: number;
  attendanceRate: number;
  leaveDaysTaken: number;
  leaveDaysRemaining: number;
  contractType: string;
  nssfNo: string;
  payeTax: number;
  netSalary: number;
  classMasterOf?: string;
  department?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Furniture' | 'Books' | 'Laboratory' | 'Computers' | 'Stationery' | 'General';
  quantity: number;
  status: 'Good' | 'Needs Maintenance' | 'Broken';
  supplier: string;
  lastChecked: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  videoUrl?: string;
  pdfUrl?: string;
  description: string;
}

export interface MessageLog {
  id: string;
  sender: string;
  recipient: string;
  message: string;
  channel: 'SMS' | 'Email' | 'WhatsApp';
  timestamp: string;
  status: 'Sent' | 'Failed';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  target: 'All' | 'Teachers' | 'Parents' | 'Students';
  date: string;
}
