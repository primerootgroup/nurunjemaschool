import React, { useState, useEffect } from 'react';
import { Shield, BookOpen, Users, User, Calendar, CreditCard, Sparkles, LogOut, CheckCircle, Search, Trash2, Plus, Bus, Building, Book, MessageSquare, Briefcase, FileText } from 'lucide-react';
import { MockDatabase, getLevelForClass } from '../lib/mockDb';
import { Student, Staff, Application, Book as LibraryBook, Room as HostelRoom, Route as BusRoute } from '../types';

interface PortalAdminProps {
  userId: string;
  role: 'Admin' | 'Accountant';
  onLogout: () => void;
}

export default function PortalAdmin({ userId, role, onLogout }: PortalAdminProps) {
  const [students, setStudents] = useState<Student[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [books, setBooks] = useState<LibraryBook[]>([]);
  const [hostels, setHostels] = useState<HostelRoom[]>([]);
  const [routes, setRoutes] = useState<BusRoute[]>([]);

  // Tab control
  const [activeTab, setActiveTab] = useState<'stats' | 'applications' | 'students' | 'staff' | 'facilities' | 'accounting'>('stats');
  const [facilityTab, setFacilityTab] = useState<'library' | 'hostel' | 'transport'>('library');

  // Search/Filters
  const [studentSearch, setStudentSearch] = useState('');
  const [staffSearch, setStaffSearch] = useState('');
  const [bookSearch, setBookSearch] = useState('');

  // Add Student state
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentClass, setNewStudentClass] = useState('Standard I');
  const [newStudentParent, setNewStudentParent] = useState('');
  const [newStudentPhone, setNewStudentPhone] = useState('');
  const [addSuccess, setAddSuccess] = useState('');

  // Add Book state
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookAuthor, setNewBookAuthor] = useState('');
  const [newBookCopies, setNewBookCopies] = useState('5');

  useEffect(() => {
    // Load data from mock database
    setStudents(MockDatabase.getStudents());
    setStaff(MockDatabase.getStaff());
    setApplications(MockDatabase.getApplications());
    setBooks(MockDatabase.getLibrary());
    setHostels(MockDatabase.getRooms());
    setRoutes(MockDatabase.getRoutes());

    // Accountant defaults directly to the accounting tab
    if (role === 'Accountant') {
      setActiveTab('accounting');
    }
  }, [role]);

  // Handle Application Approval
  const handleApproveApp = (appId: string) => {
    const apps = MockDatabase.getApplications();
    const app = apps.find(a => a.id === appId);
    if (!app) return;

    // 1. Create student account
    const newStudentId = `NNS/2026/${Math.floor(100 + Math.random() * 900)}`;
    const newStudent: Student = {
      id: newStudentId,
      name: app.studentName,
      parentName: app.parentName,
      phone: app.phone,
      email: app.email,
      gender: app.gender,
      dob: app.dob,
      level: getLevelForClass(app.classApplying),
      currentClass: app.classApplying,
      stream: 'A',
      status: 'Day',
      attendanceRate: 100,
      feesTotal: 1200000,
      feesPaid: 0,
      boardingFee: 0,
      transportFee: 0,
      mealFee: 0,
      disciplineScore: 100,
      disciplineRecords: [],
      teacherComments: 'Welcome to Nuru Njema Schools! Looking forward to term performance.'
    };

    // Update students state & database
    const updatedStudents = [newStudent, ...students];
    MockDatabase.saveStudents(updatedStudents);
    setStudents(updatedStudents);

    // 2. Mark application approved
    const updatedApps = apps.map(a => {
      if (a.id === appId) {
        return { ...a, status: 'Approved' as const };
      }
      return a;
    });
    MockDatabase.saveApplications(updatedApps);
    setApplications(updatedApps);

    alert(`Successfully approved registration! New student record created with Admission Number: ${newStudentId}`);
  };

  const handleDeclineApp = (appId: string) => {
    const apps = MockDatabase.getApplications();
    const updatedApps = apps.map(a => {
      if (a.id === appId) {
        return { ...a, status: 'Rejected' as const };
      }
      return a;
    });
    MockDatabase.saveApplications(updatedApps);
    setApplications(updatedApps);
  };

  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newStudentParent.trim()) return;

    const newStudentId = `NNS/2026/${Math.floor(100 + Math.random() * 900)}`;
    const newStu: Student = {
      id: newStudentId,
      name: newStudentName,
      parentName: newStudentParent,
      phone: newStudentPhone || '+255 712 000 000',
      email: 'parent@nurunjema.com',
      gender: 'Male',
      dob: '2015-05-12',
      level: getLevelForClass(newStudentClass),
      currentClass: newStudentClass,
      stream: 'A',
      status: 'Day',
      attendanceRate: 100,
      feesTotal: 1200000,
      feesPaid: 0,
      boardingFee: 0,
      transportFee: 0,
      mealFee: 0,
      disciplineScore: 100,
      disciplineRecords: [],
      teacherComments: 'New admission.'
    };

    const updated = [newStu, ...students];
    MockDatabase.saveStudents(updated);
    setStudents(updated);

    setAddSuccess(`Student added successfully with ID: ${newStudentId}`);
    setNewStudentName('');
    setNewStudentParent('');
    setNewStudentPhone('');
    setTimeout(() => setAddSuccess(''), 4000);
  };

  const handleAddBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookTitle.trim() || !newBookAuthor.trim()) return;

    const newBk: LibraryBook = {
      id: `BK${Math.floor(100 + Math.random() * 900)}`,
      title: newBookTitle,
      author: newBookAuthor,
      isbn: 'N/A',
      category: 'Books',
      totalCopies: parseInt(newBookCopies) || 5,
      availableCopies: parseInt(newBookCopies) || 5
    };

    const updated = [newBk, ...books];
    MockDatabase.saveLibrary(updated);
    setBooks(updated);

    setNewBookTitle('');
    setNewBookAuthor('');
    setNewBookCopies('5');
    alert('New textbook added successfully into library inventory!');
  };

  // Pre-calculate finance stats
  const totalFeesInvoiced = students.reduce((acc, s) => acc + s.feesTotal, 0);
  const totalFeesCollected = students.reduce((acc, s) => acc + s.feesPaid, 0);
  const totalFeesOutstanding = totalFeesInvoiced - totalFeesCollected;
  const collectedPercentage = totalFeesInvoiced > 0 ? ((totalFeesCollected / totalFeesInvoiced) * 100).toFixed(1) : '0';

  const totalPayrollEst = staff.reduce((acc, st) => acc + st.salary, 0);

  // Filters
  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(studentSearch.toLowerCase()) || s.id.toLowerCase().includes(studentSearch.toLowerCase()));
  const filteredStaff = staff.filter(s => s.name.toLowerCase().includes(staffSearch.toLowerCase()) || s.id.toLowerCase().includes(staffSearch.toLowerCase()));
  const filteredBooks = books.filter(b => b.title.toLowerCase().includes(bookSearch.toLowerCase()) || b.author.toLowerCase().includes(bookSearch.toLowerCase()));

  const pendingAppsCount = applications.filter(a => a.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row font-sans">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-[#002E5D] border-r border-[#002E5D]/10 flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-8">
          <div className="flex items-center space-x-3 pb-6 border-b border-white/10">
            <img src="/input_file_6.png" alt="Crest Logo" className="h-10 w-auto rounded" referrerPolicy="no-referrer" />
            <div>
              <p className="font-extrabold text-sm text-white tracking-wider">NURU NJEMA</p>
              <p className="text-[10px] text-[#FFD700] font-bold uppercase tracking-widest">{role} Portal</p>
            </div>
          </div>

          <nav className="space-y-1">
            {role === 'Admin' && (
              <>
                <button
                  onClick={() => setActiveTab('stats')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'stats' ? 'bg-white/10 text-white border-l-4 border-[#FFD700]' : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Shield className="h-4 w-4 text-[#FFD700]" />
                  <span>Executive Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('applications')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'applications' ? 'bg-white/10 text-white border-l-4 border-[#FFD700]' : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="h-4 w-4 text-[#FFD700]" />
                    <span>Admissions Desk</span>
                  </div>
                  {pendingAppsCount > 0 && (
                    <span className="h-5 w-5 bg-red-500 text-white font-black text-[9px] flex items-center justify-center rounded-full animate-pulse">
                      {pendingAppsCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('students')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'students' ? 'bg-white/10 text-white border-l-4 border-[#FFD700]' : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Users className="h-4 w-4 text-[#FFD700]" />
                  <span>Student Profiles</span>
                </button>

                <button
                  onClick={() => setActiveTab('staff')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'staff' ? 'bg-white/10 text-white border-l-4 border-[#FFD700]' : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <User className="h-4 w-4 text-[#FFD700]" />
                  <span>HR & Staff Registry</span>
                </button>

                <button
                  onClick={() => setActiveTab('facilities')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'facilities' ? 'bg-white/10 text-white border-l-4 border-[#FFD700]' : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <BookOpen className="h-4 w-4 text-[#FFD700]" />
                  <span>School Facilities</span>
                </button>
              </>
            )}

            <button
              onClick={() => setActiveTab('accounting')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'accounting' ? 'bg-white/10 text-white border-l-4 border-[#FFD700]' : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <CreditCard className="h-4 w-4 text-[#FFD700]" />
              <span>Financial Center</span>
            </button>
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
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-200 p-6 rounded-2xl gap-4 shadow-sm text-slate-800">
          <div>
            <h2 className="text-xl font-black text-[#002E5D]">NNS Administrative Suite</h2>
            <p className="text-xs text-slate-500 mt-0.5">Authorized console logged as: <span className="text-[#002E5D] font-bold bg-[#002E5D]/5 border border-[#002E5D]/10 px-2 py-0.5 rounded text-xs">{role} ({userId})</span></p>
          </div>
          <div className="flex items-center space-x-3 text-xs shrink-0">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-extrabold text-slate-500">Database Synchronization Live</span>
          </div>
        </div>

        {/* 1. EXECUTIVE STATISTICS TAB */}
        {activeTab === 'stats' && (
          <div className="space-y-8 text-slate-800">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Total Enrollment</span>
                <span className="text-2xl font-black text-[#002E5D] block mt-1">{students.length} Pupils</span>
              </div>
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Staff Members</span>
                <span className="text-2xl font-black text-[#002E5D] block mt-1">{staff.length} Faculty</span>
              </div>
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Pending Admissions</span>
                <span className="text-2xl font-black text-[#FFD700] block mt-1">{pendingAppsCount} Requests</span>
              </div>
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Total Collected Fees</span>
                <span className="text-2xl font-black text-emerald-600 block mt-1">{collectedPercentage}%</span>
              </div>
            </div>

            {/* QUICK ALERTS: SHOW APPLICATION SUBMITTED ALERT */}
            {pendingAppsCount > 0 && (
              <div className="bg-[#FFD700]/10 border-2 border-dashed border-[#FFD700]/40 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-slate-800">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-[#002E5D] text-sm flex items-center space-x-2">
                    <Sparkles className="h-4.5 w-4.5 text-[#002E5D]" />
                    <span>Live Online Applications Waiting Review</span>
                  </h4>
                  <p className="text-xs text-slate-600 font-medium">You have {pendingAppsCount} pending student application(s) submitted via the public homepage form.</p>
                </div>
                <button
                  onClick={() => setActiveTab('applications')}
                  className="bg-[#FFD700] text-[#002E5D] font-extrabold text-xs px-4 py-2.5 rounded-xl hover:bg-[#ffe033] cursor-pointer shadow-sm"
                >
                  Review Desk
                </button>
              </div>
            )}
          </div>
        )}

        {/* 2. ADMISSIONS / APPLICATIONS REVIEW DESK */}
        {activeTab === 'applications' && (
          <div className="space-y-6 text-slate-800">
            <div>
              <h3 className="text-base font-black text-[#002E5D]">Online Admissions Review Desk</h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">Approve or deny submitted admissions requests. Approved profiles generate student accounts in real time.</p>
            </div>

            <div className="space-y-4">
              {applications.map((app, i) => (
                <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-6 shadow-sm">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <span className="bg-[#002E5D]/5 text-[#002E5D] border border-[#002E5D]/10 text-xs px-2.5 py-1 rounded-full font-bold uppercase">{app.classApplying}</span>
                      <span className="text-[10px] text-slate-400 font-bold">Applied: {app.dateApplied}</span>
                    </div>
                    <div>
                      <h4 className="font-black text-[#002E5D] text-base">{app.studentName} ({app.gender})</h4>
                      <p className="text-xs text-slate-600 mt-1 font-medium">Parent: {app.parentName} • Phone: {app.phone} • Email: {app.email}</p>
                      <p className="text-[11px] text-slate-400 font-bold mt-0.5">Address: {app.address}</p>
                    </div>
                  </div>

                  <div className="shrink-0 flex space-x-2">
                    {app.status === 'Pending' ? (
                      <>
                        <button 
                          onClick={() => handleApproveApp(app.id)}
                          id={`approve_app_btn_${app.id}`}
                          className="bg-[#002E5D] hover:bg-[#002E5D]/90 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-sm"
                        >
                          Approve Registration
                        </button>
                        <button 
                          onClick={() => handleDeclineApp(app.id)}
                          className="bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                        >
                          Decline
                        </button>
                      </>
                    ) : (
                      <span className={`inline-flex items-center space-x-1.5 font-bold text-xs px-3 py-1.5 rounded-lg border ${
                        app.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
                      }`}>
                        <CheckCircle className="h-4 w-4" />
                        <span>{app.status}</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {applications.length === 0 && (
                <div className="text-center py-12 text-slate-400 text-sm font-bold">No applications recorded in the database.</div>
              )}
            </div>
          </div>
        )}

        {/* 3. STUDENT PROFILES CRUD */}
        {activeTab === 'students' && (
          <div className="grid lg:grid-cols-3 gap-8 text-slate-800">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
                <Search className="h-4 w-4 text-slate-400 mr-2 shrink-0" />
                <input 
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search students by admission number or full name..."
                  className="bg-transparent text-xs text-slate-700 font-medium focus:outline-none w-full"
                />
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                        <th className="p-4 text-[9px]">Admission No</th>
                        <th className="p-4 text-[9px]">Name</th>
                        <th className="p-4 text-[9px]">Class</th>
                        <th className="p-4 text-[9px]">Parent</th>
                        <th className="p-4 text-[9px]">Phone</th>
                        <th className="p-4 text-[9px] text-center">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {filteredStudents.map((stu, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-4 font-bold text-[#002E5D]">{stu.id}</td>
                          <td className="p-4 font-black text-slate-800">{stu.name}</td>
                          <td className="p-4 text-slate-500 font-bold">{stu.currentClass}</td>
                          <td className="p-4 text-slate-500 font-bold">{stu.parentName}</td>
                          <td className="p-4 text-slate-500 font-bold">{stu.parentPhone}</td>
                          <td className="p-4 text-center">
                            <button 
                              onClick={() => {
                                const yes = confirm(`Remove ${stu.name} record from database?`);
                                if (yes) {
                                  const updated = students.filter(s => s.id !== stu.id);
                                  MockDatabase.saveStudents(updated);
                                  setStudents(updated);
                                }
                              }}
                              className="text-red-500 hover:text-red-700 shrink-0 cursor-pointer"
                            >
                              <Trash2 className="h-4.5 w-4.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ADD STUDENT SIDEBAR */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-6 h-fit shadow-sm">
              <h3 className="text-base font-black text-[#002E5D] border-b border-slate-100 pb-3">Admit New Scholar</h3>

              {addSuccess && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-4 rounded-xl text-xs font-bold">
                  {addSuccess}
                </div>
              )}

              <form onSubmit={handleAddStudentSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Student Name</label>
                  <input 
                    type="text"
                    required
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="e.g. Kelvin Bakari"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Admitting Standard</label>
                  <select 
                    value={newStudentClass}
                    onChange={(e) => setNewStudentClass(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  >
                    <option value="Baby Class">Baby Class (Nursery)</option>
                    <option value="Middle Class">Middle Class (Nursery)</option>
                    <option value="Pre Unit">Pre Unit (Nursery)</option>
                    <option value="Standard I">Standard I (Primary)</option>
                    <option value="Standard VI">Standard VI (Primary)</option>
                    <option value="Form I">Form I (Secondary)</option>
                    <option value="Form III">Form III (Secondary)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Parent Name</label>
                  <input 
                    type="text"
                    required
                    value={newStudentParent}
                    onChange={(e) => setNewStudentParent(e.target.value)}
                    placeholder="e.g. Bakari Juma"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Parent Phone Number</label>
                  <input 
                    type="text"
                    value={newStudentPhone}
                    onChange={(e) => setNewStudentPhone(e.target.value)}
                    placeholder="e.g. +255 712 999 000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                  />
                </div>

                <button 
                  type="submit" 
                  id="admin_add_student_btn"
                  className="w-full bg-[#FFD700] text-[#002E5D] font-extrabold p-3 rounded-xl hover:bg-[#ffe033] text-xs transition cursor-pointer shadow-sm"
                >
                  Create Scholar Account
                </button>
              </form>
            </div>
          </div>
        )}

        {/* 4. STAFF / HR REGISTRY */}
        {activeTab === 'staff' && (
          <div className="space-y-6 text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-base font-black text-[#002E5D]">Nuru Njema Faculty & Staff Registry</h3>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Maintain professional department assignments, salaries, and Class Master status.</p>
              </div>
              <button 
                onClick={() => alert('Add Staff Member simulation!')}
                className="bg-[#002E5D] hover:bg-[#002E5D]/90 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shadow-sm"
              >
                Add Faculty Member
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                      <th className="p-4 text-[9px]">Staff ID</th>
                      <th className="p-4 text-[9px]">Full Name</th>
                      <th className="p-4 text-[9px]">Role / Department</th>
                      <th className="p-4 text-[9px]">Salary Schedule</th>
                      <th className="p-4 text-[9px]">Class Master of</th>
                      <th className="p-4 text-[9px]">Active Phone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {filteredStaff.map((st, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="p-4 font-bold text-[#002E5D]">{st.id}</td>
                        <td className="p-4 font-black text-slate-800">{st.name}</td>
                        <td className="p-4 text-slate-500 font-bold">{st.role} • {st.department}</td>
                        <td className="p-4 text-slate-500 font-bold">{st.salary.toLocaleString()} TZS</td>
                        <td className="p-4 text-[#002E5D] font-black">{st.classMasterOf || 'None'}</td>
                        <td className="p-4 text-slate-500 font-bold">{st.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 5. SCHOOL FACILITIES (LIBRARY, HOSTEL, TRANSPORT) */}
        {activeTab === 'facilities' && (
          <div className="space-y-8 text-slate-800">
            <div className="flex space-x-2 border-b border-slate-200 pb-4 shrink-0">
              {[
                { id: 'library', label: 'Library Textbooks', icon: Book },
                { id: 'hostel', label: 'Hostel Rooms', icon: Building },
                { id: 'transport', label: 'School Bus Routes', icon: Bus },
              ].map(f => {
                const Icon = f.icon;
                const isCurrent = facilityTab === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFacilityTab(f.id as any)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center space-x-2 cursor-pointer border transition ${
                      isCurrent 
                        ? 'bg-[#002E5D] text-white border-[#002E5D] shadow-sm' 
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>

            {/* LIBRARY FACILITY */}
            {facilityTab === 'library' && (
              <div className="grid lg:grid-cols-3 gap-8 animate-fadeIn">
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-center bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
                    <Search className="h-4 w-4 text-slate-400 mr-2 shrink-0" />
                    <input 
                      type="text"
                      value={bookSearch}
                      onChange={(e) => setBookSearch(e.target.value)}
                      placeholder="Search books by title, author, subject..."
                      className="bg-transparent text-xs text-slate-700 font-medium focus:outline-none w-full"
                    />
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                            <th className="p-4 text-[9px]">Book ID</th>
                            <th className="p-4 text-[9px]">Book Title</th>
                            <th className="p-4 text-[9px]">Author</th>
                            <th className="p-4 text-[9px]">Copies Available</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                          {filteredBooks.map((bk, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                              <td className="p-4 font-bold text-[#002E5D]">{bk.id}</td>
                              <td className="p-4 font-black text-slate-800">{bk.title}</td>
                              <td className="p-4 text-slate-500 font-bold">{bk.author}</td>
                              <td className="p-4 text-emerald-600 font-black">{bk.availableCopies} of {bk.totalCopies} copies</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* ADD LIBRARY BOOK */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-6 h-fit shadow-sm">
                  <h3 className="text-base font-black text-[#002E5D] border-b border-slate-100 pb-3">Register Textbook</h3>
                  <form onSubmit={handleAddBookSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Book Title</label>
                      <input 
                        type="text"
                        required
                        value={newBookTitle}
                        onChange={(e) => setNewBookTitle(e.target.value)}
                        placeholder="e.g. Physics for O-level"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Author Name</label>
                      <input 
                        type="text"
                        required
                        value={newBookAuthor}
                        onChange={(e) => setNewBookAuthor(e.target.value)}
                        placeholder="e.g. Dr. Frank Kisila"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Total Stock Copies</label>
                      <input 
                        type="number"
                        value={newBookCopies}
                        onChange={(e) => setNewBookCopies(e.target.value)}
                        placeholder="e.g. 5"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
                      />
                    </div>
                    <button 
                      type="submit" 
                      id="admin_add_book_btn"
                      className="w-full bg-[#FFD700] text-[#002E5D] font-extrabold p-3 rounded-xl hover:bg-[#ffe033] text-xs transition cursor-pointer shadow-sm"
                    >
                      Inventory Entry
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* HOSTELS DIVISION */}
            {facilityTab === 'hostel' && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm animate-fadeIn">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                        <th className="p-4 text-[9px]">Hostel Name</th>
                        <th className="p-4 text-[9px]">Gender Wing</th>
                        <th className="p-4 text-[9px]">Total Rooms</th>
                        <th className="p-4 text-[9px]">Beds Count</th>
                        <th className="p-4 text-[9px]">Registered Occupants</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {hostels.map((h, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-4 font-bold text-[#002E5D]">{h.id}</td>
                          <td className="p-4 text-slate-500 font-bold">{h.genderWing}</td>
                          <td className="p-4 text-slate-500 font-bold">8 Rooms</td>
                          <td className="p-4 text-slate-500 font-bold">32 Beds</td>
                          <td className="p-4 text-[#002E5D] font-black">{h.occupiedBeds} of {h.totalBeds} Occupied</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TRANSPORT DIVISION */}
            {facilityTab === 'transport' && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm animate-fadeIn">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                        <th className="p-4 text-[9px]">Route Name / Coverage</th>
                        <th className="p-4 text-[9px]">Driver Name</th>
                        <th className="p-4 text-[9px]">Assigned Driver Phone</th>
                        <th className="p-4 text-[9px]">Bus Plate Namba</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {routes.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-4 font-bold text-[#002E5D]">{r.routeName}</td>
                          <td className="p-4 text-slate-500 font-bold">{r.driverName}</td>
                          <td className="p-4 text-slate-500 font-bold">{r.driverPhone}</td>
                          <td className="p-4 text-emerald-600 font-black">{r.vehicleNo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 6. ACCOUNTANT & BILLING TAB */}
        {activeTab === 'accounting' && (
          <div className="space-y-8 animate-fadeIn text-slate-800">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl shadow-sm">
                <span className="text-emerald-700 text-[10px] font-bold uppercase tracking-wider block">Total Fees Invoiced</span>
                <span className="text-2xl font-black text-[#002E5D] mt-1 block">{totalFeesInvoiced.toLocaleString()} TZS</span>
              </div>
              <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl shadow-sm">
                <span className="text-blue-700 text-[10px] font-bold uppercase tracking-wider block">Fees Collected Cash Reserves</span>
                <span className="text-2xl font-black text-[#002E5D] mt-1 block">{totalFeesCollected.toLocaleString()} TZS</span>
              </div>
              <div className="bg-[#FFD700]/10 border border-[#FFD700]/30 p-6 rounded-2xl col-span-2 lg:col-span-1 shadow-sm">
                <span className="text-[#002E5D] text-[10px] font-bold uppercase tracking-wider block">Outstanding Tuition Arrears</span>
                <span className="text-2xl font-black text-[#002E5D] mt-1 block">{totalFeesOutstanding.toLocaleString()} TZS</span>
              </div>
            </div>

            {/* PAYROLL BLOCK */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-3 gap-4">
                <div>
                  <h4 className="font-extrabold text-[#002E5D] text-base">Monthly Faculty Payroll Ledger</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Total estimated monthly bank drafts payout: <span className="text-[#002E5D] font-black">{totalPayrollEst.toLocaleString()} TZS</span> across {staff.length} staff contracts.</p>
                </div>
                <button 
                  onClick={() => alert(`Syllabus Payout Confirmed! Transmitted TZS ${totalPayrollEst.toLocaleString()} successfully to school employee bank drafts.`)}
                  id="accountant_trigger_payroll_btn"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-5 py-3 rounded-xl cursor-pointer shadow-sm shrink-0 transition"
                >
                  Trigger Staff Bank Payroll Payouts
                </button>
              </div>
            </div>

            {/* DETAILED LEDGER */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="p-4 bg-slate-50 border-b border-slate-200">
                <span className="text-xs font-black text-[#002E5D] uppercase tracking-wider">Interactive Tuition Ledgers (Tuition, Medical & Boarding fees)</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                      <th className="p-4 text-[9px]">Adm No</th>
                      <th className="p-4 text-[9px]">Student Name</th>
                      <th className="p-4 text-[9px]">Total Fee</th>
                      <th className="p-4 text-[9px]">Paid to date</th>
                      <th className="p-4 text-[9px]">Pending balance</th>
                      <th className="p-4 text-[9px] text-center">Add payment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {students.map((st, i) => {
                      const balance = st.feesTotal - st.feesPaid;
                      return (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-4 font-bold text-[#002E5D]">{st.id}</td>
                          <td className="p-4 font-black text-slate-800">{st.name}</td>
                          <td className="p-4 text-slate-500 font-bold">{st.feesTotal.toLocaleString()} TZS</td>
                          <td className="p-4 text-emerald-600 font-black">{st.feesPaid.toLocaleString()} TZS</td>
                          <td className={`p-4 font-black ${balance > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                            {balance.toLocaleString()} TZS
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => {
                                const payAmt = prompt(`Record offline/bank draft payment for ${st.name}. Enter Amount (TZS):`, '200000');
                                if (payAmt) {
                                  const amt = parseFloat(payAmt);
                                  if (!isNaN(amt) && amt > 0) {
                                    const updated = students.map(s => {
                                      if (s.id === st.id) {
                                        return { ...s, feesPaid: s.feesPaid + amt };
                                      }
                                      return s;
                                    });
                                    MockDatabase.saveStudents(updated);
                                    setStudents(updated);
                                  }
                                }
                              }}
                              className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#002E5D] px-3 py-1.5 rounded text-[10px] font-bold cursor-pointer transition"
                            >
                              Record Payment
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
