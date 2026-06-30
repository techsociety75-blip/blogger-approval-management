import React from 'react';
import { useAuth } from '../context/AuthContext.js';

const styles = {
  header: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #e2e8f0',
    padding: '20px 30px',
    marginLeft: '250px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  title: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#1e293b'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  userInfo: {
    textAlign: 'right'
  },
  userName: {
    fontWeight: '600',
    color: '#1e293b'
  },
  userEmail: {
    fontSize: '12px',
    color: '#64748b'
  },
  logoutBtn: {
    padding: '8px 16px',
    backgroundColor: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  }
};

export function Header({ title, onLogout }) {
  const { user } = useAuth();

  return (
    <div style={styles.header}>
      <h1 style={styles.title}>{title}</h1>
      <div style={styles.userSection}>
        <div style={styles.userInfo}>
          <div style={styles.userName}>{user?.name || user?.email}</div>
          <div style={styles.userEmail}>{user?.email}</div>
        </div>
        <button
          style={styles.logoutBtn}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#dc2626'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#ef4444'}
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
