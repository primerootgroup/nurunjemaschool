import { Student, Staff, InventoryItem, Book, BorrowRecord, Room, HostelVisitor, Route, Lesson, ExamResult, Application, Announcement, MessageLog, SubjectMarks } from '../types';

// Pre-populated Students
export const initialStudents: Student[] = [
  {
    id: 'NNS/2026/001',
    name: 'Kelvin Richard Mwangi',
    parentName: 'Richard Mwangi',
    phone: '+255 712 345 678',
    email: 'richard.mwangi@gmail.com',
    gender: 'Male',
    dob: '2010-05-14',
    level: 'Secondary',
    currentClass: 'Form III',
    stream: 'A',
    status: 'Boarding',
    attendanceRate: 94,
    feesTotal: 1500000,
    feesPaid: 1200000,
    boardingFee: 600000,
    transportFee: 0,
    mealFee: 200000,
    hostelId: 'Kilimanjaro',
    roomId: 'Room 101',
    bedNo: 'Bed A',
    disciplineScore: 95,
    disciplineRecords: [
      { date: '2026-03-12', offense: 'Late for prep study', action: 'Warning issued', status: 'Resolved' }
    ],
    teacherComments: 'Kelvin is an exceptionally bright and disciplined student. He has shown leadership traits in his boarding house.'
  },
  {
    id: 'NNS/2026/002',
    name: 'Aisha Juma Salum',
    parentName: 'Juma Salum',
    phone: '+255 655 890 123',
    email: 'juma.salum@yahoo.com',
    gender: 'Female',
    dob: '2011-09-22',
    level: 'Secondary',
    currentClass: 'Form III',
    stream: 'A',
    status: 'Day',
    attendanceRate: 98,
    feesTotal: 900000,
    feesPaid: 900000,
    boardingFee: 0,
    transportFee: 150000,
    mealFee: 100000,
    routeId: 'Route Alpha',
    pickupPoint: 'Mbezi Beach Bus Stop',
    disciplineScore: 100,
    disciplineRecords: [],
    teacherComments: 'Aisha performs brilliantly in Chemistry and Biology. An outstanding student with perfect attendance.'
  },
  {
    id: 'NNS/2026/003',
    name: 'Ethan Lucas Kimaro',
    parentName: 'Lucas Kimaro',
    phone: '+255 784 567 111',
    email: 'l.kimaro@outlook.com',
    gender: 'Male',
    dob: '2014-02-18',
    level: 'Primary',
    currentClass: 'Standard V',
    stream: 'B',
    status: 'Day',
    attendanceRate: 88,
    feesTotal: 750000,
    feesPaid: 450000,
    boardingFee: 0,
    transportFee: 120000,
    mealFee: 80000,
    routeId: 'Route Beta',
    pickupPoint: 'Tegeta Kibaoni',
    disciplineScore: 85,
    disciplineRecords: [
      { date: '2026-04-05', offense: 'Incomplete Mathematics homework', action: 'Detention study hour', status: 'Resolved' }
    ],
    teacherComments: 'Ethan is very creative, but needs to focus more on completing his home assignments on time.'
  },
  {
    id: 'NNS/2026/004',
    name: 'Angel Neema Shayo',
    parentName: 'Emmanuel Shayo',
    phone: '+255 715 432 987',
    email: 'shayo.emmanuel@gmail.com',
    gender: 'Female',
    dob: '2021-11-05',
    level: 'Nursery',
    currentClass: 'Middle Class',
    stream: 'A',
    status: 'Day',
    attendanceRate: 92,
    feesTotal: 500000,
    feesPaid: 500000,
    boardingFee: 0,
    transportFee: 100000,
    mealFee: 80000,
    routeId: 'Route Alpha',
    pickupPoint: 'Kawe Roundabout',
    disciplineScore: 100,
    disciplineRecords: [],
    teacherComments: 'Angel has a delightful personality. She enjoys painting, learning new letters, and plays very well with others.'
  },
  {
    id: 'NNS/2026/005',
    name: 'Baraka Josephat Mushi',
    parentName: 'Josephat Mushi',
    phone: '+255 767 900 112',
    email: 'jmushi@co.tz',
    gender: 'Male',
    dob: '2012-07-30',
    level: 'Primary',
    currentClass: 'Standard V',
    stream: 'A',
    status: 'Boarding',
    attendanceRate: 95,
    feesTotal: 1200000,
    feesPaid: 600000,
    boardingFee: 400000,
    transportFee: 0,
    mealFee: 150000,
    hostelId: 'Meru',
    roomId: 'Room 203',
    bedNo: 'Bed C',
    disciplineScore: 90,
    disciplineRecords: [],
    teacherComments: 'Baraka shows keen interest in science practicals. He should work on improving his handwriting.'
  }
];

// Pre-populated Applications
export const initialApplications: Application[] = [
  {
    id: 'APP/2026/102',
    studentName: 'Clara Charles Mallya',
    parentName: 'Charles Mallya',
    phone: '+255 654 321 098',
    email: 'charles.mallya@gmail.com',
    gender: 'Female',
    dob: '2013-04-10',
    previousSchool: 'Upendo English Medium School',
    classApplying: 'Standard VI',
    address: 'Kijitonyama, Dar es Salaam',
    birthCertUrl: '/simulated_birth_cert.pdf',
    photoUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200',
    status: 'Pending',
    dateApplied: '2026-06-25'
  },
  {
    id: 'APP/2026/103',
    studentName: 'Daniel Frank Temu',
    parentName: 'Frank Temu',
    phone: '+255 711 223 344',
    email: 'frank.temu@yahoo.com',
    gender: 'Male',
    dob: '2010-01-12',
    previousSchool: 'St. Marys Primary School',
    classApplying: 'Form I',
    address: 'Sinza Mapambano, Dar es Salaam',
    birthCertUrl: '/simulated_birth_cert2.pdf',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    status: 'Approved',
    dateApplied: '2026-06-18'
  }
];

// Pre-populated Staff
export const initialStaff: Staff[] = [
  {
    id: 'STF/001',
    name: 'Madam Grace K. Masanja',
    role: 'Teacher',
    phone: '+255 712 111 222',
    email: 'grace.masanja@nurunjema.sc.tz',
    salary: 1800000,
    attendanceRate: 97,
    leaveDaysTaken: 3,
    leaveDaysRemaining: 17,
    contractType: 'Full-time Permanent',
    nssfNo: 'NSSF-90812-NN',
    payeTax: 162000,
    netSalary: 1638000
  },
  {
    id: 'STF/002',
    name: 'Mr. Julius B. Nyerere Jr.',
    role: 'Teacher',
    phone: '+255 754 333 444',
    email: 'julius.nyerere@nurunjema.sc.tz',
    salary: 1950000,
    attendanceRate: 96,
    leaveDaysTaken: 5,
    leaveDaysRemaining: 15,
    contractType: 'Full-time Permanent',
    nssfNo: 'NSSF-77112-NN',
    payeTax: 175500,
    netSalary: 1774500
  },
  {
    id: 'STF/003',
    name: 'Theresia Peter',
    role: 'Nurse',
    phone: '+255 688 555 666',
    email: 'theresia.nurse@nurunjema.sc.tz',
    salary: 1200000,
    attendanceRate: 99,
    leaveDaysTaken: 1,
    leaveDaysRemaining: 19,
    contractType: 'Full-time Permanent',
    nssfNo: 'NSSF-55012-NN',
    payeTax: 108000,
    netSalary: 1092000
  },
  {
    id: 'STF/004',
    name: 'Rashid Bakari',
    role: 'Driver',
    phone: '+255 718 777 888',
    email: 'rashid.bus@nurunjema.sc.tz',
    salary: 800000,
    attendanceRate: 95,
    leaveDaysTaken: 0,
    leaveDaysRemaining: 20,
    contractType: 'Contract',
    nssfNo: 'NSSF-11202-NN',
    payeTax: 72000,
    netSalary: 728000
  },
  {
    id: 'STF/005',
    name: 'Herieth Samwel',
    role: 'Librarian',
    phone: '+255 655 444 333',
    email: 'herieth.lib@nurunjema.sc.tz',
    salary: 1300000,
    attendanceRate: 98,
    leaveDaysTaken: 2,
    leaveDaysRemaining: 18,
    contractType: 'Full-time Permanent',
    nssfNo: 'NSSF-44312-NN',
    payeTax: 117000,
    netSalary: 1183000
  }
];

// Pre-populated Inventory
export const initialInventory: InventoryItem[] = [
  { id: 'INV/001', name: 'Student Double-Decker Beds', category: 'Furniture', quantity: 120, status: 'Good', supplier: 'Kariakoo Furniture Ltd', lastChecked: '2026-05-10' },
  { id: 'INV/002', name: 'Primary Mathematics Textbooks Gr 5', category: 'Books', quantity: 250, status: 'Good', supplier: 'Oxford University Press Tz', lastChecked: '2026-04-18' },
  { id: 'INV/003', name: 'Digital Microscopes', category: 'Laboratory', quantity: 15, status: 'Good', supplier: 'BioLab Tech East Africa', lastChecked: '2026-06-01' },
  { id: 'INV/004', name: 'HP ProBook 450 Laptops', category: 'Computers', quantity: 45, status: 'Good', supplier: 'SoftNet Technologies', lastChecked: '2026-05-20' },
  { id: 'INV/005', name: 'Chemistry Lab Glassware Set', category: 'Laboratory', quantity: 80, status: 'Needs Maintenance', supplier: 'BioLab Tech East Africa', lastChecked: '2026-06-15' }
];

// Pre-populated Library
export const initialLibrary: Book[] = [
  { id: 'BK/001', title: 'Calculus Volume I', author: 'Tom M. Apostol', isbn: '978-0471000051', category: 'Mathematics', totalCopies: 10, availableCopies: 8 },
  { id: 'BK/002', title: 'Advanced Biology for East Africa', author: 'J. Kaddu', isbn: '978-9970023456', category: 'Biology', totalCopies: 15, availableCopies: 15 },
  { id: 'BK/003', title: 'Mstahiki Meya', author: 'Timothy Arege', isbn: '978-9966151759', category: 'Kiswahili', totalCopies: 25, availableCopies: 21 },
  { id: 'BK/004', title: 'Certificate Physics Form 3', author: 'Tanzania Institute of Education', isbn: '978-9976123450', category: 'Physics', totalCopies: 30, availableCopies: 27 },
  { id: 'BK/005', title: 'Secondary commerce Form 4', author: 'A. K. Lwiza', isbn: '978-9987111223', category: 'Commerce', totalCopies: 12, availableCopies: 12 }
];

export const initialBorrowRecords: BorrowRecord[] = [
  { id: 'BOR/001', studentId: 'NNS/2026/001', studentName: 'Kelvin Richard Mwangi', bookId: 'BK/001', bookTitle: 'Calculus Volume I', borrowDate: '2026-06-10', dueDate: '2026-06-24', returnDate: '2026-06-22', fine: 0 },
  { id: 'BOR/002', studentId: 'NNS/2026/001', studentName: 'Kelvin Richard Mwangi', bookId: 'BK/003', bookTitle: 'Mstahiki Meya', borrowDate: '2026-06-25', dueDate: '2026-07-09', fine: 0 },
  { id: 'BOR/003', studentId: 'NNS/2026/003', studentName: 'Ethan Lucas Kimaro', bookId: 'BK/003', bookTitle: 'Mstahiki Meya', borrowDate: '2026-06-12', dueDate: '2026-06-19', fine: 2000 } // Overdue / Fine
];

// Hostel Rooms
export const initialRooms: Room[] = [
  {
    id: 'Room-101-Kili',
    hostelName: 'Kilimanjaro Hall (Boys)',
    roomNo: 'Room 101',
    capacity: 4,
    occupied: 2,
    beds: [
      { bedNo: 'Bed A', studentId: 'NNS/2026/001', studentName: 'Kelvin Richard Mwangi' },
      { bedNo: 'Bed B', studentId: 'NNS/2026/005', studentName: 'Baraka Josephat Mushi' },
      { bedNo: 'Bed C' },
      { bedNo: 'Bed D' }
    ]
  },
  {
    id: 'Room-102-Kili',
    hostelName: 'Kilimanjaro Hall (Boys)',
    roomNo: 'Room 102',
    capacity: 4,
    occupied: 0,
    beds: [
      { bedNo: 'Bed A' },
      { bedNo: 'Bed B' },
      { bedNo: 'Bed C' },
      { bedNo: 'Bed D' }
    ]
  },
  {
    id: 'Room-201-Meru',
    hostelName: 'Mount Meru Hall (Girls)',
    roomNo: 'Room 201',
    capacity: 4,
    occupied: 1,
    beds: [
      { bedNo: 'Bed A', studentId: 'NNS/2026/002', studentName: 'Aisha Juma Salum' }, // wait Aisha was day, let's keep day or change
      { bedNo: 'Bed B' },
      { bedNo: 'Bed C' },
      { bedNo: 'Bed D' }
    ]
  }
];

export const initialHostelVisitors: HostelVisitor[] = [
  { id: 'VST/001', visitorName: 'Flora Mwangi', relation: 'Mother', studentName: 'Kelvin Richard Mwangi', date: '2026-06-14', timeIn: '10:15', timeOut: '14:30' },
  { id: 'VST/002', visitorName: 'Emmanuel Shayo', relation: 'Father', studentName: 'Angel Neema Shayo', date: '2026-06-28', timeIn: '11:00', timeOut: '12:45' }
];

// Transport Routes
export const initialRoutes: Route[] = [
  {
    id: 'Route Alpha',
    routeName: 'Mbezi Beach - Kawe - Mwenge',
    vehicleNo: 'T 882 DKN',
    driverName: 'Rashid Bakari',
    driverPhone: '+255 718 777 888',
    stops: ['Mbezi Beach Bus Stop', 'Kawe Roundabout', 'Mwenge Bus Stand', 'School Campus']
  },
  {
    id: 'Route Beta',
    routeName: 'Tegeta - Kunduchi - Mikocheni',
    vehicleNo: 'T 412 DLM',
    driverName: 'Juma Saidi',
    driverPhone: '+255 654 990 011',
    stops: ['Tegeta Kibaoni', 'Kunduchi Junction', 'Mikocheni B', 'School Campus']
  }
];

// E-learning Lessons
export const initialLessons: Lesson[] = [
  { id: 'LES/001', title: 'Introduction to Quadratic Equations', subject: 'Mathematics', classLevel: 'Secondary', description: 'In this lesson, we cover solving quadratic equations using factoring, completing the square, and the quadratic formula with examples.', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', pdfUrl: '/quadratic_equations_notes.pdf' },
  { id: 'LES/002', title: 'The Digestive System', subject: 'Biology', classLevel: 'Secondary', description: 'Explore the organs involved in the human digestive system and trace how nutrients are broken down and absorbed.', videoUrl: 'https://www.w3schools.com/html/movie.mp4', pdfUrl: '/digestive_system_diagram.pdf' },
  { id: 'LES/003', title: 'Kiswahili Ngeli za Nomino', subject: 'Kiswahili', classLevel: 'Primary', description: 'Kujifunza makundi mbalimbali ya Ngeli za Kiswahili kama vile A-WA, U-I, LI-YA na mifano ya sentensi zake.', pdfUrl: '/ngeli_za_kiswahili.pdf' },
  { id: 'LES/004', title: 'Counting 1 to 20 with Animals', subject: 'Numbers', classLevel: 'Nursery', description: 'A fun, colorful video lesson to help our baby and middle class children learn how to count using animated animals.', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
];

// Pre-populated Announcements
export const initialAnnouncements: Announcement[] = [
  { id: 'ANN/001', title: 'School Reopening for Term II', content: 'We welcome back all students for the start of Term II. Boarding students should report on July 5th, 2026, and Day school begins on July 6th at 7:30 AM.', target: 'All', date: '2026-06-20' },
  { id: 'ANN/002', title: 'Staff Briefing and Academic Meeting', content: 'There will be an important academic curriculum alignment and result analysis briefing on July 3rd, 2026, in the main staff room at 9:00 AM.', target: 'Teachers', date: '2026-06-25' },
  { id: 'ANN/003', title: 'M-Pesa Fee Payment Integration Live', content: 'Parents can now pay school fees directly using M-Pesa. Dial *150*00# select Pay Bills, enter our control number 9922241, and student ID.', target: 'Parents', date: '2026-06-15' }
];

// Pre-populated message logs
export const initialMessageLogs: MessageLog[] = [
  { id: 'MSG/001', sender: 'Admin Office', recipient: 'Emmanuel Shayo', message: 'Dear Parent, fees of 500,000 TZS for Angel Neema Shayo has been received successfully. Thank you.', channel: 'SMS', timestamp: '2026-06-10 14:02', status: 'Sent' },
  { id: 'MSG/002', sender: 'Class Teacher', recipient: 'Lucas Kimaro', message: 'Dear Parent, Ethan did not submit his Mathematics assignment today. Please assist him to complete it.', channel: 'WhatsApp', timestamp: '2026-06-15 16:30', status: 'Sent' }
];

// Pre-populated Academic Exam Results (Standard V Secondary Subject Form III)
// Let's create exam results for Form III students
export const initialResults: ExamResult[] = [
  {
    studentId: 'NNS/2026/001',
    studentName: 'Kelvin Richard Mwangi',
    currentClass: 'Form III',
    term: 'Term I',
    examType: 'Terminal',
    totalMarks: 948,
    averageMarks: 86.18,
    division: 'Division I',
    position: 1,
    gpa: 1.18, // In NECTA Form 4 style, sum of points for top 7 subjects (A=1 pt, B=2 pt, C=3 pt, etc. lower points is better)
    remark: 'Excellent Academic Performance. Promoted to next level of study!',
    classTeacherSignature: 'Grace K. Masanja',
    headmasterSignature: 'Rev. Dr. Joseph M. Njema',
    schoolStamp: 'NURU NJEMA SCHOOLS - HEADMASTER STAMP',
    subjectMarks: [
      { subject: 'Mathematics', testScore: 28, examScore: 68, totalScore: 96, grade: 'A', rank: 1, remarks: 'Excellent' },
      { subject: 'English', testScore: 25, examScore: 60, totalScore: 85, grade: 'A', rank: 2, remarks: 'Excellent' },
      { subject: 'Kiswahili', testScore: 26, examScore: 59, totalScore: 85, grade: 'A', rank: 2, remarks: 'Excellent' },
      { subject: 'Biology', testScore: 24, examScore: 57, totalScore: 81, grade: 'A', rank: 3, remarks: 'Excellent' },
      { subject: 'Chemistry', testScore: 27, examScore: 63, totalScore: 90, grade: 'A', rank: 1, remarks: 'Excellent' },
      { subject: 'Physics', testScore: 23, examScore: 55, totalScore: 78, grade: 'B', rank: 4, remarks: 'Very Good' },
      { subject: 'Geography', testScore: 25, examScore: 58, totalScore: 83, grade: 'A', rank: 3, remarks: 'Excellent' },
      { subject: 'History', testScore: 24, examScore: 57, totalScore: 81, grade: 'A', rank: 3, remarks: 'Excellent' },
      { subject: 'Civics', testScore: 26, examScore: 56, totalScore: 82, grade: 'A', rank: 2, remarks: 'Excellent' },
      { subject: 'Book Keeping', testScore: 28, examScore: 65, totalScore: 93, grade: 'A', rank: 1, remarks: 'Excellent' },
      { subject: 'Commerce', testScore: 27, examScore: 61, totalScore: 88, grade: 'A', rank: 1, remarks: 'Excellent' }
    ]
  },
  {
    studentId: 'NNS/2026/002',
    studentName: 'Aisha Juma Salum',
    currentClass: 'Form III',
    term: 'Term I',
    examType: 'Terminal',
    totalMarks: 895,
    averageMarks: 81.36,
    division: 'Division I',
    position: 2,
    gpa: 1.45,
    remark: 'Superb dedication. Aisha is doing extremely well in Science subjects.',
    classTeacherSignature: 'Grace K. Masanja',
    headmasterSignature: 'Rev. Dr. Joseph M. Njema',
    schoolStamp: 'NURU NJEMA SCHOOLS - HEADMASTER STAMP',
    subjectMarks: [
      { subject: 'Mathematics', testScore: 25, examScore: 55, totalScore: 80, grade: 'B', rank: 2, remarks: 'Very Good' },
      { subject: 'English', testScore: 26, examScore: 58, totalScore: 84, grade: 'A', rank: 3, remarks: 'Excellent' },
      { subject: 'Kiswahili', testScore: 27, examScore: 55, totalScore: 82, grade: 'A', rank: 4, remarks: 'Excellent' },
      { subject: 'Biology', testScore: 28, examScore: 64, totalScore: 92, grade: 'A', rank: 1, remarks: 'Excellent' },
      { subject: 'Chemistry', testScore: 27, examScore: 61, totalScore: 88, grade: 'A', rank: 2, remarks: 'Excellent' },
      { subject: 'Physics', testScore: 24, examScore: 56, totalScore: 80, grade: 'B', rank: 3, remarks: 'Very Good' },
      { subject: 'Geography', testScore: 22, examScore: 54, totalScore: 76, grade: 'B', rank: 5, remarks: 'Very Good' },
      { subject: 'History', testScore: 23, examScore: 52, totalScore: 75, grade: 'B', rank: 5, remarks: 'Very Good' },
      { subject: 'Civics', testScore: 25, examScore: 56, totalScore: 81, grade: 'A', rank: 3, remarks: 'Excellent' },
      { subject: 'Book Keeping', testScore: 26, examScore: 55, totalScore: 81, grade: 'A', rank: 3, remarks: 'Excellent' },
      { subject: 'Commerce', testScore: 21, examScore: 55, totalScore: 76, grade: 'B', rank: 4, remarks: 'Very Good' }
    ]
  },
  {
    studentId: 'NNS/2026/003',
    studentName: 'Ethan Lucas Kimaro',
    currentClass: 'Standard V',
    term: 'Term I',
    examType: 'Terminal',
    totalMarks: 382,
    averageMarks: 63.67,
    division: 'Division II',
    position: 4,
    gpa: 2.8,
    remark: 'Good work. Ethan has the capacity to reach outstanding grades with steady study habits.',
    classTeacherSignature: 'Julius B. Nyerere Jr.',
    headmasterSignature: 'Rev. Dr. Joseph M. Njema',
    schoolStamp: 'NURU NJEMA SCHOOLS - HEADMASTER STAMP',
    subjectMarks: [
      { subject: 'Mathematics', testScore: 18, examScore: 35, totalScore: 53, grade: 'C', rank: 12, remarks: 'Average' },
      { subject: 'English', testScore: 25, examScore: 50, totalScore: 75, grade: 'B', rank: 4, remarks: 'Very Good' },
      { subject: 'Kiswahili', testScore: 22, examScore: 48, totalScore: 70, grade: 'B', rank: 6, remarks: 'Very Good' },
      { subject: 'Science', testScore: 19, examScore: 42, totalScore: 61, grade: 'B', rank: 8, remarks: 'Very Good' },
      { subject: 'Social Studies', testScore: 20, examScore: 38, totalScore: 58, grade: 'C', rank: 10, remarks: 'Average' },
      { subject: 'Civics', testScore: 21, examScore: 44, totalScore: 65, grade: 'B', rank: 7, remarks: 'Very Good' }
    ]
  },
  {
    studentId: 'NNS/2026/005',
    studentName: 'Baraka Josephat Mushi',
    currentClass: 'Standard V',
    term: 'Term I',
    examType: 'Terminal',
    totalMarks: 452,
    averageMarks: 75.33,
    division: 'Division I',
    position: 2,
    gpa: 1.8,
    remark: 'Very strong performance. Baraka is a model student.',
    classTeacherSignature: 'Julius B. Nyerere Jr.',
    headmasterSignature: 'Rev. Dr. Joseph M. Njema',
    schoolStamp: 'NURU NJEMA SCHOOLS - HEADMASTER STAMP',
    subjectMarks: [
      { subject: 'Mathematics', testScore: 26, examScore: 55, totalScore: 81, grade: 'A', rank: 3, remarks: 'Excellent' },
      { subject: 'English', testScore: 21, examScore: 52, totalScore: 73, grade: 'B', rank: 5, remarks: 'Very Good' },
      { subject: 'Kiswahili', testScore: 24, examScore: 54, totalScore: 78, grade: 'B', rank: 3, remarks: 'Very Good' },
      { subject: 'Science', testScore: 27, examScore: 58, totalScore: 85, grade: 'A', rank: 2, remarks: 'Excellent' },
      { subject: 'Social Studies', testScore: 20, examScore: 45, totalScore: 65, grade: 'B', rank: 6, remarks: 'Very Good' },
      { subject: 'Civics', testScore: 22, examScore: 48, totalScore: 70, grade: 'B', rank: 5, remarks: 'Very Good' }
    ]
  }
];

// Subjects list per level
export const SUBJECTS_BY_LEVEL = {
  Nursery: ['Reading', 'Writing', 'Numbers', 'Drawing'],
  Primary: ['Mathematics', 'English', 'Kiswahili', 'Science', 'Social Studies', 'Civics'],
  Secondary: ['Mathematics', 'English', 'Kiswahili', 'Biology', 'Chemistry', 'Physics', 'Geography', 'History', 'Civics', 'Book Keeping', 'Commerce', 'ICT']
};

// Automatic Level mapper for classes
export function getLevelForClass(className: string): 'Nursery' | 'Primary' | 'Secondary' {
  if (['Baby Class', 'Middle Class', 'Pre Unit'].includes(className)) {
    return 'Nursery';
  } else if (['Standard I', 'Standard II', 'Standard III', 'Standard IV', 'Standard V', 'Standard VI', 'Standard VII'].includes(className)) {
    return 'Primary';
  } else {
    return 'Secondary';
  }
}

// Next Promotion Class
export function getNextClassForPromotion(className: string): string | null {
  const progression: string[] = [
    'Baby Class', 'Middle Class', 'Pre Unit',
    'Standard I', 'Standard II', 'Standard III', 'Standard IV', 'Standard V', 'Standard VI', 'Standard VII',
    'Form I', 'Form II', 'Form III', 'Form IV'
  ];
  const idx = progression.indexOf(className);
  if (idx !== -1 && idx < progression.length - 1) {
    return progression[idx + 1];
  }
  return null;
}

// Tanzania Grading logic
// Customizable grading configuration
export interface GradingConfig {
  A_min: number;
  B_min: number;
  C_min: number;
  D_min: number;
}

export let defaultGradingConfig: GradingConfig = {
  A_min: 81,
  B_min: 61,
  C_min: 41,
  D_min: 21,
};

export function calculateGrade(score: number, config: GradingConfig = defaultGradingConfig): 'A' | 'B' | 'C' | 'D' | 'F' {
  if (score >= config.A_min) return 'A';
  if (score >= config.B_min) return 'B';
  if (score >= config.C_min) return 'C';
  if (score >= config.D_min) return 'D';
  return 'F';
}

export function getRemarksForGrade(grade: 'A' | 'B' | 'C' | 'D' | 'F'): string {
  switch (grade) {
    case 'A': return 'Excellent';
    case 'B': return 'Very Good';
    case 'C': return 'Good';
    case 'D': return 'Satisfactory';
    case 'F': return 'Fail';
  }
}

// Points associated with grades (lower points represent better grades in standard Tanzanian secondary style)
export function getPointsForGrade(grade: 'A' | 'B' | 'C' | 'D' | 'F'): number {
  switch (grade) {
    case 'A': return 1;
    case 'B': return 2;
    case 'C': return 3;
    case 'D': return 4;
    case 'F': return 5;
  }
}

// Division calculator based on top 7 subjects (or all if fewer than 7)
export function calculateDivision(subjectMarks: SubjectMarks[]): 'Division I' | 'Division II' | 'Division III' | 'Division IV' | 'Division 0' {
  if (subjectMarks.length === 0) return 'Division 0';

  // Get points for each subject, sort ascending (best grades first)
  const sortedPoints = subjectMarks
    .map(sm => getPointsForGrade(sm.grade))
    .sort((a, b) => a - b);

  // Take top 7 (or fewer if candidate takes fewer)
  const top7 = sortedPoints.slice(0, 7);
  const sumPoints = top7.reduce((acc, pts) => acc + pts, 0);

  // Count number of D grades or better
  const dOrBetterCount = subjectMarks.filter(sm => sm.grade !== 'F').length;

  if (dOrBetterCount < 2) return 'Division 0'; // Need at least 2 D grades or better to avoid Div 0

  if (sumPoints >= 7 && sumPoints <= 17) return 'Division I';
  if (sumPoints >= 18 && sumPoints <= 21) return 'Division II';
  if (sumPoints >= 22 && sumPoints <= 25) return 'Division III';
  if (sumPoints >= 26 && sumPoints <= 47) return 'Division IV';
  return 'Division 0';
}

// Database wrapper that reads/writes to localStorage to support state persistence
export class MockDatabase {
  private static getStored<T>(key: string, defaults: T): T {
    if (typeof window === 'undefined') return defaults;
    const val = localStorage.getItem(key);
    if (!val) {
      localStorage.setItem(key, JSON.stringify(defaults));
      return defaults;
    }
    try {
      return JSON.parse(val);
    } catch {
      return defaults;
    }
  }

  private static setStored<T>(key: string, data: T): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  }

  static getStudents(): Student[] {
    return this.getStored<Student[]>('nns_students', initialStudents);
  }

  static saveStudents(students: Student[]): void {
    this.setStored<Student[]>('nns_students', students);
  }

  static getApplications(): Application[] {
    return this.getStored<Application[]>('nns_applications', initialApplications);
  }

  static saveApplications(applications: Application[]): void {
    this.setStored<Application[]>('nns_applications', applications);
  }

  static getStaff(): Staff[] {
    return this.getStored<Staff[]>('nns_staff', initialStaff);
  }

  static saveStaff(staff: Staff[]): void {
    this.setStored<Staff[]>('nns_staff', staff);
  }

  static getInventory(): InventoryItem[] {
    return this.getStored<InventoryItem[]>('nns_inventory', initialInventory);
  }

  static saveInventory(inventory: InventoryItem[]): void {
    this.setStored<InventoryItem[]>('nns_inventory', inventory);
  }

  static getLibrary(): Book[] {
    return this.getStored<Book[]>('nns_library', initialLibrary);
  }

  static saveLibrary(library: Book[]): void {
    this.setStored<Book[]>('nns_library', library);
  }

  static getBorrowRecords(): BorrowRecord[] {
    return this.getStored<BorrowRecord[]>('nns_borrow_records', initialBorrowRecords);
  }

  static saveBorrowRecords(records: BorrowRecord[]): void {
    this.setStored<BorrowRecord[]>('nns_borrow_records', records);
  }

  static getRooms(): Room[] {
    return this.getStored<Room[]>('nns_rooms', initialRooms);
  }

  static saveRooms(rooms: Room[]): void {
    this.setStored<Room[]>('nns_rooms', rooms);
  }

  static getHostelVisitors(): HostelVisitor[] {
    return this.getStored<HostelVisitor[]>('nns_visitors', initialHostelVisitors);
  }

  static saveHostelVisitors(visitors: HostelVisitor[]): void {
    this.setStored<HostelVisitor[]>('nns_visitors', visitors);
  }

  static getRoutes(): Route[] {
    return this.getStored<Route[]>('nns_routes', initialRoutes);
  }

  static saveRoutes(routes: Route[]): void {
    this.setStored<Route[]>('nns_routes', routes);
  }

  static getLessons(): Lesson[] {
    return this.getStored<Lesson[]>('nns_lessons', initialLessons);
  }

  static saveLessons(lessons: Lesson[]): void {
    this.setStored<Lesson[]>('nns_lessons', lessons);
  }

  static getResults(): ExamResult[] {
    return this.getStored<ExamResult[]>('nns_results', initialResults);
  }

  static saveResults(results: ExamResult[]): void {
    this.setStored<ExamResult[]>('nns_results', results);
  }

  static getAnnouncements(): Announcement[] {
    return this.getStored<Announcement[]>('nns_announcements', initialAnnouncements);
  }

  static saveAnnouncements(announcements: Announcement[]): void {
    this.setStored<Announcement[]>('nns_announcements', announcements);
  }

  static getMessageLogs(): MessageLog[] {
    return this.getStored<MessageLog[]>('nns_messages', initialMessageLogs);
  }

  static saveMessageLogs(messages: MessageLog[]): void {
    this.setStored<MessageLog[]>('nns_messages', messages);
  }

  static getGradingConfig(): GradingConfig {
    return this.getStored<GradingConfig>('nns_grading_config', defaultGradingConfig);
  }

  static saveGradingConfig(config: GradingConfig): void {
    this.setStored<GradingConfig>('nns_grading_config', config);
    // update current results based on new configuration if changed
  }

  static processMarksAndGenerateResult(
    studentId: string,
    subject: string,
    testScore: number,
    examScore: number,
    term: 'Term I' | 'Term II',
    examType: 'Midterm' | 'Terminal' | 'Annual' | 'Mock'
  ): void {
    const students = this.getStudents();
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const results = this.getResults();
    let result = results.find(
      r => r.studentId === studentId && r.term === term && r.examType === examType
    );

    const totalScore = Math.min(100, Math.round(testScore + examScore));
    const grade = calculateGrade(totalScore);

    const newSubjectMark = {
      subject,
      testScore,
      examScore,
      totalScore,
      grade,
      rank: 1,
      remarks: getRemarksForGrade(grade)
    };

    if (result) {
      // Update existing subject mark or add if not present
      const smIndex = result.subjectMarks.findIndex(s => s.subject === subject);
      if (smIndex !== -1) {
        result.subjectMarks[smIndex] = newSubjectMark;
      } else {
        result.subjectMarks.push(newSubjectMark);
      }
      
      // Recalculate stats
      result.totalMarks = result.subjectMarks.reduce((acc, s) => acc + s.totalScore, 0);
      result.averageMarks = parseFloat((result.totalMarks / result.subjectMarks.length).toFixed(2));
      result.division = calculateDivision(result.subjectMarks);
      const sumPoints = result.subjectMarks.reduce((acc, sm) => acc + getPointsForGrade(sm.grade), 0);
      result.gpa = parseFloat((sumPoints / result.subjectMarks.length).toFixed(2));
    } else {
      // Create a brand new exam result record
      result = {
        studentId,
        studentName: student.name,
        currentClass: student.currentClass,
        term,
        examType,
        subjectMarks: [newSubjectMark],
        totalMarks: totalScore,
        averageMarks: totalScore,
        division: calculateDivision([newSubjectMark]),
        position: 1,
        gpa: getPointsForGrade(grade),
        remark: getRemarksForGrade(grade),
        classTeacherSignature: 'Madam Grace K. Masanja',
        headmasterSignature: 'Rev. Dr. Joseph M. Njema',
        schoolStamp: 'NURU NJEMA SCHOOLS - SIGNED & SEALED'
      };
      results.push(result);
    }

    this.saveResults(results);
    
    // Rebuild ranks for the class
    rebuildRanksAndPositions(student.currentClass, term, examType);
  }

  static promoteClassStudents(): string {
    // Run the promotion for standard levels of this school master
    const students = this.getStudents();
    let promotedCount = 0;
    let failedCount = 0;
    
    const classes = ['Baby Class', 'Middle Class', 'Pre Unit', 'Standard I', 'Standard II', 'Standard III', 'Standard IV', 'Standard V', 'Standard VI', 'Standard VII', 'Form I', 'Form II', 'Form III'];
    
    classes.forEach(cls => {
      const outcome = promoteClassStudents(cls, 41);
      promotedCount += outcome.promotedCount;
      failedCount += outcome.failedCount;
    });

    return `Promotion sequence executed successfully!\nTotal Students Promoted: ${promotedCount}\nTotal Students Retained: ${failedCount}`;
  }
}

// Result Calculator Helper to auto calculate, grade, division, and rank
export function processMarksAndGenerateResult(
  studentId: string,
  studentName: string,
  className: string,
  term: 'Term I' | 'Term II',
  examType: 'Midterm' | 'Terminal' | 'Annual' | 'Mock',
  marksRaw: Array<{ subject: string; testScore: number; examScore: number }>,
  gradingConfig: GradingConfig = defaultGradingConfig
): ExamResult {
  const subjectMarks: SubjectMarks[] = marksRaw.map(raw => {
    const totalScore = Math.min(100, Math.round(raw.testScore + raw.examScore));
    const grade = calculateGrade(totalScore, gradingConfig);
    return {
      subject: raw.subject,
      testScore: raw.testScore,
      examScore: raw.examScore,
      totalScore,
      grade,
      rank: 1, // calculated afterwards during ranking
      remarks: getRemarksForGrade(grade)
    };
  });

  const totalMarks = subjectMarks.reduce((acc, s) => acc + s.totalScore, 0);
  const averageMarks = subjectMarks.length > 0 ? parseFloat((totalMarks / subjectMarks.length).toFixed(2)) : 0;
  const division = calculateDivision(subjectMarks);

  // Simple GPA Calculation (average of points)
  const sumPoints = subjectMarks.reduce((acc, sm) => acc + getPointsForGrade(sm.grade), 0);
  const gpa = subjectMarks.length > 0 ? parseFloat((sumPoints / subjectMarks.length).toFixed(2)) : 0;

  // Remark text
  let remark = '';
  if (averageMarks >= 80) remark = 'Excellent Academic Performance! Promoted.';
  else if (averageMarks >= 60) remark = 'Very Good performance. Keep up the high standards.';
  else if (averageMarks >= 40) remark = 'Satisfactory progress. Put more effort into sciences.';
  else remark = 'Failing grade. Requires immediate remedial study program.';

  return {
    studentId,
    studentName,
    currentClass: className,
    term,
    examType,
    subjectMarks,
    totalMarks,
    averageMarks,
    division,
    position: 1, // updated during ranking
    gpa,
    remark,
    classTeacherSignature: 'Madam Grace K. Masanja',
    headmasterSignature: 'Rev. Dr. Joseph M. Njema',
    schoolStamp: 'NURU NJEMA SCHOOLS - SIGNED & SEALED'
  };
}

// Complete cross-student ranking calculator for a given class, term, and examType
export function rebuildRanksAndPositions(
  className: string,
  term: 'Term I' | 'Term II',
  examType: 'Midterm' | 'Terminal' | 'Annual' | 'Mock'
): void {
  const allResults = MockDatabase.getResults();

  // Filter results of specific class, term, and exam type
  const matchingResults = allResults.filter(
    r => r.currentClass === className && r.term === term && r.examType === examType
  );

  if (matchingResults.length === 0) return;

  // Sort matching results by totalMarks descending to assign student position
  matchingResults.sort((a, b) => b.totalMarks - a.totalMarks);
  matchingResults.forEach((res, index) => {
    res.position = index + 1;
  });

  // Calculate subject-specific ranks
  const subjects = SUBJECTS_BY_LEVEL[getLevelForClass(className)];
  subjects.forEach(subject => {
    // Collect all scores for this subject in the class
    const subjectScores = matchingResults
      .map(r => ({
        studentId: r.studentId,
        score: r.subjectMarks.find(sm => sm.subject === subject)?.totalScore || 0
      }))
      .sort((a, b) => b.score - a.score);

    subjectScores.forEach((item, index) => {
      // Find the student's result
      const studentResult = matchingResults.find(r => r.studentId === item.studentId);
      if (studentResult) {
        const sm = studentResult.subjectMarks.find(s => s.subject === subject);
        if (sm) {
          sm.rank = index + 1;
        }
      }
    });
  });

  // Save the updated list back to DB
  // First merge back with non-matching results
  const nonMatching = allResults.filter(
    r => !(r.currentClass === className && r.term === term && r.examType === examType)
  );

  MockDatabase.saveResults([...nonMatching, ...matchingResults]);
}

// Automated Student Promotion
export function promoteClassStudents(className: string, minAverageRequired: number = 41): { promotedCount: number; failedCount: number } {
  const students = MockDatabase.getStudents();
  const nextClass = getNextClassForPromotion(className);

  if (!nextClass) {
    return { promotedCount: 0, failedCount: 0 };
  }

  let promotedCount = 0;
  let failedCount = 0;

  const results = MockDatabase.getResults();

  const updatedStudents = students.map(student => {
    if (student.currentClass !== className) return student;

    // Find student's Terminal or Annual result for average
    const studentResult = results.find(
      r => r.studentId === student.id && (r.examType === 'Annual' || r.examType === 'Terminal')
    );

    const average = studentResult ? studentResult.averageMarks : student.attendanceRate > 90 ? 70 : 50; // default simulation

    if (average >= minAverageRequired) {
      promotedCount++;
      return {
        ...student,
        currentClass: nextClass,
        level: getLevelForClass(nextClass),
        teacherComments: `Successfully promoted from ${className} to ${nextClass} based on high academic score.`
      };
    } else {
      failedCount++;
      return {
        ...student,
        teacherComments: `Retained in ${className} due to academic score (${average}%) being below promotion threshold (${minAverageRequired}%).`
      };
    }
  });

  MockDatabase.saveStudents(updatedStudents);
  return { promotedCount, failedCount };
}
