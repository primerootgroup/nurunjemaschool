import React, { useState, useEffect } from 'react';
import { BookOpen, Calendar, HelpCircle, FileText, Download, Play, GraduationCap, ArrowRight, User, Sparkles, LogOut, CheckCircle, Clock } from 'lucide-react';
import { MockDatabase, SUBJECTS_BY_LEVEL, getLevelForClass } from '../lib/mockDb';
import { Student, Lesson, ExamResult } from '../types';

interface PortalStudentProps {
  userId: string;
  onLogout: () => void;
}

export default function PortalStudent({ userId, onLogout }: PortalStudentProps) {
  const [student, setStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'subjects' | 'results' | 'homework' | 'elearning' | 'ai-coach'>('dashboard');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [results, setResults] = useState<ExamResult[]>([]);
  const [activeResult, setActiveResult] = useState<ExamResult | null>(null);

  // AI Career State
  const [careerGoal, setCareerGoal] = useState('Computer Engineer');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    // Load student
    const allStudents = MockDatabase.getStudents();
    const found = allStudents.find(s => s.id === userId) || allStudents[0];
    setStudent(found);

    // Load level lessons
    const level = getLevelForClass(found.currentClass);
    const allLessons = MockDatabase.getLessons();
    const filteredLessons = allLessons.filter(l => l.classLevel === level || l.classLevel === 'General');
    setLessons(filteredLessons);
    if (filteredLessons.length > 0) {
      setSelectedLesson(filteredLessons[0]);
    }

    // Load results
    const allResults = MockDatabase.getResults();
    const filteredResults = allResults.filter(r => r.studentId === found.id);
    setResults(filteredResults);
    if (filteredResults.length > 0) {
      setActiveResult(filteredResults[0]);
    }
  }, [userId]);

  if (!student) return <div className="p-8 text-white">Loading Student Profile...</div>;

  const level = getLevelForClass(student.currentClass);
  const subjects = SUBJECTS_BY_LEVEL[level];

  // AI Study Recommendations API request
  const handleAskAiCoach = async () => {
    if (!careerGoal.trim()) return;
    setAiLoading(true);
    setAiResponse('');
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Give me personalized study recommendations and secondary subject selections to become a successful: "${careerGoal}". Include customized tips based on my class level: ${level} and school curriculum.`,
          role: 'Student',
          context: { studentName: student.name, className: student.currentClass }
        })
      });
      const data = await response.json();
      setAiResponse(data.reply);
    } catch {
      setAiResponse('Error retrieving study insights. Please check connection and try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const sampleTimetable = [
    { day: 'Monday', periods: ['Mathematics', 'English', 'Biology', 'Civics'] },
    { day: 'Tuesday', periods: ['Chemistry', 'Physics', 'History', 'Mathematics'] },
    { day: 'Wednesday', periods: ['Kiswahili', 'ICT', 'Biology', 'English'] },
    { day: 'Thursday', periods: ['Physics', 'Chemistry', 'Geography', 'Kiswahili'] },
    { day: 'Friday', periods: ['Mathematics', 'Civics', 'ICT Lab', 'Library Reading'] },
  ];

  const sampleHomework = [
    { id: 1, subject: 'Mathematics', question: 'Solve Quadratic Equation: 3x^2 - 12x + 9 = 0. Show complete steps of factoring.', due: 'July 5th, 2026', status: 'Pending' },
    { id: 2, subject: 'Chemistry', question: 'Draw and label the fractional distillation apparatus for crude oil extraction.', due: 'July 8th, 2026', status: 'Submitted' },
    { id: 3, subject: 'English', question: 'Write a 250-word narrative essay describing your experiences in environmental organic agriculture workshops.', due: 'July 10th, 2026', status: 'Pending' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row font-sans">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-[#002E5D] border-r border-[#002E5D]/10 flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-8">
          <div className="flex items-center space-x-3 pb-6 border-b border-white/10">
            <img src="/input_file_6.png" alt="Crest Logo" className="h-10 w-auto rounded" referrerPolicy="no-referrer" />
            <div>
              <p className="font-extrabold text-sm text-white tracking-wider">NURU NJEMA</p>
              <p className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest">Student Hub</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="h-10 w-10 rounded-lg bg-[#FFD700] text-[#002E5D] font-extrabold flex items-center justify-center text-sm uppercase">
              {student.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-xs truncate text-white">{student.name}</p>
              <p className="text-[10px] text-white/60 truncate mt-0.5">{student.id}</p>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: User },
              { id: 'subjects', label: 'My Subjects', icon: BookOpen },
              { id: 'results', label: 'Exam Results', icon: GraduationCap },
              { id: 'homework', label: 'Assignments', icon: HelpCircle },
              { id: 'elearning', label: 'E-Learning', icon: Play },
              { id: 'ai-coach', label: 'AI Study Coach', icon: Sparkles },
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isActive 
                      ? 'bg-white/10 text-white border-l-4 border-[#FFD700]' 
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-[#FFD700]' : 'text-white/70'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 bg-white/5 hover:bg-red-600/20 border border-white/10 p-3 rounded-xl text-xs font-bold text-white/80 hover:text-white transition cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <main className="flex-grow p-6 md:p-10 space-y-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* TOP STATUS BLOCK */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-200 p-6 rounded-2xl gap-4 shadow-sm">
          <div>
            <h2 className="text-xl font-black text-[#002E5D]">Nuru Njema Student Console</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Welcome back, {student.name}. Current Class Level: <span className="text-[#002E5D] font-bold bg-[#002E5D]/5 border border-[#002E5D]/10 px-2 py-0.5 rounded text-xs">{student.currentClass}</span> ({student.status} Scholar)
            </p>
          </div>
          <div className="flex items-center space-x-4 shrink-0">
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Attendance Gauge</p>
              <p className="text-sm font-black text-emerald-600">{student.attendanceRate}% Present</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#002E5D]">
              <div className="h-6 w-6 rounded-full border-2 border-slate-200 border-t-emerald-500 animate-spin"></div>
            </div>
          </div>
        </div>

        {/* 1. DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Profile Details Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
                <h3 className="text-base font-bold text-[#002E5D] border-b border-slate-100 pb-3">My Student Identity Profile</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-slate-400 font-bold uppercase text-[9px]">Full Name</p>
                    <p className="font-extrabold text-slate-800 mt-1">{student.name}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-slate-400 font-bold uppercase text-[9px]">Date of Birth</p>
                    <p className="font-extrabold text-slate-800 mt-1">{student.dob}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-slate-400 font-bold uppercase text-[9px]">Parent/Guardian</p>
                    <p className="font-extrabold text-slate-800 mt-1">{student.parentName}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-slate-400 font-bold uppercase text-[9px]">Fees Status</p>
                    <p className="font-extrabold text-[#002E5D] mt-1">Outstanding: {(student.feesTotal - student.feesPaid).toLocaleString()} TZS</p>
                  </div>
                  {student.hostelId && (
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 sm:col-span-2">
                      <p className="text-slate-400 font-bold uppercase text-[9px]">Boarding Accommodation</p>
                      <p className="font-extrabold text-slate-800 mt-1">Hostel: {student.hostelId} • {student.roomId} • Bed No. {student.bedNo}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* TIMETABLE VIEW */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
                <h3 className="text-base font-bold text-[#002E5D] border-b border-slate-100 pb-3">Weekly Timetable Schedule</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400">
                        <th className="pb-3 font-bold uppercase text-[9px]">Day</th>
                        <th className="pb-3 font-bold uppercase text-[9px]">Period 1 (08:00)</th>
                        <th className="pb-3 font-bold uppercase text-[9px]">Period 2 (10:00)</th>
                        <th className="pb-3 font-bold uppercase text-[9px]">Period 3 (12:00)</th>
                        <th className="pb-3 font-bold uppercase text-[9px]">Period 4 (14:00)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sampleTimetable.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="py-4 font-extrabold text-[#002E5D]">{row.day}</td>
                          {row.periods.map((p, idx) => (
                            <td key={idx} className="py-4 text-slate-600 font-medium">{p}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR ON DASHBOARD: Comments and announcements */}
            <div className="space-y-8">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
                <h3 className="text-base font-bold text-[#002E5D] border-b border-slate-100 pb-3">Teacher Academic Remarks</h3>
                <div className="p-4 bg-[#002E5D]/5 rounded-xl border border-[#002E5D]/10 text-xs leading-relaxed text-slate-700 italic font-medium">
                  "{student.teacherComments}"
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold">
                  <span>Class Master</span>
                  <span>July 2026 update</span>
                </div>
              </div>

              {/* Announcements list */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
                <h3 className="text-base font-bold text-[#002E5D] border-b border-slate-100 pb-3">Recent Announcements</h3>
                <div className="space-y-4">
                  {MockDatabase.getAnnouncements().slice(0, 2).map((ann, i) => (
                    <div key={i} className="space-y-2 border-b border-slate-50 last:border-0 pb-3 last:pb-0">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-[#002E5D]">{ann.title}</span>
                        <span className="text-[9px] text-slate-400 font-bold">{ann.date}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-3">{ann.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. SUBJECTS TAB */}
        {activeTab === 'subjects' && (
          <div className="space-y-6">
            <div className="max-w-3xl">
              <h3 className="text-xl font-black text-[#002E5D]">My Academic Subjects</h3>
              <p className="text-xs text-slate-500 mt-1">
                These subjects have been automatically assigned based on your level: <span className="text-[#002E5D] font-bold bg-[#002E5D]/5 border border-[#002E5D]/10 px-2 py-0.5 rounded text-xs">{level}</span>.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((sub, i) => (
                <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 hover:border-[#002E5D] shadow-sm transition">
                  <div className="h-10 w-10 bg-[#002E5D]/5 text-[#002E5D] flex items-center justify-center rounded-xl font-black text-sm border border-[#002E5D]/10">
                    {sub.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#002E5D] text-base">{sub}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 font-medium">Primary Curriculum • O-Level Preparation</p>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <span className="font-medium">100 Hours Syllabus</span>
                    <span className="text-emerald-600 font-bold">100% Assigned</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. EXAM RESULTS & Tanzania Grade report card tab */}
        {activeTab === 'results' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
              <div>
                <h3 className="text-xl font-black text-[#002E5D]">Official NECTA Style Report Card</h3>
                <p className="text-xs text-slate-500 mt-0.5">Select a recorded exam terminal to load grades and calculate division rankings.</p>
              </div>
              <div className="flex space-x-2 shrink-0">
                {results.map((res, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveResult(res)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition ${
                      activeResult?.examType === res.examType 
                        ? 'bg-[#002E5D] text-white shadow-sm' 
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {res.examType} ({res.term})
                  </button>
                ))}
              </div>
            </div>

            {activeResult ? (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md space-y-8">
                {/* Print Ready layout preview */}
                <div className="p-8 space-y-8 bg-white text-slate-950 rounded-2xl max-w-4xl mx-auto my-6 border-8 border-slate-200">
                  <div className="text-center border-b-2 border-slate-900 pb-6 space-y-2">
                    <img src="/input_file_6.png" alt="Crest" className="h-16 w-auto mx-auto mb-2" referrerPolicy="no-referrer" />
                    <h2 className="text-xl font-extrabold tracking-tight">NURU NJEMA SCHOOLS</h2>
                    <p className="text-xs font-bold uppercase tracking-wider">Tanzania Ministry of Education and Vocational Training</p>
                    <p className="text-[10px] text-slate-500">Mbezi Beach Campus, Dar es Salaam • Phone: +255 712 111 222</p>
                    <p className="inline-block bg-slate-900 text-white text-xs px-4 py-1.5 font-bold uppercase mt-2">
                      Official student progress record card
                    </p>
                  </div>

                  {/* Student Details metadata */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold border-b border-slate-300 pb-4">
                    <div>
                      <span className="text-slate-400 uppercase block text-[9px]">Admission No</span>
                      <span className="text-slate-900">{student.id}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase block text-[9px]">Student Name</span>
                      <span className="text-slate-900">{student.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase block text-[9px]">Current Class</span>
                      <span className="text-slate-900">{student.currentClass} (Stream {student.stream})</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase block text-[9px]">Exam Cycle</span>
                      <span className="text-slate-900">{activeResult.examType} - {activeResult.term}</span>
                    </div>
                  </div>

                  {/* Subject grades Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse border-2 border-slate-900 text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-950 border-b-2 border-slate-900 font-extrabold">
                          <th className="p-3 border-r border-slate-900">Subject / Course Module</th>
                          <th className="p-3 border-r border-slate-900 text-center">Test (30%)</th>
                          <th className="p-3 border-r border-slate-900 text-center">Exam (70%)</th>
                          <th className="p-3 border-r border-slate-900 text-center">Total (100%)</th>
                          <th className="p-3 border-r border-slate-900 text-center">Grade</th>
                          <th className="p-3 text-center">Subject Rank</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-300">
                        {activeResult.subjectMarks.map((sm, i) => (
                          <tr key={i} className="font-semibold">
                            <td className="p-3 border-r border-slate-900 font-bold">{sm.subject}</td>
                            <td className="p-3 border-r border-slate-900 text-center">{sm.testScore}</td>
                            <td className="p-3 border-r border-slate-900 text-center">{sm.examScore}</td>
                            <td className="p-3 border-r border-slate-900 text-center font-extrabold text-[#0b1e36]">{sm.totalScore}</td>
                            <td className={`p-3 border-r border-slate-900 text-center font-black ${
                              sm.grade === 'A' ? 'text-green-700' : sm.grade === 'F' ? 'text-red-600' : 'text-slate-800'
                            }`}>{sm.grade}</td>
                            <td className="p-3 text-center">Position {sm.rank || i+1}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Overall Analysis Box */}
                  <div className="grid md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border-2 border-slate-900 text-xs font-bold">
                    <div className="space-y-2">
                      <p className="text-[#0b1e36] text-sm">Academic Summary Stats</p>
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        <div>
                          <span className="text-slate-400 block text-[9px]">TOTAL MARKS</span>
                          <span>{activeResult.totalMarks} Marks</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[9px]">AVERAGE SCORE</span>
                          <span>{activeResult.averageMarks}%</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[9px]">NECTA DIVISION</span>
                          <span className="text-indigo-700 font-extrabold">{activeResult.division}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[9px]">CLASS POSITION</span>
                          <span>{activeResult.position} of 12 Students</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[9px]">CUMULATIVE GPA</span>
                          <span className="text-emerald-700">{activeResult.gpa} GPA</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[#0b1e36] text-sm">Class Teacher Remark</p>
                      <p className="text-slate-700 font-medium italic mt-1 bg-white p-2.5 rounded border border-slate-200">
                        "{activeResult.remark}"
                      </p>
                    </div>
                  </div>

                  {/* Signatures & Stamp Layout */}
                  <div className="grid grid-cols-3 gap-4 pt-10 text-center text-[10px] font-bold">
                    <div className="space-y-1">
                      <p className="font-extrabold text-slate-800 italic">Grace K. Masanja</p>
                      <div className="border-t border-slate-900 pt-2 text-slate-500 uppercase">Class Teacher Signature</div>
                    </div>
                    <div className="space-y-1 relative flex flex-col items-center">
                      {/* Simulated Stamp */}
                      <div className="absolute -top-8 h-12 w-32 border-2 border-red-500/40 text-red-500/50 uppercase text-[8px] font-bold rounded flex items-center justify-center tracking-widest rotate-6">
                        NNS APPROVED STAMP
                      </div>
                      <div className="border-t border-slate-900 pt-2 text-slate-500 uppercase mt-auto w-full">School Seal & Stamp</div>
                    </div>
                    <div className="space-y-1">
                      <p className="font-extrabold text-slate-800 italic">Rev. Dr. Joseph M. Njema</p>
                      <div className="border-t border-slate-900 pt-2 text-slate-500 uppercase">Headmaster Signature</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={() => window.print()}
                    id="print_report_card_btn"
                    className="bg-[#002E5D] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#002E5D]/90 text-xs flex items-center space-x-2 cursor-pointer shadow-md"
                  >
                    <Download className="h-4 w-4 text-[#FFD700]" />
                    <span>Download Printable Report Card</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-sm font-medium">
                No exam records available for this student account.
              </div>
            )}
          </div>
        )}

        {/* 4. HOMEWORK / ASSIGNMENTS TAB */}
        {activeTab === 'homework' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-black text-[#002E5D]">Homework & Assignment Board</h3>
              <p className="text-xs text-slate-500 mt-0.5">Complete your home tasks on time to maintain a solid discipline record.</p>
            </div>
            <div className="space-y-4">
              {sampleHomework.map((hw, i) => (
                <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-[#002E5D] transition shadow-sm">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center space-x-3">
                      <span className="bg-[#002E5D]/5 text-[#002E5D] text-xs px-2.5 py-1 rounded-full font-extrabold uppercase border border-[#002E5D]/10">{hw.subject}</span>
                      <span className="text-[10px] text-slate-400 font-bold flex items-center space-x-1">
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span>Due: {hw.due}</span>
                      </span>
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed font-medium">{hw.question}</p>
                  </div>

                  <div className="shrink-0">
                    {hw.status === 'Submitted' ? (
                      <span className="inline-flex items-center space-x-1 text-emerald-600 font-extrabold text-xs bg-emerald-500/5 px-3 py-1.5 rounded-lg border border-emerald-500/10">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span>Submitted</span>
                      </span>
                    ) : (
                      <button 
                        onClick={() => alert('Submit Simulation: Paste your text assignment in online learning portal.')}
                        className="bg-white border border-slate-200 hover:border-[#002E5D] hover:text-[#002E5D] text-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-xs"
                      >
                        Submit Response
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. E-LEARNING TAB */}
        {activeTab === 'elearning' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {selectedLesson ? (
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-6 p-6">
                  {selectedLesson.videoUrl ? (
                    <div className="aspect-video bg-black rounded-xl overflow-hidden relative group">
                      <video 
                        src={selectedLesson.videoUrl} 
                        controls
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center justify-center text-center p-6 text-slate-400">
                      <FileText className="h-14 w-14 text-[#002E5D] mb-3" />
                      <p className="font-black text-slate-800 text-sm">PDF Document Study Lesson</p>
                      <p className="text-xs mt-1 max-w-sm font-medium">This syllabus class consists of downloadable handbook notes instead of live video lectures.</p>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <span className="bg-[#002E5D]/5 border border-[#002E5D]/10 text-[#002E5D] font-extrabold text-xs px-3 py-1 rounded-md">{selectedLesson.subject}</span>
                      <span className="text-xs text-slate-500 font-bold">Curriculum Syllabus: {selectedLesson.classLevel}</span>
                    </div>
                    <h4 className="text-xl font-black text-[#002E5D]">{selectedLesson.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{selectedLesson.description}</p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <span className="text-xs text-slate-400 font-bold">Duration: ~45 mins revision</span>
                    {selectedLesson.pdfUrl && (
                      <a 
                        href="#" 
                        onClick={(e) => { e.preventDefault(); alert('Downloading PDF Study Note Simulation!'); }}
                        className="text-[#002E5D] hover:underline text-xs font-extrabold flex items-center space-x-1"
                      >
                        <Download className="h-4 w-4 text-[#FFD700]" />
                        <span>Download PDF Syllabus Notes</span>
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400 text-sm bg-white rounded-2xl border border-slate-200 shadow-sm">
                  Select a syllabus lesson from list to start studying.
                </div>
              )}
            </div>

            {/* Lessons Selector column */}
            <div className="space-y-6">
              <h3 className="font-black text-[#002E5D] text-base">Syllabus Video & PDF Lectures</h3>
              <div className="space-y-4">
                {lessons.map((les, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedLesson(les)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start space-x-3 cursor-pointer ${
                      selectedLesson?.id === les.id 
                        ? 'bg-[#002E5D]/5 border-[#002E5D] text-[#002E5D]' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    <div className="h-8 w-8 rounded-lg bg-slate-50 border border-slate-200 text-[#002E5D] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      {les.videoUrl ? <Play className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-extrabold text-xs text-[#002E5D] truncate">{les.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-bold">{les.subject} • PDF Support</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. AI COACH & CAREER GUIDANCE */}
        {activeTab === 'ai-coach' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-8 max-w-3xl mx-auto shadow-sm">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 bg-[#002E5D]/5 text-[#002E5D] px-3 py-1 rounded-full text-xs font-bold border border-[#002E5D]/10">
                <Sparkles className="h-3.5 w-3.5 text-[#FFD700]" />
                <span>Nuru Njema Cognitive Assistant</span>
              </div>
              <h3 className="text-2xl font-black text-[#002E5D]">Interactive AI Career Guidance & Study Recommendations</h3>
              <p className="text-xs text-slate-500 font-medium">Specify your dream career path, and the integrated server-side Gemini model will analyze your current class levels and draft a customized study plan.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">My Target Career Path</label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    value={careerGoal}
                    onChange={(e) => setCareerGoal(e.target.value)}
                    placeholder="e.g. Cardiological Surgeon, Aeronautical Engineer, Software Architect"
                    className="flex-grow bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  />
                  <button
                    onClick={handleAskAiCoach}
                    disabled={aiLoading}
                    id="student_ask_ai_coach_btn"
                    className="bg-[#FFD700] text-[#002E5D] font-extrabold px-6 py-3 rounded-xl hover:bg-[#ffe033] text-xs shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-50 shadow-sm"
                  >
                    <span>{aiLoading ? 'Thinking...' : 'Consult AI'}</span>
                    <Sparkles className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {aiResponse && (
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed space-y-4 text-slate-700 font-medium">
                  <div className="font-extrabold text-[#002E5D] border-b border-slate-200 pb-2 flex items-center space-x-2">
                    <GraduationCap className="h-4.5 w-4.5 text-[#002E5D]" />
                    <span>Gemini Curriculum Recommendations</span>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed">{aiResponse}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
