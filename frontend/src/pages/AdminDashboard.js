import React, { useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { StatCard, Card } from '../components/Card.js';
import { DataTable } from '../components/DataTable.js';
import { BarChart } from '../components/Chart.js';

const styles = {
  container: {
    marginLeft: '250px',
    padding: '30px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px'
  },
  section: {
    marginBottom: '30px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#1e293b'
  }
};

export function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await api.getAdminStats();
        setStats(statsData);

        const usersData = await api.getUsers();
        setUsers(usersData);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div style={styles.container}>Loading...</div>;
  if (error) return <div style={styles.container}><div style={{ color: 'red' }}>{error}</div></div>;

  const usersByRoleData = stats?.usersByRole
    ? Object.entries(stats.usersByRole).map(([role, count]) => ({
        label: role,
        value: count
      }))
    : [];

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        <StatCard icon="👥" label="Total Users" value={stats?.totalUsers || 0} color="#3b82f6" />
        <StatCard icon="📝" label="Total Bloggers" value={stats?.totalBloggers || 0} color="#10b981" />
        <StatCard icon="📅" label="Total Bookings" value={stats?.totalBookings || 0} color="#f59e0b" />
        <StatCard icon="⏳" label="Pending Approvals" value={stats?.pendingBookings || 0} color="#ef4444" />
        <StatCard icon="✅" label="Approved" value={stats?.approvedBookings || 0} color="#06b6d4" />
        <StatCard icon="💰" label="Total Budget" value={`$${(stats?.totalBudget || 0).toLocaleString()}`} color="#8b5cf6" />
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Users by Role</h2>
        <BarChart title="User Distribution" data={usersByRoleData} />
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>User Management</h2>
        <Card>
          <DataTable
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'email', label: 'Email' },
              { key: 'role', label: 'Role' },
              { key: 'createdAt', label: 'Created', render: (val) => new Date(val).toLocaleDateString() }
            ]}
            data={users}
          />
        </Card>
      </div>
    </div>
  );
}
