# Deployment Guide

## Local Development

### Prerequisites
- Node.js 24.x or higher
- npm 10.x or higher

### Setup

1. **Extract the project**
   ```bash
   unzip blogger-complete.zip
   cd blogger-complete
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```

4. **Start the backend server**
   ```bash
   npm start
   ```

   Output:
   ```
   Server running on port 5000
   Demo credentials: admin@example.com / password
   ```

5. **Open in browser**
   ```
   http://localhost:5000
   ```

6. **Login with demo account**
   - Email: `admin@example.com`
   - Password: `password`

## Vercel Deployment (Production)

### Step 1: Prepare GitHub Repository

```bash
# Initialize git
cd blogger-complete
git init
git config user.email "your-email@example.com"
git config user.name "Your Name"

# Add all files
git add .
git commit -m "Initial commit: Complete Blogger Approval System"

# Create a new repository on GitHub
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/blogger-complete.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Select your project name
# Select framework: Node.js
# Accept defaults for other prompts
```

**Option B: Using Vercel Dashboard**

1. Visit https://vercel.com/dashboard
2. Click "New Project"
3. Select "Import Git Repository"
4. Choose your GitHub repository
5. Click "Import"
6. In the project settings:
   - Framework: Node.js
   - Root Directory: ./
7. Add Environment Variables:
   ```
   JWT_SECRET = your_secret_key_here
   NODE_ENV = production
   ```
8. Click "Deploy"

### Step 3: Configure Environment Variables

In Vercel dashboard:
1. Go to Settings → Environment Variables
2. Add:
   ```
   JWT_SECRET=blogger_secret_2024_production
   NODE_ENV=production
   PORT=3000
   ```

### Step 4: Access Your Deployment

After deployment, you'll get a URL like:
```
https://blogger-complete.vercel.app
```

## API Endpoints

All endpoints are relative to the base URL:

**Local**: `http://localhost:5000`
**Production**: `https://your-deployment.vercel.app`

### Authentication
```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout
GET    /api/auth/verify
POST   /api/auth/refresh
```

### Bloggers
```
GET    /api/bloggers
POST   /api/bloggers
GET    /api/bloggers/:id
PUT    /api/bloggers/:id
DELETE /api/bloggers/:id
GET    /api/bloggers/:id/stats
```

### Bookings
```
GET    /api/bookings
POST   /api/bookings
GET    /api/bookings/:id
PUT    /api/bookings/:id
POST   /api/bookings/:id/approve
POST   /api/bookings/:id/reject
DELETE /api/bookings/:id
```

### Finance
```
GET    /api/finance/budget
GET    /api/finance/budget/category
GET    /api/finance/expenses
POST   /api/finance/expenses
POST   /api/finance/expenses/:id/approve
POST   /api/finance/expenses/:id/reject
DELETE /api/finance/expenses/:id
GET    /api/finance/cash-flow
GET    /api/finance/pending-approvals
```

### Admin
```
GET    /api/admin/dashboard/stats
GET    /api/admin/users
PUT    /api/admin/users/:id
DELETE /api/admin/users/:id
GET    /api/admin/activity-log
```

### Reports
```
GET    /api/reports/spending
GET    /api/reports/analytics
GET    /api/reports/performance
GET    /api/reports/monthly-summary
```

### Applications
```
GET    /api/applications
POST   /api/applications
POST   /api/applications/:id/approve
POST   /api/applications/:id/reject
```

## Testing the System

### 1. Admin Dashboard
- Login as `admin@example.com`
- View system statistics
- Manage users and roles
- See activity log

### 2. Finance Dashboard
- Login as `finance@example.com`
- Track budgets and expenses
- Approve/reject bookings
- View cash flow reports

### 3. Team Leader Dashboard
- Login as `teamlead@example.com`
- Manage bloggers
- Create bookings
- Track campaigns

### 4. QA (Checking) Dashboard
- Login as `checker@example.com`
- Review content with checklist
- Approve/reject deliverables

### 5. Staff Dashboard
- Login as `staff@example.com`
- Submit applications
- View assignments
- Track performance

## Database

The system uses JSON file storage located in `/src/data/`:

```
- users.json          # User accounts
- bloggers.json       # Blogger profiles
- bookings.json       # Campaign bookings
- expenses.json       # Financial expenses
- applications.json   # Workflow applications
- budgets.json        # Budget allocations
```

### Backup

To backup your data:
```bash
cp -r src/data/ src/data.backup/
```

### Reset Data

To reset to demo data:
```bash
rm -rf src/data/*.json
npm start  # Restart to re-seed
```

## Monitoring

### Logs

Check server logs in Vercel dashboard:
1. Go to your project
2. Click "Deployments"
3. Select latest deployment
4. Click "Functions" to see logs

### Health Check

```bash
curl https://your-deployment.vercel.app/health
```

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-06-30T14:00:00.000Z"
}
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### CORS Issues

Update `.env`:
```
CORS_ORIGIN=http://your-domain.com
```

### JWT Token Expired

Tokens expire in 24 hours. Use refresh token endpoint:
```bash
POST /api/auth/refresh
Body: { "refreshToken": "your_refresh_token" }
```

### Database Not Persisting

Vercel uses ephemeral storage. For production:
- Consider adding a database (PostgreSQL, MongoDB)
- Or implement S3-based backup/restore

## Performance Optimization

### Frontend
- React 18+ with optimized re-renders
- Component-level code splitting
- CSS-in-JS for styling
- Lazy loading for images

### Backend
- Connection pooling
- Query optimization
- Response compression
- Efficient data structures

### Caching
- Browser caching headers
- API response caching
- User session caching

## Security Best Practices

1. **Change JWT Secret**
   ```
   JWT_SECRET=$(openssl rand -hex 32)
   ```

2. **HTTPS Only**
   - Vercel provides automatic HTTPS
   - Use `secure` flag for cookies

3. **Rate Limiting**
   - Built-in rate limiting middleware
   - Configurable per endpoint

4. **Input Validation**
   - All inputs validated server-side
   - XSS protection enabled
   - CSRF tokens for state-changing operations

5. **Password Security**
   - Bcrypt hashing with salt rounds
   - Minimum 6 characters enforced
   - No passwords in logs/errors

## Scaling

### Vertical Scaling
- Increase Vercel plan
- More concurrent executions
- Larger memory allocation

### Horizontal Scaling
- Add database (PostgreSQL, MongoDB)
- Implement caching layer (Redis)
- Use CDN for static assets

### Database Migration

To migrate to production database:

1. **Install database client**
   ```bash
   npm install pg  # For PostgreSQL
   ```

2. **Update data layer** in `src/utils/dataStore.js`

3. **Run migrations**
   ```bash
   npm run migrate
   ```

## Support & Resources

- **Documentation**: See README.md
- **API Docs**: See individual route files in `src/routes/`
- **Issues**: Check error logs in browser console
- **GitHub**: Your repository issues page

## Next Steps

1. Customize branding (colors, logos)
2. Add additional roles as needed
3. Connect to production database
4. Set up monitoring and alerts
5. Configure backups
6. Add 2FA/SSO authentication
7. Implement audit logging
8. Add API rate limiting per user

## Contact

For deployment support, refer to Vercel documentation:
https://vercel.com/docs
