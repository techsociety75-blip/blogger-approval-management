# Quick Start Guide

Get the Blogger Approval & Budget Management System running in 5 minutes!

## System Requirements

- Node.js 24.x or higher
- npm 10.x or higher
- Any modern browser (Chrome, Firefox, Safari, Edge)

## Installation (Local)

### Step 1: Extract Files
```bash
unzip blogger-complete.zip
cd blogger-complete
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Server
```bash
npm start
```

Expected output:
```
Server running on port 5000
Demo credentials: admin@example.com / password
```

### Step 4: Open in Browser
```
http://localhost:5000
```

That's it! 🎉

## First Login

### Demo Admin Account
- **Email**: `admin@example.com`
- **Password**: `password`

After login, you'll see the Admin Dashboard with:
- System statistics
- User management table
- Budget overview
- Activity log

## Explore Features (5 Minutes)

### 1. As Admin (1 min)
- View dashboard statistics
- Check user management
- See budget overview

### 2. Switch to Finance Role (1 min)
- Login as: `finance@example.com` / `password`
- View budget tracking
- See expense list
- Check pending approvals

### 3. Switch to Team Leader (1 min)
- Login as: `teamlead@example.com` / `password`
- View blogger database
- Check existing bookings
- Try creating a new booking

### 4. Switch to QA/Checking (1 min)
- Login as: `checker@example.com` / `password`
- See QA verification queue
- Review verification checklist

### 5. Switch to Staff (1 min)
- Login as: `staff@example.com` / `password`
- Submit an application
- View performance metrics

## Demo Accounts

```
ROLE              EMAIL                   PASSWORD
─────────────────────────────────────────────────────
Admin             admin@example.com       password
Finance Manager   finance@example.com     password
Team Leader       teamlead@example.com    password
QA Manager        checker@example.com     password
Staff Member      staff@example.com       password
```

All accounts start with password: **`password`**

## Key Features at a Glance

### Admin Dashboard ✨
- View all users and their roles
- System statistics (total bloggers, bookings, budget)
- Budget overview
- Recent activity log

### Finance Dashboard 💰
- Budget tracking and allocation
- Expense management
- Approve/reject bookings
- Cash flow trends
- Monthly reports

### Team Leader Dashboard 👥
- Manage blogger database (CRUD)
- Create new bookings
- Track campaign status
- Budget allocation per blogger

### QA Dashboard ✓
- Verification checklist system
- Content review workflow
- Approval/rejection interface
- Quality assurance tracking

### Staff Dashboard 📋
- Submit applications
- View task assignments
- Performance metrics
- Personal task tracking

## Common Tasks

### Create a New Booking
1. Login as Team Leader
2. Click "Create Booking" button
3. Select a blogger
4. Enter campaign name and budget
5. Set due date
6. Submit

### Add an Expense
1. Login as Finance Manager
2. Click "+ Add Expense"
3. Enter description and amount
4. Select category
5. Submit

### Approve a Booking
1. Login as Finance Manager
2. Go to "Pending Approvals"
3. Review booking details
4. Click "Approve" or "Reject"

### Submit Application
1. Login as Staff
2. Click "+ Submit Application"
3. Enter title and description
4. Select category
5. Submit

## File Structure

```
blogger-complete/
├── src/                    # Backend (Node.js/Express)
│   ├── app.js             # Main server
│   ├── routes/            # API endpoints
│   ├── middleware/        # Auth, errors, logging
│   ├── utils/             # JWT, validators
│   └── data/              # JSON database files
│
├── frontend/              # React frontend
│   ├── src/
│   │   ├── pages/         # 5 Dashboard pages
│   │   ├── components/    # Reusable components
│   │   └── services/      # API client
│   └── public/            # Static files
│
├── README.md              # Full documentation
├── DEPLOYMENT.md          # Deployment guide
├── FEATURES.md           # Feature documentation
└── QUICKSTART.md         # This file
```

## API Endpoints

The backend exposes a REST API at `/api`:

**Authentication**
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/auth/verify`

**Bloggers**
- `GET /api/bloggers`
- `POST /api/bloggers`
- `PUT /api/bloggers/:id`

**Bookings**
- `GET /api/bookings`
- `POST /api/bookings`
- `POST /api/bookings/:id/approve`

**Finance**
- `GET /api/finance/budget`
- `GET /api/finance/expenses`
- `POST /api/finance/expenses`

See `DEPLOYMENT.md` for full endpoint list.

## Troubleshooting

### "Port 5000 already in use"
```bash
# Kill the process
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### "Cannot login"
- Check your email spelling
- Verify password is exactly: `password`
- Check browser console for errors
- Try clearing browser cache

### "Data not persisting"
- Check that `/src/data/` directory exists
- Verify file permissions are correct
- Check disk space availability

### "Slow performance"
- This is normal for the demo (single-threaded)
- Production deployment will be faster
- Check browser network tab for bottlenecks

## Next Steps

### Local Development
1. Modify demo data in `src/data/seedData.js`
2. Add custom fields to models
3. Create additional routes
4. Customize styling

### Deploy to Production
1. Follow DEPLOYMENT.md guide
2. Set up GitHub repository
3. Connect to Vercel
4. Configure environment variables

### Database Migration
1. Choose a database (PostgreSQL, MongoDB)
2. Update `src/utils/dataStore.js`
3. Run migrations
4. Update connection strings in `.env`

## Database

Currently uses JSON files in `/src/data/`:
- `users.json` - User accounts
- `bloggers.json` - Blogger profiles
- `bookings.json` - Campaign bookings
- `expenses.json` - Financial expenses
- `applications.json` - Workflow applications
- `budgets.json` - Budget allocations

### Reset Data
To reset to demo data:
```bash
rm -rf src/data/*.json
npm start
```

The server will automatically re-seed on startup.

## Environment Configuration

Edit `.env` file to customize:

```env
PORT=5000                    # Server port
NODE_ENV=development        # Environment mode
JWT_SECRET=your_secret      # Change for production!
CORS_ORIGIN=http://localhost:3000
```

## Support

### Documentation Files
- `README.md` - Complete documentation
- `DEPLOYMENT.md` - Production deployment
- `FEATURES.md` - Feature specifications
- `QUICKSTART.md` - This file

### Check System Health
```bash
curl http://localhost:5000/health
```

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-06-30T14:00:00.000Z"
}
```

## Security Notes

⚠️ **IMPORTANT FOR PRODUCTION**

1. Change JWT_SECRET in `.env`:
   ```bash
   JWT_SECRET=$(openssl rand -hex 32)
   ```

2. Use strong passwords for admin accounts

3. Enable HTTPS in production (Vercel does this automatically)

4. Set CORS_ORIGIN to your domain

5. Don't commit `.env` file to git

## What's Included

✅ **Backend**
- Express.js server with 37 API endpoints
- JWT authentication with refresh tokens
- Role-based access control (5 roles)
- Complete CRUD operations
- Error handling middleware
- Request logging
- Data validation
- Auto-expiring bookings

✅ **Frontend**
- React 18+ with hooks
- 5 specialized dashboards
- Authentication system
- Login/logout flow
- Data tables with sorting
- Charts and statistics
- Forms for data entry
- Responsive design
- Real-time updates

✅ **Data**
- Pre-seeded demo data
- 6 data models
- Validation rules
- Business logic
- Auto-backup support

✅ **Documentation**
- Complete API documentation
- Feature specifications
- Deployment guides
- Code comments
- Architecture overview

## Performance Tips

1. **For Large Datasets**
   - Implement pagination in frontend
   - Add database indexing
   - Use caching layer

2. **For Better Speed**
   - Deploy to CDN
   - Enable gzip compression
   - Optimize images
   - Minimize bundle size

3. **For Scalability**
   - Switch to PostgreSQL/MongoDB
   - Add Redis caching
   - Use load balancer
   - Implement API rate limiting

## Common Modifications

### Change Colors/Branding
Edit component styles in:
- `frontend/src/components/Sidebar.js`
- `frontend/src/pages/Login.js`
- Individual dashboard files

### Add New Field
1. Add to model in `src/data/seedData.js`
2. Add to validator in `src/utils/validators.js`
3. Update route handler in `src/routes/*.js`
4. Update form in frontend

### Add New Role
1. Define in seed data
2. Add to RBAC middleware
3. Create dashboard component
4. Add to sidebar navigation

## Contact & Support

- **GitHub**: Create issues in your repository
- **Documentation**: See README.md for details
- **API Issues**: Check route files for endpoint docs
- **Deployment**: See DEPLOYMENT.md

## Ready to Deploy?

Follow the step-by-step guide in `DEPLOYMENT.md` to go live on Vercel in minutes!

---

**Version**: 1.0.0  
**Last Updated**: June 30, 2024  
**License**: Proprietary
