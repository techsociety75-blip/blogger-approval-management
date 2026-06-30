import React, { useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { StatCard, Card } from '../components/Card.js';
import { DataTable } from '../components/DataTable.js';
import { LineChart } from '../components/Chart.js';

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
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  input: {
    padding: '10px',
    border: '1px solid #e2e8f0',
    borderRadius: '6px',
    fontSize: '14px'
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

export function FinanceDashboard() {
  const [budget, setBudget] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [cashFlow, setCashFlow] = useState([]);
  const [approvals, setApprovals] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [expenseForm, setExpenseForm] = useState({
    description: '',
    amount: '',
    category: 'Operations'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [budgetData, expensesData, cashFlowData, approvalsData] = await Promise.all([
        api.getBudget(),
        api.getExpenses(),
        api.getCashFlow(),
        api.getPendingApprovals()
      ]);

      setBudget(budgetData);
      setExpenses(expensesData);
      setCashFlow(cashFlowData);
      setApprovals(approvalsData);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveBooking = async (id) => {
    try {
      await api.approveBooking(id);
      fetchData();
    } catch (err) {
      alert('Failed to approve');
    }
  };

  const handleRejectBooking = async (id) => {
    try {
      await api.rejectBooking(id, 'Rejected by Finance');
      fetchData();
    } catch (err) {
      alert('Failed to reject');
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      await api.createExpense({
        ...expenseForm,
        amount: parseFloat(expenseForm.amount),
        date: new Date().toISOString().split('T')[0]
      });
      setExpenseForm({ description: '', amount: '', category: 'Operations' });
      setShowExpenseForm(false);
      fetchData();
    } catch (err) {
      alert('Failed to add expense');
    }
  };

  if (loading) return <div style={styles.container}>Loading...</div>;

  const cashFlowData = (cashFlow || []).map(item => ({
    label: item.month,
    value: item.income
  }));

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        <StatCard icon="💰" label="Total Budget" value={`$${(budget?.totalBudget || 0).toLocaleString()}`} color="#3b82f6" />
        <StatCard icon="💳" label="Total Spent" value={`$${(budget?.totalSpent || 0).toLocaleString()}`} color="#ef4444" />
        <StatCard icon="💵" label="Remaining" value={`$${(budget?.remaining || 0).toLocaleString()}`} color="#10b981" />
        <StatCard icon="📊" label="Utilization" value={`${budget?.utilization || 0}%`} color="#f59e0b" />
      </div>

      {error && <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Cash Flow Trend</h2>
        <LineChart title="Monthly Income" data={cashFlowData} />
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Pending Approvals</h2>
        <Card>
          <div style={{ marginBottom: '20px' }}>
            <h3>Pending Bookings ({approvals?.pendingBookings?.length || 0})</h3>
          </div>
          <DataTable
            columns={[
              { key: 'bloggerName', label: 'Blogger' },
              { key: 'campaignName', label: 'Campaign' },
              { key: 'budget', label: 'Budget', render: (val) => `$${val.toLocaleString()}` },
              { key: 'status', label: 'Status', isBadge: true }
            ]}
            data={approvals?.pendingBookings || []}
            actions={[
              { id: 'approve', label: 'Approve', color: '#10b981', onClick: (row) => handleApproveBooking(row.id) },
              { id: 'reject', label: 'Reject', color: '#ef4444', onClick: (row) => handleRejectBooking(row.id) }
            ]}
          />
        </Card>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Expenses</h2>
        <Card>
          <div style={{ marginBottom: '20px' }}>
            <button
              style={styles.button}
              onClick={() => setShowExpenseForm(!showExpenseForm)}
            >
              {showExpenseForm ? 'Cancel' : '+ Add Expense'}
            </button>

            {showExpenseForm && (
              <form onSubmit={handleAddExpense} style={{ ...styles.form, marginTop: '20px', flexDirection: 'column' }}>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Description"
                  value={expenseForm.description}
                  onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                  required
                />
                <input
                  style={styles.input}
                  type="number"
                  placeholder="Amount"
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                  required
                />
                <select
                  style={styles.input}
                  value={expenseForm.category}
                  onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                >
                  <option>Operations</option>
                  <option>Fashion</option>
                  <option>Technology</option>
                  <option>Beauty</option>
                  <option>Fitness</option>
                  <option>Food</option>
                  <option>Travel</option>
                </select>
                <button type="submit" style={styles.button}>Add Expense</button>
              </form>
            )}
          </div>

          <DataTable
            columns={[
              { key: 'description', label: 'Description' },
              { key: 'amount', label: 'Amount', render: (val) => `$${val.toLocaleString()}` },
              { key: 'category', label: 'Category' },
              { key: 'date', label: 'Date' },
              { key: 'status', label: 'Status', isBadge: true }
            ]}
            data={expenses.slice(0, 10)}
          />
        </Card>
      </div>
    </div>
  );
}
