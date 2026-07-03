import React, { useState } from 'react';
import PublicWebsite from './components/PublicWebsite';
import PortalLogin from './components/PortalLogin';
import PortalStudent from './components/PortalStudent';
import PortalParent from './components/PortalParent';
import PortalTeacher from './components/PortalTeacher';
import PortalAdmin from './components/PortalAdmin';

type ViewState = 'web' | 'login' | 'portal';

export default function App() {
  const [view, setView] = useState<ViewState>('web');
  const [userRole, setUserRole] = useState<'Admin' | 'Teacher' | 'Student' | 'Parent' | 'Accountant'>('Student');
  const [userId, setUserId] = useState('NNS/2026/001');

  const handleLoginSuccess = (role: 'Admin' | 'Teacher' | 'Student' | 'Parent' | 'Accountant', id: string) => {
    setUserRole(role);
    setUserId(id);
    setView('portal');
  };

  const handleLogout = () => {
    setView('login');
  };

  return (
    <div className="w-full min-h-screen font-sans antialiased text-slate-800 bg-slate-50">
      {view === 'web' && (
        <PublicWebsite onNavigateToPortal={() => setView('login')} />
      )}

      {view === 'login' && (
        <PortalLogin onLogin={handleLoginSuccess} onBackToWeb={() => setView('web')} />
      )}

      {view === 'portal' && (
        <>
          {userRole === 'Student' && (
            <PortalStudent userId={userId} onLogout={handleLogout} />
          )}
          {userRole === 'Parent' && (
            <PortalParent userId={userId} onLogout={handleLogout} />
          )}
          {userRole === 'Teacher' && (
            <PortalTeacher userId={userId} onLogout={handleLogout} />
          )}
          {(userRole === 'Admin' || userRole === 'Accountant') && (
            <PortalAdmin userId={userId} role={userRole} onLogout={handleLogout} />
          )}
        </>
      )}
    </div>
  );
}
