import React, { useState, useEffect } from 'react';
import { Users, FileText, Calendar, CreditCard, Sparkles, LogOut, CheckCircle, ShieldAlert, Download, MessageSquare, Send } from 'lucide-react';
import { MockDatabase, getLevelForClass, SUBJECTS_BY_LEVEL } from '../lib/mockDb';
import { Student, ExamResult } from '../types';

interface PortalParentProps {
  userId: string;
  onLogout: () => void;
}

export default function PortalParent({ userId, onLogout }: PortalParentProps) {
  const [student, setStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'attendance' | 'billing' | 'ai-advisor'>('dashboard');
  const [results, setResults] = useState<ExamResult[]>([]);
  const [activeResult, setActiveResult] = useState<ExamResult | null>(null);

  // Billing states
  const [payAmount, setPayAmount] = useState('');
  const [paySuccess, setPaySuccess] = useState(false);

  // AI Advisor Chat state
  const [parentQuery, setParentQuery] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    // Parent logs in using the student ID as reference to see their child
    const allStudents = MockDatabase.getStudents();
    const child = allStudents.find(s => s.id === userId) || allStudents[0];
    setStudent(child);

    // Get child results
    const allResults = MockDatabase.getResults();
    const filteredResults = allResults.filter(r => r.studentId === child.id);
    setResults(filteredResults);
    if (filteredResults.length > 0) {
      setActiveResult(filteredResults[0]);
    }
  }, [userId]);

  if (!student) return <div className="p-8 text-white">Loading Parent Dashboard...</div>;

  const handlePayFees = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(payAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('Enter a valid amount');
      return;
    }

    const allStudents = MockDatabase.getStudents();
    const updated = allStudents.map(s => {
      if (s.id === student.id) {
        return {
          ...s,
          feesPaid: s.feesPaid + amountNum
        };
      }
      return s;
    });

    MockDatabase.saveStudents(updated);
    setStudent({
      ...student,
      feesPaid: student.feesPaid + amountNum
    });

    setPaySuccess(true);
    setPayAmount('');
    setTimeout(() => setPaySuccess(false), 4000);
  };

  const handleConsultAiAdvisor = async () => {
    if (!parentQuery.trim()) return;
    setAiLoading(true);
    setAiReply('');
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `My child ${student.name} is in class ${student.currentClass}. Here is our query: "${parentQuery}". How can we support them at home? Include suggestions aligned with the Tanzanian curriculum context.`,
          role: 'Parent',
          context: { studentName: student.name, className: student.currentClass, remarks: student.teacherComments }
        })
      });
      const data = await response.json();
      setAiReply(data.reply);
    } catch {
      setAiReply('Error contacting the AI Child Consultant. Please verify your connection.');
    } finally {
      setAiLoading(false);
    }
  };

  // Pre-calculate pending fees
  const pendingFees = student.feesTotal - student.feesPaid;

  const simulatedAttendanceLogs = [
    { date: '2026-06-25', status: 'Present', remarks: 'Attended science gardening lab' },
    { date: '2026-06-26', status: 'Present', remarks: 'Perfect score in mock quiz' },
    { date: '2026-06-29', status: 'Present', remarks: 'Active engagement in ICT lab' },
    { date: '2026-06-30', status: 'Absent (Excused)', remarks: 'Minor dentist check-up' },
    { date: '2026-07-01', status: 'Present', remarks: 'Attended mathematics exam block' },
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
              <p className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest">Parent Portal</p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold text-white/50 px-4 mb-2">My Linked Pupil</p>
            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10">
              <div className="h-10 w-10 rounded-lg bg-[#FFD700] text-[#002E5D] font-extrabold flex items-center justify-center text-sm uppercase">
                {student.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-xs truncate text-white">{student.name}</p>
                <p className="text-[10px] text-white/60 truncate mt-0.5">{student.currentClass} • Scholar</p>
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Academic Terminal', icon: FileText },
              { id: 'attendance', label: 'Attendance Tracker', icon: Calendar },
              { id: 'billing', label: 'Billing & Invoices', icon: CreditCard },
              { id: 'ai-advisor', label: 'AI Parent Advisor', icon: Sparkles },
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
        {/* HEADER BLOCK */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-200 p-6 rounded-2xl gap-4 shadow-sm">
          <div>
            <h2 className="text-xl font-black text-[#002E5D]">Nuru Njema Parent Portal</h2>
            <p className="text-xs text-slate-500 mt-0.5">Monitoring records for student: <span className="text-[#002E5D] font-bold bg-[#002E5D]/5 border border-[#002E5D]/10 px-2 py-0.5 rounded text-xs">{student.name}</span></p>
          </div>
          <div className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-right">
            <span className="text-[9px] text-slate-400 uppercase font-bold block">Fees Due Balance</span>
            <span className={`text-sm font-black ${pendingFees === 0 ? 'text-emerald-600' : 'text-[#002E5D]'}`}>
              {pendingFees.toLocaleString()} TZS
            </span>
          </div>
        </div>

        {/* 1. DASHBOARD & ACADEMIC TERMINAL */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-base font-bold text-white">Children's Progress Reports</h3>
                <p className="text-xs text-slate-400 mt-0.5">Select term results to print or download.</p>
              </div>
              <div className="flex space-x-2 shrink-0">
                {results.map((res, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveResult(res)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                      activeResult?.examType === res.examType 
                        ? 'bg-amber-500 text-[#0b1e36]' 
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {res.examType} ({res.term})
                  </button>
                ))}
              </div>
            </div>

            {activeResult ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
                <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                  <div>
                    <h4 className="font-extrabold text-[#002E5D] text-base">{activeResult.examType} Terminal Grades</h4>
                    <p className="text-xs text-slate-400 mt-0.5 font-bold">Class average: {activeResult.averageMarks}% • Division: {activeResult.division}</p>
                  </div>
                  <button 
                    onClick={() => window.print()}
                    id="parent_print_progress_report_btn"
                    className="bg-[#002E5D] hover:bg-[#002E5D]/90 text-white text-xs px-3.5 py-2 rounded-lg font-bold flex items-center space-x-1.5 cursor-pointer shadow-sm"
                  >
                    <Download className="h-4 w-4 text-[#FFD700]" />
                    <span>Download Official PDF Card</span>
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                  {activeResult.subjectMarks.map((sm, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex justify-between items-center">
                      <div>
                        <p className="text-slate-700 font-extrabold">{sm.subject}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-bold">Test: {sm.testScore} | Exam: {sm.examScore}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-black text-[#002E5D] block">{sm.grade}</span>
                        <span className="text-[9px] text-slate-400 block font-bold">Marks: {sm.totalScore}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#002E5D]/5 p-4 rounded-xl border border-[#002E5D]/10 text-xs leading-relaxed space-y-1">
                  <span className="text-[10px] text-[#002E5D] font-extrabold uppercase block">Teacher Comments Summary</span>
                  <p className="text-slate-600 font-medium italic">"{activeResult.remark}"</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-sm font-medium bg-white rounded-2xl border border-slate-200 shadow-sm">
                No exam cycle records published for this child yet.
              </div>
            )}
          </div>
        )}

        {/* 2. ATTENDANCE REGISTER */}
        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-black text-[#002E5D]">Daily Attendance Register</h3>
              <p className="text-xs text-slate-500 mt-0.5">Checking physical presence in morning registration and lessons.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">Recorded Dates Log (Term II 2026)</span>
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded">Overall: {student.attendanceRate}% Present</span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                {simulatedAttendanceLogs.map((log, i) => (
                  <div key={i} className="p-4 flex justify-between items-center hover:bg-slate-50">
                    <div>
                      <p className="font-extrabold text-slate-700">{log.date}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-bold">{log.remarks}</p>
                    </div>
                    <span className={`font-extrabold px-2.5 py-1 rounded text-[10px] ${
                      log.status === 'Present' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-[#FFD700]/10 text-[#002E5D] border border-[#FFD700]/30'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. BILLING & INVOICES */}
        {activeTab === 'billing' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-6 shadow-sm">
                <h3 className="text-base font-black text-[#002E5D] border-b border-slate-100 pb-3">Fees Ledger Statement</h3>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[9px] text-slate-400 block font-bold uppercase">Total Invoiced</span>
                    <span className="text-base font-extrabold text-slate-800 mt-1 block">{student.feesTotal.toLocaleString()} TZS</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[9px] text-slate-400 block font-bold uppercase">Payments Made</span>
                    <span className="text-base font-extrabold text-emerald-600 mt-1 block">{student.feesPaid.toLocaleString()} TZS</span>
                  </div>
                  <div className="p-4 bg-[#002E5D]/5 rounded-xl border border-[#002E5D]/10">
                    <span className="text-[9px] text-[#002E5D] block font-bold uppercase">Outstanding Bal</span>
                    <span className="text-base font-black text-[#002E5D] mt-1 block">{pendingFees.toLocaleString()} TZS</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Historical Receipts</h4>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-extrabold text-slate-700">Receipt #NNS/REC/4491</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-bold">Term I Registration fee • M-Pesa pay</p>
                    </div>
                    <button 
                      onClick={() => alert('Receipt PDF download simulation started.')}
                      className="text-[#002E5D] hover:underline font-extrabold flex items-center space-x-1"
                    >
                      <Download className="h-4 w-4 text-[#FFD700]" />
                      <span>PDF receipt</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ONLINE FEES PAYMENT FORM */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-6 h-fit shadow-sm">
              <h3 className="text-base font-black text-[#002E5D] border-b border-slate-100 pb-3">Pay Fees Online</h3>

              {paySuccess && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-4 rounded-xl text-xs font-bold space-y-1">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    <span>Transaction Confirmed!</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed">Fees record updated successfully. Your accountant and registrar have been notified.</p>
                </div>
              )}

              <form onSubmit={handlePayFees} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Payment Channel</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#002E5D]">
                    <option value="mpesa">M-Pesa Pay (Lipa namba: 5049302)</option>
                    <option value="tigopesa">TigoPesa Pay</option>
                    <option value="airtelmoney">Airtel Money</option>
                    <option value="nmb">NMB Bank Transfer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Amount (TZS)</label>
                  <input 
                    type="number"
                    required
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    placeholder="e.g. 50000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  />
                </div>

                <div className="text-[9px] text-slate-400 bg-slate-50 p-3 rounded-lg leading-relaxed flex items-start space-x-2 border border-slate-100">
                  <ShieldAlert className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span className="font-medium">Payments undergo real-time ledger verification. Receipts are compiled to PDF format upon confirmation.</span>
                </div>

                <button 
                  type="submit" 
                  id="parent_submit_payment_btn"
                  className="w-full bg-[#FFD700] text-[#002E5D] font-extrabold p-3.5 rounded-xl hover:bg-[#ffe033] text-xs transition cursor-pointer shadow-xs"
                >
                  Pay via Mobile Wallet
                </button>
              </form>
            </div>
          </div>
        )}

        {/* 4. AI PARENT ADVISOR / CHATBOT */}
        {activeTab === 'ai-advisor' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-8 max-w-3xl mx-auto shadow-sm">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 bg-[#002E5D]/5 text-[#002E5D] px-3 py-1 rounded-full text-xs font-bold border border-[#002E5D]/10">
                <Sparkles className="h-3.5 w-3.5 text-[#FFD700]" />
                <span>Nuru Njema Parent Advisor</span>
              </div>
              <h3 className="text-2xl font-black text-[#002E5D]">Interactive AI Pupil Support Consultant</h3>
              <p className="text-xs text-slate-500 font-medium">Have questions regarding your child's recent academic results, behavioral focus, or specific subject weaknesses? Consult our Gemini-backed assistant for personalized educational guidelines.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">My Child Support Query</label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    value={parentQuery}
                    onChange={(e) => setParentQuery(e.target.value)}
                    placeholder="e.g. My child got a C in Mathematics, how can I help her solve quadratic equations?"
                    className="flex-grow bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  />
                  <button
                    onClick={handleConsultAiAdvisor}
                    disabled={aiLoading}
                    id="parent_consult_ai_advisor_btn"
                    className="bg-[#FFD700] text-[#002E5D] font-extrabold px-6 py-3 rounded-xl hover:bg-[#ffe033] text-xs shrink-0 flex items-center space-x-2 cursor-pointer disabled:opacity-50 shadow-sm"
                  >
                    <span>{aiLoading ? 'Analyzing...' : 'Ask AI'}</span>
                    <Sparkles className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {aiReply && (
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed space-y-4 text-slate-700 font-medium">
                  <div className="font-extrabold text-[#002E5D] border-b border-slate-200 pb-2 flex items-center space-x-2">
                    <MessageSquare className="h-4.5 w-4.5 text-[#002E5D]" />
                    <span>Gemini Parental Insights</span>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed">{aiReply}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
