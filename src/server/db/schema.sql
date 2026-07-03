-- Nuru Njema Schools - Initial MySQL Schema
-- JSON columns used for nested app data to minimize frontend refactors.

CREATE TABLE IF NOT EXISTS students (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  parentName VARCHAR(200) NOT NULL,
  parentPhone VARCHAR(64) NOT NULL,
  email VARCHAR(200) NOT NULL,
  gender ENUM('Male','Female') NOT NULL,
  dob DATE NOT NULL,
  level ENUM('Nursery','Primary','Secondary') NOT NULL,
  currentClass VARCHAR(100) NOT NULL,
  stream ENUM('A','B','C') NOT NULL,
  status ENUM('Day','Boarding') NOT NULL,
  attendanceRate INT NOT NULL,
  feesTotal BIGINT NOT NULL,
  feesPaid BIGINT NOT NULL,
  boardingFee BIGINT NOT NULL,
  transportFee BIGINT NOT NULL,
  mealFee BIGINT NOT NULL,
  hostelId VARCHAR(100),
  roomId VARCHAR(100),
  bedNo VARCHAR(50),
  routeId VARCHAR(100),
  pickupPoint VARCHAR(150),
  disciplineScore INT NOT NULL,
  disciplineRecords JSON NOT NULL,
  teacherComments TEXT NOT NULL,
  reportCardUrl VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS applications (
  id VARCHAR(64) PRIMARY KEY,
  studentName VARCHAR(200) NOT NULL,
  parentName VARCHAR(200) NOT NULL,
  phone VARCHAR(64) NOT NULL,
  email VARCHAR(200) NOT NULL,
  gender ENUM('Male','Female') NOT NULL,
  dob DATE NOT NULL,
  previousSchool VARCHAR(200) NOT NULL,
  classApplying VARCHAR(100) NOT NULL,
  address VARCHAR(255) NOT NULL,
  birthCertUrl VARCHAR(255) NOT NULL,
  photoUrl VARCHAR(255) NOT NULL,
  status ENUM('Pending','Approved','Rejected') NOT NULL,
  dateApplied DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS staff (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  role VARCHAR(50) NOT NULL,
  phone VARCHAR(64) NOT NULL,
  email VARCHAR(200) NOT NULL,
  salary BIGINT NOT NULL,
  attendanceRate INT NOT NULL,
  leaveDaysTaken INT NOT NULL,
  leaveDaysRemaining INT NOT NULL,
  contractType VARCHAR(100) NOT NULL,
  nssfNo VARCHAR(100) NOT NULL,
  payeTax BIGINT NOT NULL,
  netSalary BIGINT NOT NULL,
  classMasterOf VARCHAR(100),
  department VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS library_books (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  isbn VARCHAR(100) NOT NULL,
  category VARCHAR(100) NOT NULL,
  totalCopies INT NOT NULL,
  availableCopies INT NOT NULL
);

CREATE TABLE IF NOT EXISTS borrow_records (
  id VARCHAR(64) PRIMARY KEY,
  studentId VARCHAR(64) NOT NULL,
  studentName VARCHAR(200) NOT NULL,
  bookId VARCHAR(64) NOT NULL,
  bookTitle VARCHAR(255) NOT NULL,
  borrowDate DATE NOT NULL,
  dueDate DATE NOT NULL,
  returnDate DATE,
  fine BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS rooms (
  id VARCHAR(64) PRIMARY KEY,
  hostelName VARCHAR(200) NOT NULL,
  roomNo VARCHAR(50) NOT NULL,
  capacity INT NOT NULL,
  occupied INT NOT NULL,
  beds JSON NOT NULL
);

CREATE TABLE IF NOT EXISTS hostel_visitors (
  id VARCHAR(64) PRIMARY KEY,
  visitorName VARCHAR(200) NOT NULL,
  relation VARCHAR(100) NOT NULL,
  studentName VARCHAR(200) NOT NULL,
  date DATE NOT NULL,
  timeIn VARCHAR(20) NOT NULL,
  timeOut VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS routes (
  id VARCHAR(64) PRIMARY KEY,
  routeName VARCHAR(200) NOT NULL,
  vehicleNo VARCHAR(50) NOT NULL,
  driverName VARCHAR(200) NOT NULL,
  driverPhone VARCHAR(64) NOT NULL,
  stops JSON NOT NULL
);

CREATE TABLE IF NOT EXISTS lessons (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  classLevel VARCHAR(100) NOT NULL,
  videoUrl VARCHAR(255),
  pdfUrl VARCHAR(255),
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS exam_results (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  studentId VARCHAR(64) NOT NULL,
  studentName VARCHAR(200) NOT NULL,
  currentClass VARCHAR(100) NOT NULL,
  term ENUM('Term I','Term II') NOT NULL,
  examType ENUM('Midterm','Terminal','Annual','Mock') NOT NULL,
  subjectMarks JSON NOT NULL,
  totalMarks BIGINT NOT NULL,
  averageMarks DECIMAL(6,2) NOT NULL,
  division VARCHAR(20) NOT NULL,
  position INT NOT NULL,
  gpa DECIMAL(6,2) NOT NULL,
  remark TEXT NOT NULL,
  classTeacherSignature VARCHAR(255) NOT NULL,
  headmasterSignature VARCHAR(255) NOT NULL,
  schoolStamp VARCHAR(255) NOT NULL,
  UNIQUE KEY uq_student_term_exam (studentId, term, examType, currentClass)
);

CREATE TABLE IF NOT EXISTS announcements (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  target VARCHAR(50) NOT NULL,
  date DATE NOT NULL
);

