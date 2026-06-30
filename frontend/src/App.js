import React, { useState } from 'react';
import { useAuth } from './context/AuthContext.js';
import { Login } from './pages/Login.js';
import { AdminDashboard } from './pages/AdminDashboard.js';
import { FinanceDashboard } from './pages/FinanceDashboard.js';
import { TeamLeaderDashboard } from './pages/TeamLeaderDashboard.js';
import { CheckingDashboard } from './pages/CheckingDashboard.js';
import { StaffDashboard } from './pages/StaffDashboard.js';
import { Sidebar } from './components/Sidebar.js';
import { Header } from './components/Header.js';

const styles = {
  container: {
    display: 'flex'
  },
  content: {
    flex: 1
  }
};

export function App() {
  const { user, loading, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f7fa'
      }}>
        <div style={{ fontSize: '18px', color: '#64748b' }}>Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'Admin':
        return <AdminDashboard />;
      case 'Finance':
        return <FinanceDashboard />;
      case 'Team Leader':
        return <TeamLeaderDashboard />;
      case 'Checking':
        return <CheckingDashboard />;
      case 'Staff':
        return <StaffDashboard />;
      default:
        return <StaffDashboard />;
    }
  };

  const getPageTitle = () => {
    const titles = {
      dashboard: 'Dashboard',
      users: 'User Management',
      bloggers: 'Blogger Management',
      bookings: 'Bookings',
      applications: 'Applications',
      finance: 'Finance',
      reports: 'Reports',
      expenses: 'Expenses',
      approvals: 'Approvals',
      verification: 'Verification Queue',
      checklist: 'QA Checklist',
      assignments: 'Assignments',
      performance: 'Performance Metrics'
    };
    return titles[currentPage] || 'Dashboard';
  };

  return (
    <div style={styles.container}>
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div style={styles.content}>
        <Header title={getPageTitle()} onLogout={logout} />
        {renderDashboard()}
      </div>
    </div>
  );
}
