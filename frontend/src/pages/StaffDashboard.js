import React, { useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { StatCard, Card } from '../components/Card.js';
import { DataTable } from '../components/DataTable.js';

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
  },
  taskCard: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '15px'
  },
  taskTitle: {
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: '5px'
  },
  taskMeta: {
    fontSize: '12px',
    color: '#64748b'
  },
  button: {
    padding: '8px 16px',
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    marginTop: '10px'
  },
  formGroup: {
    marginBottom: '15px'
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: '500',
    fontSize: '14px'
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #e2e8f0',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box'
  }
};

export function StaffDashboard() {
  const [applications, setApplications] = useState([]);
  const [performance, setPerformance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const [appForm, setAppForm] = useState({
    title: '',
    description: '',
    category: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appData, perfData] = await Promise.all([
        api.getApplications(),
        api.getPerformanceReport().catch(() => null)
      ]);

      setApplications(appData);
      setPerformance(perfData);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    try {
      await api.submitApplication(appForm);
      setAppForm({ title: '', description: '', category: '' });
      setShowApplicationForm(false);
      fetchData();
    } catch (err) {
      alert('Failed to submit application');
    }
  };

  if (loading) return <div style={styles.container}>Loading...</div>;

  const myApplications = applications.filter(a => a.applicantId);
  const pendingApps = myApplications.filter(a => a.status === 'pending');

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        <StatCard icon="📋" label="My Applications" value={myApplications.length} color="#3b82f6" />
        <StatCard icon="⏳" label="Pending" value={pendingApps.length} color="#f59e0b" />
        <StatCard icon="✅" label="Approved" value={myApplications.filter(a => a.status === 'approved').length} color="#10b981" />
      </div>

      {error && <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>My Tasks & Assignments</h2>
        <Card>
          <div style={{ marginBottom: '20px' }}>
            <button
              style={styles.button}
              onClick={() => setShowApplicationForm(!showApplicationForm)}
            >
              {showApplicationForm ? 'Cancel' : '+ Submit Application'}
            </button>

            {showApplicationForm && (
              <form onSubmit={handleSubmitApplication} style={{ marginTop: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Title</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={appForm.title}
                    onChange={(e) => setAppForm({ ...appForm, title: e.target.value })}
                    placeholder="Application title"
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Description</label>
                  <textarea
                    style={{ ...styles.input, minHeight: '100px', fontFamily: 'inherit' }}
                    value={appForm.description}
                    onChange={(e) => setAppForm({ ...appForm, description: e.target.value })}
                    placeholder="Detailed description"
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Category</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={appForm.category}
                    onChange={(e) => setAppForm({ ...appForm, category: e.target.value })}
                    placeholder="Category"
                    required
                  />
                </div>

                <button type="submit" style={styles.button}>Submit Application</button>
              </form>
            )}
          </div>

          {myApplications.length > 0 ? (
            myApplications.map(app => (
              <div key={app.id} style={styles.taskCard}>
                <div style={styles.taskTitle}>{app.title}</div>
                <div style={styles.taskMeta}>Category: {app.category}</div>
                <div style={styles.taskMeta}>Status: <strong>{app.status}</strong></div>
                <div style={{ fontSize: '13px', color: '#475569', marginTop: '8px' }}>
                  {app.description}
                </div>
              </div>
            ))
          ) : (
            <p>No applications yet</p>
          )}
        </Card>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Performance Metrics</h2>
        <Card>
          {performance && performance.length > 0 ? (
            <DataTable
              columns={[
                { key: 'name', label: 'Blogger' },
                { key: 'followers', label: 'Followers', render: (val) => (val || 0).toLocaleString() },
                { key: 'engagement', label: 'Engagement', render: (val) => `${val || 0}%` },
                { key: 'totalBookings', label: 'Bookings' },
                { key: 'completionRate', label: 'Completion Rate', render: (val) => `${val || 0}%` }
              ]}
              data={performance.slice(0, 5)}
            />
          ) : (
            <p>No performance data available</p>
          )}
        </Card>
      </div>
    </div>
  );
}
