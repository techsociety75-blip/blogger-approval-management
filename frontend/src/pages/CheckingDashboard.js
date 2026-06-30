import React, { useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { Card } from '../components/Card.js';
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
  checklist: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  checklistItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    border: '1px solid #e2e8f0'
  },
  checkbox: {
    width: '20px',
    height: '20px',
    marginRight: '15px',
    cursor: 'pointer'
  },
  checklistLabel: {
    flex: 1,
    fontSize: '14px',
    color: '#1e293b'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  approveBtn: {
    backgroundColor: '#10b981'
  },
  rejectBtn: {
    backgroundColor: '#ef4444'
  }
};

export function CheckingDashboard() {
  const [bookings, setBookings] = useState([]);
  const [checklist, setChecklist] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const bookingsData = await api.getBookings({ status: 'approved' });
      setBookings(bookingsData);

      const newChecklist = {};
      bookingsData.forEach(b => {
        newChecklist[b.id] = {
          contentReview: false,
          brandAlignment: false,
          qualityCheck: false,
          deliverables: false
        };
      });
      setChecklist(newChecklist);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleChecklistChange = (bookingId, item) => {
    setChecklist(prev => ({
      ...prev,
      [bookingId]: {
        ...prev[bookingId],
        [item]: !prev[bookingId][item]
      }
    }));
  };

  const allChecked = (bookingId) => {
    const items = checklist[bookingId] || {};
    return Object.values(items).every(v => v === true);
  };

  const handleApprove = (bookingId) => {
    if (allChecked(bookingId)) {
      alert('Booking approved!');
    } else {
      alert('Please complete all checklist items before approving');
    }
  };

  if (loading) return <div style={styles.container}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>QA Verification Queue</h2>
        <Card>
          {bookings.length === 0 ? (
            <p>No approved bookings to verify</p>
          ) : (
            bookings.map(booking => (
              <div key={booking.id} style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0' }}>
                <h3 style={{ marginBottom: '15px', color: '#1e293b' }}>
                  {booking.bloggerName} - {booking.campaignName}
                </h3>

                <div style={styles.checklist}>
                  <div style={styles.checklistItem}>
                    <input
                      type="checkbox"
                      style={styles.checkbox}
                      checked={checklist[booking.id]?.contentReview || false}
                      onChange={() => handleChecklistChange(booking.id, 'contentReview')}
                    />
                    <span style={styles.checklistLabel}>✓ Content Review Complete</span>
                  </div>

                  <div style={styles.checklistItem}>
                    <input
                      type="checkbox"
                      style={styles.checkbox}
                      checked={checklist[booking.id]?.brandAlignment || false}
                      onChange={() => handleChecklistChange(booking.id, 'brandAlignment')}
                    />
                    <span style={styles.checklistLabel}>✓ Brand Alignment Verified</span>
                  </div>

                  <div style={styles.checklistItem}>
                    <input
                      type="checkbox"
                      style={styles.checkbox}
                      checked={checklist[booking.id]?.qualityCheck || false}
                      onChange={() => handleChecklistChange(booking.id, 'qualityCheck')}
                    />
                    <span style={styles.checklistLabel}>✓ Quality Check Passed</span>
                  </div>

                  <div style={styles.checklistItem}>
                    <input
                      type="checkbox"
                      style={styles.checkbox}
                      checked={checklist[booking.id]?.deliverables || false}
                      onChange={() => handleChecklistChange(booking.id, 'deliverables')}
                    />
                    <span style={styles.checklistLabel}>✓ All Deliverables Provided</span>
                  </div>
                </div>

                <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                  <button
                    style={{ ...styles.button, ...styles.approveBtn }}
                    onClick={() => handleApprove(booking.id)}
                  >
                    Approve
                  </button>
                  <button
                    style={{ ...styles.button, ...styles.rejectBtn }}
                    onClick={() => alert('Rejection reason recorded')}
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </Card>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Verifications</h2>
        <Card>
          <DataTable
            columns={[
              { key: 'bloggerName', label: 'Blogger' },
              { key: 'campaignName', label: 'Campaign' },
              { key: 'status', label: 'Status', isBadge: true },
              { key: 'dueDate', label: 'Due Date' }
            ]}
            data={bookings.slice(0, 5)}
          />
        </Card>
      </div>
    </div>
  );
}
