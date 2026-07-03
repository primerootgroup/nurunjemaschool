import React, { useState, useEffect } from 'react';
import { BookOpen, Award, Users, PlusCircle, CheckCircle, GraduationCap, Edit, Play, HelpCircle, FileText, Send, Sparkles, LogOut, ArrowRight } from 'lucide-react';
import { MockDatabase, SUBJECTS_BY_LEVEL, getLevelForClass } from '../lib/mockDb';
import { Student, Staff, ExamResult } from '../types';

interface PortalTeacherProps {
  userId: string;
  onLogout: () => void;
}

export default function PortalTeacher({ userId, onLogout }: PortalTeacherProps) {
  const [teacher, setTeacher] = useState<Staff | null>(null);
  const [activeTab, setActiveTab] = useState<'roster' | 'marks' | 'ai-planner' | 'promotions'>('roster');
  const [students, setStudents] = useState<Student[]>([]);

  // Marks Entry state
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [testScore, setTestScore] = useState('');
  const [examScore, setExamScore] = useState('');
  const [examType, setExamType] = useState<'Mid Term' | 'Annual' | 'Terminal'>('Terminal');
  const [term, setTerm] = useState<'Term I' | 'Term II'>('Term II');
  const [marksSuccess, setMarksSuccess] = useState(false);

  // AI Homework generator state
  const [homeworkTopic, setHomeworkTopic] = useState('Organic Soil Preparation');
  const [homeworkSubject, setHomeworkSubject] = useState('Biology');
  const [aiHomeworkResult, setAiHomeworkResult] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Promotions logging
  const [promotionLog, setPromotionLog] = useState('');

  useEffect(() => {
    // Load Teacher staff profile
    const allStaff = MockDatabase.getStaff();
    const found = allStaff.find(s => s.id === userId) || allStaff[0];
    setTeacher(found);

    // Load students of this teacher's class
    const allStudents = MockDatabase.getStudents();
    const classStudents = allStudents.filter(s => s.currentClass === found.classMasterOf);
    setStudents(classStudents);

    if (classStudents.length > 0) {
      setSelectedStudentId(classStudents[0].id);
    }
  }, [userId]);

  if (!teacher) return <div className="p-8 text-white">Loading Teacher Portal...</div>;

  const currentLevel = getLevelForClass(teacher.classMasterOf || 'Standard I');
  const assignedSubjects = SUBJECTS_BY_LEVEL[currentLevel];

  const handleSaveMarks = (e: React.FormEvent) => {
    e.preventDefault();
    const testNum = parseFloat(testScore);
    const examNum = parseFloat(examScore);

    if (isNaN(testNum) || testNum < 0 || testNum > 30) {
      alert('Test score must be between 0 and 30');
      return;
    }
    if (isNaN(examNum) || examNum < 0 || examNum > 70) {
      alert('Exam score must be between 0 and 70');
      return;
    }

    // Call MockDatabase to process and save
    MockDatabase.processMarksAndGenerateResult(
      selectedStudentId,
      selectedSubject,
      testNum,
      examNum,
      term,
      examType
    );

    // Refresh Roster
    const allStudents = MockDatabase.getStudents();
    const classStudents = allStudents.filter(s => s.currentClass === teacher.classMasterOf);
    setStudents(classStudents);

    setMarksSuccess(true);
    setTestScore('');
    setExamScore('');
    setTimeout(() => setMarksSuccess(false), 3000);
  };

  const handleGenerateAiHomework = async () => {
    if (!homeworkTopic.trim()) return;
    setAiLoading(true);
    setAiHomeworkResult('');
    try {
      const response = await fetch('/api/ai/generate-homework', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: homeworkSubject,
          currentClass: teacher.classMasterOf || 'Standard VI',
          topic: homeworkTopic
        })
      });
      const data = await response.json();
      setAiHomeworkResult(data.homework);
    } catch {
      setAiHomeworkResult('Failed to generate homework questions via AI. Please verify setup.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleTriggerPromotions = () => {
    const confirmPromote = confirm('WARNING: This will promote ALL passed students of Nuru Njema Schools to the next logical academic standard. This action is irreversible. Proceed?');
    if (!confirmPromote) return;

    setPromotionLog('Commencing promotion routine...');
    const result = MockDatabase.promoteClassStudents();
    setPromotionLog(result);

    // Refresh student list
    const allStudents = MockDatabase.getStudents();
    const classStudents = allStudents.filter(s => s.currentClass === teacher.classMasterOf);
    setStudents(classStudents);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row font-sans">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-[#002E5D] border-r border-[#002E5D]/10 flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-8">
          <div className="flex items-center space-x-3 pb-6 border-b border-white/10">
            <img src="/input_file_6.png" alt="Crest Logo" className="h-10 w-auto rounded" referrerPolicy="no-referrer" />
            <div>
              <p className="font-extrabold text-sm text-white tracking-wider">NURU NJEMA</p>
              <p className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest">Faculty Hub</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="h-10 w-10 rounded-lg bg-[#FFD700] text-[#002E5D] font-extrabold flex items-center justify-center text-sm uppercase">
              {teacher.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-xs truncate text-white">{teacher.name}</p>
              <p className="text-[10px] text-white/60 truncate mt-0.5">{teacher.department} Head</p>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { id: 'roster', label: 'Class Roster', icon: Users },
              { id: 'marks', label: 'Marks Entry Hub', icon: Award },
              { id: 'ai-planner', label: 'AI Homework Maker', icon: Sparkles },
              { id: 'promotions', label: 'Syllabus Promotion', icon: GraduationCap },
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
                      : 'text-white/77 hover:text-white hover:bg-white/5'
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
        {/* HEADER BLOCK */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-200 p-6 rounded-2xl gap-4 shadow-sm">
          <div>
            <h2 className="text-xl font-black text-[#002E5D]">Nuru Njema Faculty Console</h2>
            <p className="text-xs text-slate-500 mt-0.5">Assigned Class Master for: <span className="text-[#002E5D] font-bold bg-[#002E5D]/5 border border-[#002E5D]/10 px-2 py-0.5 rounded text-xs">{teacher.classMasterOf}</span></p>
          </div>
          <div className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-right">
            <span className="text-[9px] text-slate-400 uppercase font-bold block">Assigned Pupils Count</span>
            <span className="text-sm font-black text-[#002E5D]">{students.length} Students</span>
          </div>
        </div>

        {/* 1. ROSTER TAB */}
        {activeTab === 'roster' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-black text-[#002E5D]">My Classroom Attendance & Academic Roster</h3>
              <p className="text-xs text-slate-500 mt-0.5">Roster details for class: {teacher.classMasterOf}. Click Marks Entry tab to modify grades.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                      <th className="p-4 text-[9px]">Adm Number</th>
                      <th className="p-4 text-[9px]">Student Name</th>
                      <th className="p-4 text-[9px]">Gender</th>
                      <th className="p-4 text-[9px]">Attendance Rate</th>
                      <th className="p-4 text-[9px]">Parent Name</th>
                      <th className="p-4 text-[9px]">Fees Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {students.map((stu, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="p-4 font-bold text-[#002E5D]">{stu.id}</td>
                        <td className="p-4 font-black text-slate-800">{stu.name}</td>
                        <td className="p-4 text-slate-500 font-bold">{stu.gender}</td>
                        <td className="p-4 text-emerald-600 font-black">{stu.attendanceRate}% Present</td>
                        <td className="p-4 text-slate-500 font-bold">{stu.parentName}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded text-[10px] font-black ${
                            stu.feesPaid >= stu.feesTotal ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-[#FFD700]/10 text-[#002E5D] border border-[#FFD700]/30'
                          }`}>
                            {stu.feesPaid >= stu.feesTotal ? 'Paid' : 'Pending Balance'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. MARKS ENTRY TAB */}
        {activeTab === 'marks' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-6 shadow-sm">
                <h3 className="text-base font-black text-[#002E5D] border-b border-slate-100 pb-3">Student Grades Entry Console</h3>

                {marksSuccess && (
                  <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-4 rounded-xl text-xs font-bold flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    <span>Academic records successfully updated and re-ranked!</span>
                  </div>
                )}

                <form onSubmit={handleSaveMarks} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Select Student</label>
                      <select 
                        value={selectedStudentId}
                        onChange={(e) => setSelectedStudentId(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      >
                        {students.map(s => (
                          <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Select Subject</label>
                      <select 
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      >
                        {assignedSubjects.map((sub, i) => (
                          <option key={i} value={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Cycle</label>
                      <select 
                        value={examType}
                        onChange={(e) => setExamType(e.target.value as any)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      >
                        <option value="Terminal">Terminal</option>
                        <option value="Mid Term">Mid Term</option>
                        <option value="Annual">Annual</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Term</label>
                      <select 
                        value={term}
                        onChange={(e) => setTerm(e.target.value as any)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      >
                        <option value="Term II">Term II</option>
                        <option value="Term I">Term I</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Test Score (Max: 30)</label>
                      <input 
                        type="number"
                        min="0"
                        max="30"
                        required
                        value={testScore}
                        onChange={(e) => setTestScore(e.target.value)}
                        placeholder="e.g. 24"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Exam Score (Max: 70)</label>
                      <input 
                        type="number"
                        min="0"
                        max="70"
                        required
                        value={examScore}
                        onChange={(e) => setExamScore(e.target.value)}
                        placeholder="e.g. 58"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    id="teacher_save_marks_btn"
                    className="w-full bg-[#FFD700] text-[#002E5D] font-extrabold py-3.5 rounded-xl hover:bg-[#ffe033] text-xs transition cursor-pointer shadow-sm"
                  >
                    Save Grade & Rebuild Rankings
                  </button>
                </form>
              </div>
            </div>

            {/* GRADING RULES DETAIL */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 h-fit text-xs shadow-sm">
              <h4 className="font-extrabold text-[#002E5D] border-b border-slate-100 pb-2">Tanzania Grading Parameters</h4>
              <div className="space-y-2">
                <div className="flex justify-between font-bold border-b border-slate-100 pb-1">
                  <span className="text-slate-400">81 - 100 Marks</span>
                  <span className="text-emerald-600 font-extrabold">Grade A (Excellent)</span>
                </div>
                <div className="flex justify-between font-bold border-b border-slate-100 pb-1">
                  <span className="text-slate-400">61 - 80 Marks</span>
                  <span className="text-[#002E5D] font-extrabold">Grade B (Very Good)</span>
                </div>
                <div className="flex justify-between font-bold border-b border-slate-100 pb-1">
                  <span className="text-slate-400">41 - 60 Marks</span>
                  <span className="text-[#FFD700] font-extrabold">Grade C (Good)</span>
                </div>
                <div className="flex justify-between font-bold border-b border-slate-100 pb-1">
                  <span className="text-slate-400">21 - 40 Marks</span>
                  <span className="text-pink-600 font-bold">Grade D (Satisfactory)</span>
                </div>
                <div className="flex justify-between font-bold pb-1">
                  <span className="text-slate-400">0 - 20 Marks</span>
                  <span className="text-red-600 font-extrabold">Grade F (Fail)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. AI HOMEWORK PLANNER TAB */}
        {activeTab === 'ai-planner' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-8 max-w-3xl mx-auto shadow-sm text-slate-800">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 bg-[#002E5D]/5 text-[#002E5D] px-3 py-1 rounded-full text-xs font-bold border border-[#002E5D]/10">
                <Sparkles className="h-3.5 w-3.5 text-[#FFD700]" />
                <span>Nuru Njema Cognitive Assistant</span>
              </div>
              <h3 className="text-2xl font-black text-[#002E5D]">Dynamic AI Curriculum Homework Planner</h3>
              <p className="text-xs text-slate-500 font-medium">Select a subject and type a lesson topic. The server-side Gemini system will draft a custom homework sheet complete with marking criteria.</p>
            </div>

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Subject</label>
                  <select 
                    value={homeworkSubject}
                    onChange={(e) => setHomeworkSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  >
                    {assignedSubjects.map((s, i) => (
                      <option key={i} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Topic Heading</label>
                  <input 
                    type="text"
                    value={homeworkTopic}
                    onChange={(e) => setHomeworkTopic(e.target.value)}
                    placeholder="e.g. Organic Soil, Algebra, Electric Circuits"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerateAiHomework}
                disabled={aiLoading}
                id="teacher_generate_homework_btn"
                className="w-full bg-[#FFD700] text-[#002E5D] font-extrabold py-3 rounded-xl hover:bg-[#ffe033] text-xs flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer shadow-sm"
              >
                <span>{aiLoading ? 'Drafting homework sheet...' : 'Generate Homework Assignment'}</span>
                <Sparkles className="h-4 w-4" />
              </button>

              {aiHomeworkResult && (
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed space-y-4 text-slate-700 font-medium">
                  <div className="font-extrabold text-[#002E5D] border-b border-slate-200 pb-2 flex items-center space-x-2">
                    <FileText className="h-4.5 w-4.5 text-[#002E5D]" />
                    <span>Gemini Curriculum Sheet</span>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed">{aiHomeworkResult}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. SYLLABUS PROMOTION TAB */}
        {activeTab === 'promotions' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-8 max-w-2xl mx-auto text-center shadow-sm text-slate-800">
            <GraduationCap className="h-14 w-14 text-[#002E5D] mx-auto" />
            <div className="space-y-2">
              <h3 className="text-xl font-black text-[#002E5D]">Annual Student Promotions Protocol</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed font-medium">
                At the end of the school year, you can run the promotion engine to automatically migrate passing pupils from Nursery to Primary or Standard VI to VII based on recorded grades.
              </p>
            </div>

            <button
              onClick={handleTriggerPromotions}
              id="teacher_promote_students_btn"
              className="bg-[#FFD700] text-[#002E5D] font-extrabold px-6 py-3.5 rounded-xl hover:bg-[#ffe033] text-xs flex items-center space-x-2 mx-auto cursor-pointer shadow-sm"
            >
              <span>Trigger End-of-Year Promotions</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {promotionLog && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-left text-[11px] font-mono text-slate-700 whitespace-pre-line">
                {promotionLog}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
