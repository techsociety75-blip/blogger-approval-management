# Feature Documentation

## System Overview

The Blogger Approval & Budget Management System is a comprehensive platform for managing influencer campaigns, budget allocation, and approval workflows. It includes 5 specialized dashboards for different user roles.

## Authentication System

### Login Flow
1. User enters email and password
2. System validates credentials against stored hash
3. JWT token generated (expires in 24h)
4. Refresh token issued (expires in 7d)
5. User redirected to role-specific dashboard

### Token Management
- **Access Token**: 24-hour validity
- **Refresh Token**: 7-day validity
- **Token Storage**: LocalStorage (frontend)
- **Auto-refresh**: On token expiry

### Demo Accounts

```
Admin Account
- Email: admin@example.com
- Password: password
- Role: Admin (full system access)

Finance Manager
- Email: finance@example.com
- Password: password
- Role: Finance (budget & expense management)

Team Lead
- Email: teamlead@example.com
- Password: password
- Role: Team Leader (blogger & booking management)

QA Manager
- Email: checker@example.com
- Password: password
- Role: Checking (content verification)

Staff Member
- Email: staff@example.com
- Password: password
- Role: Staff (personal tasks & applications)
```

## Role-Based Access Control

### Admin Role
**Permissions:**
- View system-wide statistics
- Manage all users and roles
- Access all data
- View activity logs
- System configuration

**Dashboard Features:**
- User management table
- System statistics (users, bloggers, bookings)
- Budget overview
- Activity log (last 50 activities)
- User distribution charts

### Finance Role
**Permissions:**
- Manage budget allocations
- Track expenses
- Approve/reject bookings
- Generate financial reports
- View cash flow

**Dashboard Features:**
- Budget overview cards
- Cash flow trend chart
- Expense management
- Pending approval queue
- Add new expenses
- Monthly spending reports

### Team Leader Role
**Permissions:**
- Manage blogger database
- Create bookings
- Track campaigns
- Update booking status
- View budget allocation

**Dashboard Features:**
- Blogger management table
- Booking creation form
- Campaign tracking
- Budget allocation chart
- Pending bookings queue

### Checking (QA) Role
**Permissions:**
- Review content quality
- Verify brand alignment
- Approve/reject deliverables
- Update verification status

**Dashboard Features:**
- QA checklist per booking
- Content review interface
- Brand alignment verification
- Quality assurance tracking
- Approval workflow

### Staff Role
**Permissions:**
- Submit applications
- View assignments
- Track personal tasks
- View performance metrics
- Update task status

**Dashboard Features:**
- Personal task list
- Application submission form
- Assignment tracking
- Performance metrics
- History of submissions

## Blogger Management

### Blogger Profiles

Each blogger profile includes:
- **Basic Info**: Name, email, category
- **Social Media**: Instagram, TikTok, YouTube handles
- **Engagement**: Engagement rate (%), followers count
- **Status**: Active/Inactive
- **Verification**: Verified date

### Categories

Supported blogger categories:
- Fashion
- Technology
- Beauty
- Fitness
- Food
- Travel
- Custom (as needed)

### Blogger Operations

#### List Bloggers
- View all bloggers
- Filter by category
- Filter by status
- Search by name/email
- Pagination support

#### Create Blogger
Required fields:
- Name (string)
- Email (unique)
- Category (dropdown)

Optional fields:
- Instagram handle
- TikTok handle
- YouTube channel
- Engagement rate
- Follower count

#### Update Blogger
- Edit any profile field
- Update social handles
- Modify engagement metrics
- Change status

#### Delete Blogger
- Only Admin can delete
- Soft/hard delete options

#### Blogger Statistics
- Total bookings count
- Approved bookings count
- Total budget handled
- Followers and engagement metrics

## Booking System

### Booking Lifecycle

```
Created → Pending → Approved → Completed
         ↓
       Rejected
         ↓
       Cancelled
```

### Booking Information

Each booking contains:
- **Campaign Details**
  - Campaign name
  - Description
  - Category
  - Budget amount
  - Due date

- **Blogger Assignment**
  - Blogger ID and name
  - Contact info
  - Category match

- **Status Tracking**
  - Current status
  - Created date/time
  - Updated date/time
  - Approval date/time
  - Rejection reason (if applicable)

### Booking Operations

#### Create Booking
Required:
- Blogger selection
- Campaign name
- Budget (positive number)
- Due date

Optional:
- Description/requirements

#### List Bookings
- Filter by status (pending, approved, rejected)
- Filter by blogger
- Filter by date range
- Sort by budget, date

#### Approve Booking
- Finance approval required
- Adds approval timestamp
- Updates booking status
- Enables expense tracking

#### Reject Booking
- Requires rejection reason
- Blocks expense creation
- Notification sent to team lead
- Can be re-submitted

#### Auto-Expire
- Pending bookings expire after 30 days
- Status changes to "expired"
- Cannot be approved after expiry
- Team lead notified

### Budget Tracking

For each booking:
- Budget amount set at creation
- Tracked across expenses
- Multi-currency support (USD default)
- Budget variance reporting

## Finance Management

### Budget Module

#### Budget Overview
Shows:
- Total allocated budget
- Total spent amount
- Remaining budget
- Utilization percentage

#### Budget Categories
Budget breakdown by:
- Blogger category
- Campaign type
- Time period
- Status (pending/approved/spent)

#### Budget Allocation
- Set per category
- Set per quarter
- Track against actual spend
- Alerts for overages

### Expense Management

#### Expense Tracking
Each expense includes:
- Description
- Amount (with currency)
- Category
- Date
- Booking reference (optional)
- Status (verified, approved, rejected)

#### Expense Operations

Create Expense:
```
POST /api/finance/expenses
{
  "description": "Influencer payment",
  "amount": 5000,
  "category": "Fashion",
  "date": "2024-06-30",
  "bookingId": "uuid"
}
```

Approve Expense:
```
POST /api/finance/expenses/:id/approve
```

Reject Expense:
```
POST /api/finance/expenses/:id/reject
```

#### Expense Approval Queue
- View pending expenses
- Review and approve
- Add notes/comments
- Batch approval
- Export for accounting

### Cash Flow Reports

#### Monthly Summary
- Total income (bookings approved)
- Total expenses (paid out)
- Net cash flow
- Trend analysis

#### Cash Flow Forecasting
- 30/60/90 day projections
- Confidence intervals
- Risk flagging
- Scenario analysis

#### Spending Analysis
- By category
- By time period
- By status
- Variance analysis

## Application Workflow

### Application Types

Staff can submit applications for:
- Budget requests
- New features
- Process changes
- Team requests
- Bonuses/rewards

### Application Lifecycle

```
Submitted → Pending → Approved
                  ↓
                Rejected
```

### Application Management

#### Submit Application
Required:
- Title
- Description
- Category

Optional:
- Required budget
- Attachments
- Priority level

#### Application Queue
Admin/Finance view:
- Pending applications list
- Sorting and filtering
- Quick actions (approve/reject)
- Comments section

#### Approval Workflow
- Admin/Finance can approve
- Optional approval reason
- Timestamp tracking
- Notification to applicant

## QA Verification System

### Verification Checklist

For each approved booking:
1. **Content Review**
   - Content quality assessment
   - Message alignment check
   - Copy review

2. **Brand Alignment**
   - Brand guidelines compliance
   - Tone of voice match
   - Visual consistency

3. **Quality Check**
   - Technical quality
   - Audio/video standards
   - Production value

4. **Deliverables**
   - All items provided
   - Correct format
   - Complete delivery

### Approval Process

1. QA team member opens verification queue
2. Reviews booking and content
3. Completes checklist items
4. All items checked → Can approve
5. Incomplete → Cannot approve (validation)
6. Approve or request revision

### Verification Status

- **Pending Review**: Awaiting QA
- **In Review**: QA team actively reviewing
- **Approved**: Passed all checks
- **Revision Requested**: Issues found
- **Rejected**: Quality failed

## Reports & Analytics

### Spending Report
- Total spending by period
- Spending by category
- Top expense items
- Monthly trends

### Analytics Report
- Booking statistics
- Approval rates
- Budget utilization
- Category performance
- Top performers

### Performance Report
- Blogger performance metrics
- Campaign ROI
- Engagement rates
- Follower growth
- Completion rates

### Monthly Summary
- Monthly revenue/spend
- Category breakdown
- Comparison to forecast
- Variance analysis

## Data Import/Export

### Supported Formats
- JSON (native)
- CSV (for spreadsheets)
- Excel (XLSX)

### Export Operations
```
GET /api/reports/spending?format=csv
GET /api/reports/analytics?format=json
```

### Batch Operations
- Import multiple bloggers
- Bulk approve bookings
- Batch update expenses
- Mass status updates

## Notifications & Alerts

### Alert Types

**Budget Alerts:**
- Budget exceeded
- Approaching limit (80%, 90%)
- Overspending by category

**Booking Alerts:**
- Pending approval reminder
- Approval deadline approaching
- Booking rejected notification

**Finance Alerts:**
- Expense approval pending
- Payment due soon
- Reconciliation needed

### Notification Channels
- In-app notifications
- Email alerts (configurable)
- Dashboard badges
- System log entries

## API Rate Limiting

### Rate Limits per Role
- **Admin**: 1000 req/hour
- **Finance**: 500 req/hour
- **Team Leader**: 300 req/hour
- **QA**: 200 req/hour
- **Staff**: 100 req/hour

### Rate Limit Headers
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 87
X-RateLimit-Reset: 1627632000
```

## Data Privacy & Security

### Data Encryption
- Passwords: bcryptjs (10 rounds)
- Tokens: JWT (HS256)
- Transmission: HTTPS only

### Data Retention
- User data: Indefinite (unless deleted)
- Audit logs: 1 year
- Session data: Cleared on logout
- Backup: Daily snapshots

### Compliance
- GDPR compatible
- SOC 2 ready
- HIPAA compliant structure

## System Performance

### Optimization Features
- Database query optimization
- Response caching (5 minutes)
- Lazy loading for large lists
- Batch operations support
- Async task processing

### Scalability
- Horizontal scaling ready
- Database abstraction layer
- Microservice architecture possible
- Load balancer compatible

## Customization Options

### Branding
- Logo/favicon changes
- Color scheme customization
- Custom domain support
- Email templates

### Workflows
- Custom approval chains
- Multi-level approvals
- Conditional approvals
- Role customization

### Fields
- Add custom fields to models
- Custom validation rules
- Field-level permissions
- Custom reporting fields

## Integration Capabilities

### Planned Integrations
- Stripe/PayPal (payments)
- Slack (notifications)
- Google Sheets (data sync)
- Zapier (automation)
- HubSpot (CRM)

### API Export
- JSON API for custom integrations
- Webhook support for events
- OAuth 2.0 authentication
- Rate limiting per app

## Support & Documentation

### Help Resources
- Inline help tooltips
- Video tutorials (in UI)
- FAQ section
- Email support
- Live chat (enterprise)

### Admin Tools
- System health dashboard
- User activity logs
- Data backup tools
- System configuration panel

## Version History

### Current: v1.0.0
- Initial release
- 5 role-based dashboards
- 37 API endpoints
- Complete booking workflow
- Finance management system

### Roadmap
- v1.1.0: Advanced analytics
- v1.2.0: Mobile app
- v2.0.0: AI-powered recommendations
- v2.1.0: Multi-currency support

---

**Last Updated:** June 30, 2024
**Version:** 1.0.0
