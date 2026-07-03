import React, { useState } from 'react';
import { Shield, BookOpen, Users, User, ArrowLeft, Key, Lock, Sparkles, Building2, HelpCircle } from 'lucide-react';
// @ts-ignore
import crestLogo from '../assets/images/logo.jpg';
// @ts-ignore
import schoolHeroBackground from '../assets/images/school_hero_background_1782971768335.jpg';




interface PortalLoginProps {
  onLogin: (role: 'Admin' | 'Teacher' | 'Student' | 'Parent' | 'Accountant', userId: string) => void;
  onBackToWeb: () => void;
}

export default function PortalLogin({ onLogin, onBackToWeb }: PortalLoginProps) {
  const [selectedRole, setSelectedRole] = useState<'Admin' | 'Teacher' | 'Student' | 'Parent' | 'Accountant'>('Student');
  const [username, setUsername] = useState('NNS/2026/001');
  const [password, setPassword] = useState('password123');
  const [errorMsg, setErrorMsg] = useState('');

  const prefill = (role: 'Admin' | 'Teacher' | 'Student' | 'Parent' | 'Accountant') => {
    setSelectedRole(role);
    setErrorMsg('');
    switch (role) {
      case 'Student':
        setUsername('NNS/2026/001');
        setPassword('password123');
        break;
      case 'Parent':
        setUsername('NNS/2026/001');
        setPassword('parent123');
        break;
      case 'Teacher':
        setUsername('STF/001');
        setPassword('teacher123');
        break;
      case 'Admin':
        setUsername('ADMIN/NN');
        setPassword('admin123');
        break;
      case 'Accountant':
        setUsername('STF/003');
        setPassword('acc123');
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please fill in all security fields.');
      return;
    }
    setErrorMsg('');
    onLogin(selectedRole, username.trim());
  };

  const rolesConfig = [
    { id: 'Student', label: 'Student', desc: 'Syllabus, results, library', icon: BookOpen, bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
    { id: 'Parent', label: 'Parent', desc: 'Fees, attendance, report cards', icon: Users, bg: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' },
    { id: 'Teacher', label: 'Teacher', desc: 'Marks entry, lessons, comments', icon: User, bg: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
    { id: 'Accountant', label: 'Accountant', desc: 'Fees, payroll, invoicing', icon: Key, bg: 'bg-pink-500/10 text-pink-600 border-pink-500/20' },
    { id: 'Admin', label: 'Admin', desc: 'Total statistics, HR, inventory', icon: Shield, bg: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  ];

  return (
    <div
      className="min-h-screen text-slate-800 flex flex-col justify-between font-sans relative"
      style={{
        backgroundImage: `url(${schoolHeroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Decorative gradients / background pattern */}
      <div className="absolute inset-0 bg-[#0B1E36]/70 pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-seablue-50/20 pointer-events-none"></div>
      <div className="absolute top-10 left-10 w-72 h-72 bg-seablue-100/30 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-seablue-200/20 rounded-full filter blur-3xl pointer-events-none"></div>


      {/* TOP HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 flex items-center justify-between border-b border-slate-200 z-10 bg-white shadow-xs">
        <button 
          onClick={onBackToWeb}
          className="flex items-center space-x-2 text-slate-500 hover:text-seablue-600 transition text-sm font-bold cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Public Website</span>
        </button>
          <div className="flex items-center space-x-2">
          <img src={crestLogo} alt="Crest Logo" className="h-10 w-auto rounded border border-slate-200" referrerPolicy="no-referrer" />
          <span className="font-bold text-xs tracking-widest text-[#002E5D] block sm:inline uppercase">NNS Unified Portals</span>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 w-full py-12 grid md:grid-cols-12 gap-8 items-center z-10 flex-grow">
        <div className="md:col-span-5 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-seablue-100/60 border border-seablue-200 text-seablue-800 px-3 py-1 rounded-full text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5 text-seablue-500" />
            <span>Unified Management Console</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-[#002E5D]">Access Your Academic Center</h2>
          <p className="text-slate-600 text-sm leading-relaxed text-white">
            Welcome to the Nuru Njema Schools management engine. Log in with your school-issued ID to interact with your records, fees statements, library cards, or lesson guides.
          </p>

          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Prefill Test Credentials</h4>
            <div className="flex flex-wrap gap-2">
              {rolesConfig.map(r => (
                <button
                  key={r.id}
                  onClick={() => prefill(r.id as any)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg border cursor-pointer transition ${
                    selectedRole === r.id 
                      ? 'bg-seablue-600 text-white border-seablue-600' 
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-7 bg-white border border-slate-200 p-8 rounded-2xl shadow-xl relative">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-xl font-extrabold text-[#002E5D] border-b border-slate-100 pb-4">Secure Portal Login</h3>

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-xs font-bold">
                {errorMsg}
              </div>
            )}

            {/* Role Select Grid */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Select Your Role</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {rolesConfig.map(r => {
                  const Icon = r.icon;
                  const isSelected = selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => prefill(r.id as any)}
                      className={`p-3 rounded-xl border text-left transition duration-200 cursor-pointer ${
                        isSelected 
                          ? 'bg-seablue-600 border-seablue-400 text-white shadow-md' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className={`h-5 w-5 mb-1 ${isSelected ? 'text-seablue-200' : 'text-slate-500'}`} />
                      <p className="font-bold text-xs">{r.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  {selectedRole === 'Teacher' || selectedRole === 'Accountant' ? 'Staff ID' : selectedRole === 'Admin' ? 'Admin Username' : 'Student Admission Number'}
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input 
                    type="text" 
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={selectedRole === 'Admin' ? 'e.g. ADMIN/NN' : 'e.g. NNS/2026/001'}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3.5 pl-11 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-seablue-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">Password</label>
                  <span className="text-[10px] text-seablue-600 hover:underline cursor-pointer font-bold">Reset Credentials?</span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3.5 pl-11 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-seablue-500"
                  />
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-600 bg-slate-100 p-3 rounded-lg flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>Encrypted Session Timeout: 15 mins. Role-based firewall active.</span>
            </div>

            <button 
              type="submit" 
              id="login_submit_btn"
              className="w-full bg-seablue-500 hover:bg-seablue-400 text-white font-black py-4 rounded-xl shadow-lg transition duration-200 cursor-pointer"
            >
              Sign In To Portal
            </button>
          </form>
        </div>
      </div>

      {/* FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 border-t border-slate-200 text-center text-xs text-slate-400 z-10">
        Nuru Njema Schools System Management Engine • Dar es Salaam • © 2026
      </div>
    </div>
  );
}
