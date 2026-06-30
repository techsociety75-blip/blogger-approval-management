import React from 'react';
import { useAuth } from '../context/AuthContext.js';

const styles = {
  sidebar: {
    width: '250px',
    backgroundColor: '#1e293b',
    color: '#fff',
    minHeight: '100vh',
    padding: '20px',
    position: 'fixed',
    left: 0,
    top: 0,
    overflowY: 'auto'
  },
  logo: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid rgba(255,255,255,0.1)'
  },
  roleTag: {
    display: 'inline-block',
    backgroundColor: '#3b82f6',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    marginTop: '5px'
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  navItem: {
    padding: '12px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    textDecoration: 'none',
    color: '#e2e8f0',
    display: 'block'
  },
  navItemHover: {
    backgroundColor: '#334155'
  },
  navItemActive: {
    backgroundColor: '#3b82f6',
    color: '#fff'
  }
};

export function Sidebar({ currentPage, onNavigate }) {
  const { user } = useAuth();

  const getMenuItems = () => {
    if (!user) return [];

    const baseItems = [];

    switch (user.role) {
      case 'Admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: '📊' },
          { id: 'users', label: 'User Management', icon: '👥' },
          { id: 'bloggers', label: 'Bloggers', icon: '📝' },
          { id: 'bookings', label: 'Bookings', icon: '📅' },
          { id: 'applications', label: 'Applications', icon: '📋' },
          { id: 'finance', label: 'Finance', icon: '💰' },
          { id: 'reports', label: 'Reports', icon: '📈' }
        ];
      case 'Finance':
        return [
          { id: 'dashboard', label: 'Budget Overview', icon: '💰' },
          { id: 'expenses', label: 'Expenses', icon: '💳' },
          { id: 'approvals', label: 'Approvals', icon: '✅' },
          { id: 'reports', label: 'Reports', icon: '📈' }
        ];
      case 'Team Leader':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: '📊' },
          { id: 'bloggers', label: 'Bloggers', icon: '📝' },
          { id: 'bookings', label: 'Bookings', icon: '📅' },
          { id: 'applications', label: 'Applications', icon: '📋' }
        ];
      case 'Checking':
        return [
          { id: 'dashboard', label: 'QA Dashboard', icon: '✓' },
          { id: 'verification', label: 'Verification Queue', icon: '📋' },
          { id: 'checklist', label: 'Checklist', icon: '✓' }
        ];
      case 'Staff':
        return [
          { id: 'dashboard', label: 'My Tasks', icon: '✓' },
          { id: 'assignments', label: 'Assignments', icon: '📋' },
          { id: 'performance', label: 'Performance', icon: '📈' }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        🎬 Blogger Manager
        <div style={styles.roleTag}>{user?.role}</div>
      </div>
      <nav style={styles.nav}>
        {menuItems.map(item => (
          <a
            key={item.id}
            style={{
              ...styles.navItem,
              ...(currentPage === item.id ? styles.navItemActive : {})
            }}
            onMouseEnter={(e) => !currentPage.includes(item.id) && (e.target.style.backgroundColor = '#334155')}
            onMouseLeave={(e) => !currentPage.includes(item.id) && (e.target.style.backgroundColor = 'transparent')}
            onClick={() => onNavigate(item.id)}
          >
            <span style={{ marginRight: '10px' }}>{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
