const API_BASE = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api';

export class APIClient {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
      ...(this.token ? { Authorization: `Bearer ${this.token}` } : {})
    };
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
      ...options
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
      const error = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  async register(email, password, name, role) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, role })
    });
  }

  async verify() {
    return this.request('/auth/verify');
  }

  async logout() {
    return this.request('/auth/logout', { method: 'POST' });
  }

  // Bloggers
  async getBloggers(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this.request(`/bloggers?${qs}`);
  }

  async getBlogger(id) {
    return this.request(`/bloggers/${id}`);
  }

  async createBlogger(data) {
    return this.request('/bloggers', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async updateBlogger(id, data) {
    return this.request(`/bloggers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async deleteBlogger(id) {
    return this.request(`/bloggers/${id}`, { method: 'DELETE' });
  }

  async getBloggerStats(id) {
    return this.request(`/bloggers/${id}/stats`);
  }

  // Bookings
  async getBookings(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this.request(`/bookings?${qs}`);
  }

  async getBooking(id) {
    return this.request(`/bookings/${id}`);
  }

  async createBooking(data) {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async updateBooking(id, data) {
    return this.request(`/bookings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async approveBooking(id) {
    return this.request(`/bookings/${id}/approve`, { method: 'POST' });
  }

  async rejectBooking(id, reason) {
    return this.request(`/bookings/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  async deleteBooking(id) {
    return this.request(`/bookings/${id}`, { method: 'DELETE' });
  }

  // Admin
  async getAdminStats() {
    return this.request('/admin/dashboard/stats');
  }

  async getUsers(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this.request(`/admin/users?${qs}`);
  }

  async updateUser(id, data) {
    return this.request(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async deleteUser(id) {
    return this.request(`/admin/users/${id}`, { method: 'DELETE' });
  }

  async getActivityLog() {
    return this.request('/admin/activity-log');
  }

  // Finance
  async getBudget() {
    return this.request('/finance/budget');
  }

  async getBudgetByCategory() {
    return this.request('/finance/budget/category');
  }

  async getExpenses(params = {}) {
    return this.request(`/finance/expenses?${new URLSearchParams(params).toString()}`);
  }

  async createExpense(data) {
    return this.request('/finance/expenses', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async approveExpense(id) {
    return this.request(`/finance/expenses/${id}/approve`, { method: 'POST' });
  }

  async rejectExpense(id) {
    return this.request(`/finance/expenses/${id}/reject`, { method: 'POST' });
  }

  async deleteExpense(id) {
    return this.request(`/finance/expenses/${id}`, { method: 'DELETE' });
  }

  async getCashFlow() {
    return this.request('/finance/cash-flow');
  }

  async getPendingApprovals() {
    return this.request('/finance/pending-approvals');
  }

  // Reports
  async getSpendingReport(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this.request(`/reports/spending?${qs}`);
  }

  async getAnalytics() {
    return this.request('/reports/analytics');
  }

  async getPerformanceReport() {
    return this.request('/reports/performance');
  }

  async getMonthlySummary() {
    return this.request('/reports/monthly-summary');
  }

  // Applications
  async getApplications(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this.request(`/applications?${qs}`);
  }

  async submitApplication(data) {
    return this.request('/applications', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async approveApplication(id) {
    return this.request(`/applications/${id}/approve`, { method: 'POST' });
  }

  async rejectApplication(id, reason) {
    return this.request(`/applications/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }
}

export const api = new APIClient();
