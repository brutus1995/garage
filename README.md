# Pump Sales CRM

A comprehensive Customer Relationship Management (CRM) system designed specifically for technical sales representatives working with pump-related projects. This application helps manage customers, track projects, create quotes, and maintain a product catalog.

## Features

### Customer Management
- Add, edit, and view customer information
- Track customer contact details, industry, and notes
- View all projects and activities associated with each customer
- Comprehensive customer profiles

### Project Tracking
- Create and manage pump installation projects
- Track project status through sales pipeline (Lead → Qualified → Proposal → Negotiation → Won/Lost)
- Record technical specifications:
  - Pump type
  - Flow rate requirements
  - Head pressure
  - Power requirements
  - Application details
- Set project priority and estimated value
- Monitor project progress and close dates

### Quote Management
- Generate professional quotes for projects
- Line item support with quantities and pricing
- Track quote status (Draft → Sent → Accepted/Rejected)
- Set quote validity periods
- Automatic total calculations
- Link quotes to specific projects

### Product Catalog
- Browse available pump products
- Detailed technical specifications for each product
- Categorized products (Centrifugal, Submersible, Diaphragm, etc.)
- Pricing information
- Filter and search capabilities

### Activity Tracking
- Log calls, emails, meetings, notes, and tasks
- Associate activities with customers or projects
- Set due dates and track task completion
- Activity history and follow-up management

### Dashboard
- Overview of key metrics
- Total customers and active projects
- Pipeline value tracking
- Recent project activity
- Quick access to important information

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: SQLite (better-sqlite3)
- **API**: RESTful API architecture

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **HTTP Client**: Axios

## Project Structure

```
pump-sales-crm/
├── backend/
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   │   ├── customers.ts
│   │   │   ├── projects.ts
│   │   │   ├── quotes.ts
│   │   │   ├── products.ts
│   │   │   └── activities.ts
│   │   ├── database.ts      # Database initialization
│   │   ├── types.ts         # TypeScript type definitions
│   │   └── index.ts         # Express server entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── pages/           # React page components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Customers.tsx
│   │   │   ├── CustomerDetail.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── ProjectDetail.tsx
│   │   │   ├── Quotes.tsx
│   │   │   ├── QuoteDetail.tsx
│   │   │   ├── Products.tsx
│   │   │   └── Activities.tsx
│   │   ├── services/
│   │   │   └── api.ts       # API client
│   │   ├── types.ts         # TypeScript type definitions
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── package.json             # Root package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+ and npm

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pump-sales-crm
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install

   # Return to root
   cd ..
   ```

3. **Environment Configuration**
   ```bash
   # Create backend .env file
   cd backend
   cp .env.example .env
   # Edit .env if needed (default PORT is 5000)
   ```

## Running the Application

### Development Mode

**Option 1: Run both frontend and backend together (recommended)**
```bash
# From the root directory
npm run dev
```

**Option 2: Run frontend and backend separately**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### Production Build

```bash
# Build both frontend and backend
npm run build

# Start the backend server
cd backend
npm start

# Serve the frontend build (use a static file server)
cd frontend
npx serve -s dist
```

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `GET /api/projects/customer/:customerId` - Get projects by customer
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Quotes
- `GET /api/quotes` - Get all quotes
- `GET /api/quotes/:id` - Get quote by ID (includes items)
- `GET /api/quotes/project/:projectId` - Get quotes by project
- `POST /api/quotes` - Create new quote with items
- `PUT /api/quotes/:id` - Update quote with items
- `DELETE /api/quotes/:id` - Delete quote

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Activities
- `GET /api/activities` - Get all activities
- `GET /api/activities/customer/:customerId` - Get activities by customer
- `GET /api/activities/project/:projectId` - Get activities by project
- `POST /api/activities` - Create new activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

## Database Schema

The application uses SQLite with the following main tables:

- **customers** - Customer information
- **projects** - Project details and technical specifications
- **quotes** - Quote headers
- **quote_items** - Line items for quotes
- **products** - Pump product catalog
- **activities** - Customer and project activities

The database is automatically initialized on first run with sample pump products.

## Sample Data

The application comes pre-loaded with 6 sample pump products:
- Centrifugal Pump CP-100
- Centrifugal Pump CP-250
- Submersible Pump SP-50
- Positive Displacement Pump PP-75
- Diaphragm Pump DP-150
- Booster Pump BP-200

## Usage Guide

### Getting Started
1. Start by adding customers through the Customers page
2. Create projects for each customer with technical requirements
3. Browse the product catalog to find suitable pumps
4. Generate quotes for projects with line items
5. Track all interactions using the Activities feature
6. Monitor your sales pipeline from the Dashboard

### Best Practices
- Always link projects to customers for better organization
- Record technical specifications for accurate pump selection
- Update project status regularly as deals progress
- Use activities to log all customer interactions
- Set due dates for follow-up tasks
- Keep quotes updated with current pricing

## Development

### Adding New Features
1. Backend: Add routes in `backend/src/routes/`
2. Frontend: Create components in `frontend/src/pages/` or `frontend/src/components/`
3. Update types in both `backend/src/types.ts` and `frontend/src/types.ts`
4. Add API calls in `frontend/src/services/api.ts`

### Database Changes
- Modify `backend/src/database.ts` to add new tables or columns
- Delete the SQLite database file to reinitialize with new schema

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
