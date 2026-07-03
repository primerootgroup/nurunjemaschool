import type { Student, Application, Staff, Book, BorrowRecord, Room, HostelVisitor, Route, Lesson, ExamResult, Announcement } from '../../types';
import { getPool } from './mysql';
import {
  initialStudents,
  initialApplications,
  initialStaff,
  initialInventory,
  initialLibrary,
  initialBorrowRecords,
  initialRooms,
  initialHostelVisitors,
  initialRoutes,
  initialLessons,
  initialResults,
  initialAnnouncements,
  initialMessageLogs,
} from '../../lib/mockDb';

export async function seedFromLocalMock(pool = getPool()): Promise<void> {
  await pool.query('START TRANSACTION');
  try {
    // students
    for (const s of initialStudents) {
      await pool.query(
        `INSERT INTO students
        (id,name,parentName,parentPhone,email,gender,dob,level,currentClass,stream,status,attendanceRate,
         feesTotal,feesPaid,boardingFee,transportFee,mealFee,hostelId,roomId,bedNo,routeId,pickupPoint,disciplineScore,disciplineRecords,teacherComments,reportCardUrl)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ON DUPLICATE KEY UPDATE id=id`,
        [
          s.id,
          s.name,
          s.parentName,
          s.phone,
          s.email,
          s.gender,
          s.dob,
          s.level,
          s.currentClass,
          s.stream,
          s.status,
          s.attendanceRate,
          s.feesTotal,
          s.feesPaid,
          s.boardingFee,
          s.transportFee,
          s.mealFee,
          (s as any).hostelId ?? null,
          (s as any).roomId ?? null,
          (s as any).bedNo ?? null,
          (s as any).routeId ?? null,
          (s as any).pickupPoint ?? null,
          s.disciplineScore,
          JSON.stringify(s.disciplineRecords ?? []),
          s.teacherComments,
          (s as any).reportCardUrl ?? null,
        ]
      );
    }

    // applications
    for (const a of initialApplications) {
      await pool.query(
        `INSERT INTO applications
        (id,studentName,parentName,phone,email,gender,dob,previousSchool,classApplying,address,birthCertUrl,photoUrl,status,dateApplied)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ON DUPLICATE KEY UPDATE id=id`,
        [
          a.id,
          a.studentName,
          a.parentName,
          a.phone,
          a.email,
          a.gender,
          a.dob,
          a.previousSchool,
          a.classApplying,
          a.address,
          a.birthCertUrl,
          a.photoUrl,
          a.status,
          a.dateApplied,
        ]
      );
    }

    // staff
    for (const st of initialStaff) {
      await pool.query(
        `INSERT INTO staff
        (id,name,role,phone,email,salary,attendanceRate,leaveDaysTaken,leaveDaysRemaining,contractType,nssfNo,payeTax,netSalary,classMasterOf,department)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ON DUPLICATE KEY UPDATE id=id`,
        [
          st.id,
          st.name,
          st.role,
          st.phone,
          st.email,
          st.salary,
          st.attendanceRate,
          st.leaveDaysTaken,
          st.leaveDaysRemaining,
          st.contractType,
          st.nssfNo,
          st.payeTax,
          st.netSalary,
          st.classMasterOf ?? null,
          st.department ?? null,
        ]
      );
    }

    // library
    for (const bk of initialLibrary) {
      await pool.query(
        `INSERT INTO library_books (id,title,author,isbn,category,totalCopies,availableCopies)
         VALUES (?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [bk.id, bk.title, bk.author, bk.isbn, bk.category, bk.totalCopies, bk.availableCopies]
      );
    }

    // borrow_records
    for (const br of initialBorrowRecords) {
      await pool.query(
        `INSERT INTO borrow_records
         (id,studentId,studentName,bookId,bookTitle,borrowDate,dueDate,returnDate,fine)
         VALUES (?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [
          br.id,
          br.studentId,
          br.studentName,
          br.bookId,
          br.bookTitle,
          br.borrowDate,
          br.dueDate,
          br.returnDate ?? null,
          br.fine,
        ]
      );
    }

    // rooms
    for (const r of initialRooms) {
      await pool.query(
        `INSERT INTO rooms (id,hostelName,roomNo,capacity,occupied,beds)
         VALUES (?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [r.id, r.hostelName, r.roomNo, r.capacity, r.occupied, JSON.stringify(r.beds ?? [])]
      );
    }

    // hostel_visitors
    for (const v of initialHostelVisitors) {
      await pool.query(
        `INSERT INTO hostel_visitors
         (id,visitorName,relation,studentName,date,timeIn,timeOut)
         VALUES (?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [v.id, v.visitorName, v.relation, v.studentName, v.date, v.timeIn, v.timeOut ?? null]
      );
    }

    // routes
    for (const rt of initialRoutes) {
      await pool.query(
        `INSERT INTO routes (id,routeName,vehicleNo,driverName,driverPhone,stops)
         VALUES (?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [rt.id, rt.routeName, rt.vehicleNo, rt.driverName, rt.driverPhone, JSON.stringify(rt.stops ?? [])]
      );
    }

    // lessons
    for (const les of initialLessons) {
      await pool.query(
        `INSERT INTO lessons (id,title,subject,classLevel,videoUrl,pdfUrl,description)
         VALUES (?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [les.id, les.title, les.subject, les.classLevel, les.videoUrl ?? null, les.pdfUrl ?? null, les.description]
      );
    }

    // exam_results
    for (const res of initialResults) {
      await pool.query(
        `INSERT INTO exam_results
         (studentId,studentName,currentClass,term,examType,subjectMarks,totalMarks,averageMarks,division,position,gpa,remark,classTeacherSignature,headmasterSignature,schoolStamp)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [
          res.studentId,
          res.studentName,
          res.currentClass,
          res.term,
          res.examType,
          JSON.stringify(res.subjectMarks ?? []),
          res.totalMarks,
          res.averageMarks,
          res.division,
          res.position,
          res.gpa,
          res.remark,
          res.classTeacherSignature,
          res.headmasterSignature,
          res.schoolStamp,
        ]
      );
    }

    // announcements
    for (const ann of initialAnnouncements) {
      await pool.query(
        `INSERT INTO announcements (id,title,content,target,date)
         VALUES (?,?,?,?,?)
         ON DUPLICATE KEY UPDATE id=id`,
        [ann.id, ann.title, ann.content, ann.target, ann.date]
      );
    }

    await pool.query('COMMIT');
  } catch (e) {
    await pool.query('ROLLBACK');
    throw e;
  }
}


