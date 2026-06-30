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
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px'
  }
};

export function TeamLeaderDashboard() {
  const [bloggers, setBloggers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    bloggerId: '',
    campaignName: '',
    budget: '',
    dueDate: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [bloggersData, bookingsData] = await Promise.all([
        api.getBloggers(),
        api.getBookings()
      ]);

      setBloggers(bloggersData);
      setBookings(bookingsData);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBooking = async (e) => {
    e.preventDefault();
    try {
      await api.createBooking({
        ...bookingForm,
        budget: parseFloat(bookingForm.budget)
      });
      setBookingForm({ bloggerId: '', campaignName: '', budget: '', dueDate: '' });
      setShowBookingForm(false);
      fetchData();
    } catch (err) {
      alert('Failed to create booking');
    }
  };

  if (loading) return <div style={styles.container}>Loading...</div>;

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const approvedBookings = bookings.filter(b => b.status === 'approved');
  const totalBudget = bookings.reduce((sum, b) => sum + b.budget, 0);

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        <StatCard icon="📝" label="Total Bloggers" value={bloggers.length} color="#3b82f6" />
        <StatCard icon="📅" label="Total Bookings" value={bookings.length} color="#10b981" />
        <StatCard icon="⏳" label="Pending Bookings" value={pendingBookings.length} color="#f59e0b" />
        <StatCard icon="✅" label="Approved" value={approvedBookings.length} color="#06b6d4" />
        <StatCard icon="💰" label="Total Budget" value={`$${totalBudget.toLocaleString()}`} color="#8b5cf6" />
      </div>

      {error && <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Blogger Management</h2>
        <Card>
          <DataTable
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'email', label: 'Email' },
              { key: 'category', label: 'Category' },
              { key: 'followers', label: 'Followers', render: (val) => (val || 0).toLocaleString() },
              { key: 'engagement', label: 'Engagement', render: (val) => `${val || 0}%` }
            ]}
            data={bloggers}
          />
        </Card>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Bookings</h2>
        <Card>
          <div style={{ marginBottom: '20px' }}>
            <button
              style={styles.button}
              onClick={() => setShowBookingForm(!showBookingForm)}
            >
              {showBookingForm ? 'Cancel' : '+ Create Booking'}
            </button>

            {showBookingForm && (
              <form onSubmit={handleCreateBooking} style={{ marginTop: '20px' }}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Blogger</label>
                  <select
                    style={styles.input}
                    value={bookingForm.bloggerId}
                    onChange={(e) => setBookingForm({ ...bookingForm, bloggerId: e.target.value })}
                    required
                  >
                    <option value="">Select Blogger</option>
                    {bloggers.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Campaign Name</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={bookingForm.campaignName}
                    onChange={(e) => setBookingForm({ ...bookingForm, campaignName: e.target.value })}
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Budget</label>
                  <input
                    style={styles.input}
                    type="number"
                    value={bookingForm.budget}
                    onChange={(e) => setBookingForm({ ...bookingForm, budget: e.target.value })}
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Due Date</label>
                  <input
                    style={styles.input}
                    type="date"
                    value={bookingForm.dueDate}
                    onChange={(e) => setBookingForm({ ...bookingForm, dueDate: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" style={styles.button}>Create Booking</button>
              </form>
            )}
          </div>

          <DataTable
            columns={[
              { key: 'bloggerName', label: 'Blogger' },
              { key: 'campaignName', label: 'Campaign' },
              { key: 'budget', label: 'Budget', render: (val) => `$${val.toLocaleString()}` },
              { key: 'dueDate', label: 'Due Date' },
              { key: 'status', label: 'Status', isBadge: true }
            ]}
            data={bookings}
          />
        </Card>
      </div>
    </div>
  );
}
