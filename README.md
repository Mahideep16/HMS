# CareSphere HMS — Commercial Hospital Management System (Frontend)

CareSphere is a commercial-grade, multispeciality Hospital Management System (HMS) tailored for 100–200 bed healthcare facilities. This repository contains the **Initial UI Development Phase**, implementing the design system foundation, the professional split-screen authentication portal, and the operational hospital administrative dashboard.

---

## 1. Technology Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS (Strict Brand Token System)
- **Icons**: Lucide React
- **Architecture**: Atomic & modular component design with accessible semantic HTML
- **Backend (Future Integration Target)**: Python Django + Django REST Framework (DRF) + PostgreSQL

---

## 2. Official Brand Design System: Fresh Light Green

All components and layouts adhere to the Fresh Light Green brand palette:

| Token | Hex Value | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Green** | `#167D55` | `bg-brand-primary`, `text-brand-primary` | Primary action buttons, active navigation states, key metrics |
| **Dark Green** | `#105B3E` | `bg-brand-dark`, `text-brand-dark` | Hover states, card subheadings, brand gradients |
| **Light Green** | `#E8F5EC` | `bg-brand-light`, `text-brand-light` | Pill badges, chart tracks, subtle container backgrounds |
| **Page Background**| `#F3FAF5` | `bg-brand-bg` | Main dashboard & layout canvas background |
| **White** | `#FFFFFF` | `bg-white`, `bg-brand-white` | Elevated cards, forms, modal surfaces |
| **Main Text** | `#20352B` | `text-brand-text` | Primary headings, table data, input text |
| **Secondary Text** | `#64756B` | `text-brand-text-secondary` | Labels, timestamps, hints, metadata |
| **Border** | `#DFEAE2` | `border-brand-border` | Subtle dividing lines, input borders, card outlines |

---

## 3. Initial Phase Scope & Implemented Screens

### Screen 1: Professional Login Page (`/login`)
- **Desktop Layout**: Premium 50/50 split-screen. Left panel features CareSphere healthcare branding, clinical value propositions, and subtle ambient pattern overlay. Right panel hosts the clinical login form.
- **Mobile Layout**: Responsive single-column layout with compact header, optimized for mobile clinical tablets and smartphones.
- **Form Controls & Validation**:
  - Email or username input with icon support.
  - Password input with secure show/hide visibility toggle.
  - "Remember credentials" checkbox (persists identifier preference locally).
  - "Forgot password?" interaction providing guidance in demo mode.
  - Primary button with loading spinner state.
  - Client-side validation for empty fields and minimum password length.
  - Red alert banner for invalid credentials.
  - One-click **"Auto-fill demo"** shortcut for frictionless evaluation.
- **Footer**: Professional legal and support navigation (Privacy Policy, Terms of Service, Hospital IT Support Desk).

### Screen 2: Hospital Admin Dashboard (`/dashboard`)
- **A. Navigation Sidebar**:
  - CareSphere brand header with 150-bed multispeciality status badge.
  - All 11 hospital modules: Dashboard (Active), Patients, Appointments, Doctors & Staff, IPD & Beds, Laboratory, Pharmacy, Billing & Finance, Reports, Audit & Security, Settings.
  - Future modules are flagged with Phase 2 badges and courteous architecture dialogs.
  - Sticky bottom user profile section displaying current admin user, branch info, and sign-out action (`demoLogout()`).
  - Mobile slide-in drawer with backdrop blur.
- **B. Top Navigation Bar**:
  - Global search UI with interactive clearing.
  - Hospital branch information badge: "Main Branch | 150 Beds".
  - Interactive Notifications Popover with unread counter (3 alerts) and "Mark all read" action.
  - Breadcrumb navigation (`CareSphere / Dashboard / Hospital Overview`).
  - Mobile hamburger toggle button.
- **C. KPI Cards Row (4 Cards)**:
  - **Registered Patients**: 2,847 (+12.5% vs last month).
  - **Today's Appointments**: 34 (+8.2% vs yesterday).
  - **Today's Collection**: ₹1,24,500 (-3.1% vs yesterday).
  - **Bed Occupancy**: 72% (108 of 150 beds occupied).
- **D. Operational Dashboard Modules**:
  1. **Weekly Collection Overview**: CSS-based bar chart displaying 7-day revenue (Mon–Sun) with interactive time-filter (`This Week`, `Last Week`, `This Month`) and total collection summary in Indian Rupees (₹).
  2. **Department-wise Patient Activity**: Horizontal progress metric tracks for Cardiology, Orthopedics, Pediatrics, General Medicine, and ENT.
  3. **Upcoming Appointments Table**: Tabular queue displaying Patient Name, Specialist Doctor, Department, Appointment Time, Visit Type, and color-coded status badges (`Completed`, `In Consultation`, `Scheduled`, `Cancelled`), with status filter and search.
  4. **Bed Availability & Census**: Ward matrix breakdown (General Ward, ICU, Pediatric, Maternity, Surgical) with total beds, occupied beds, vacant beds, and occupancy percentage bars.
  5. **Waiting Patients**: Live OPD triage queue with token boxes (`T-045`, `E-012`), department, wait duration, and clinical priority badges (`Emergency`, `Urgent`, `Routine`).
  6. **Pending Diagnostic Reports**: Pathology & Radiology orders awaiting doctor sign-off with STAT/Critical flags and test progression status.
- **E. UX & Polish**:
  - Top demo disclaimer banner clearly indicating simulated sample data.
  - Actionable date range selector (`Today, 12 Nov 2026`, etc.).
  - Dashboard refresh button with spinner animation.
  - Functional report export button with loading and success feedback.
  - Session route guard redirecting unauthenticated visitors to `/login`.

---

## 4. Demo Authentication & Future Security Architecture

### Demo Credentials
- **Email**: `admin@caresphere.demo` (or username: `admin`)
- **Password**: `demo1234`
- **Role**: Hospital Administrator (`Dr. Rajesh Kumar`)

### Security Separation Note
> **CRITICAL SECURITY NOTICE**: The client-side demo authentication (`src/lib/auth.ts`) is strictly for UI/UX demonstration purposes.
> In accordance with healthcare standards (HIPAA, NABH, ISO 27799), production authentication will be handled by a Python Django + Django REST Framework backend with:
> 1. Secure `HttpOnly`, `SameSite=Strict`, SSL-only session cookies.
> 2. Cryptographic CSRF token validation on all mutating API calls.
> 3. Server-side Role-Based Access Control (RBAC) enforced on every API view.
> 4. Immutable audit logging of patient record access.
> 5. Mandatory Multi-Factor Authentication (MFA) for clinical and privileged admin users.
> 6. Frontend menu visibility is treated purely as a UI convenience and NEVER as a security boundary.

---

## 5. Strict Scope Compliance (Phase 1 vs Phase 2)

To maintain clean architecture and prevent technical debt, the following modules are **strictly architectural stubs** and are NOT implemented in Phase 1:
- Patient Registration (Phase 2)
- Appointment Booking / Doctor Calendar (Phase 2)
- Doctor Clinical Desk (Phase 2)
- Cash Counter / Invoicing Engine (Phase 2)
- Pharmacy Dispensing & Inventory (Phase 2)
- Laboratory Information System (LIS) (Phase 2)
- Inpatient Department (IPD) Admission Matrix (Phase 2)
- HR & Staff Payroll (Phase 2)
- Central Hospital Inventory (Phase 2)

---

## 6. Directory Structure & File Map

```text
caresphere-hms/
├── public/                     # Static public assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Tailwind base layers & brand font smoothing
│   │   ├── layout.tsx          # Root HTML layout with Inter font and metadata
│   │   ├── page.tsx            # Root redirector (redirects / to /login)
│   │   ├── login/
│   │   │   └── page.tsx        # Screen 1: Split-screen clinical login page
│   │   └── dashboard/
│   │       ├── layout.tsx      # Screen 2: Protected dashboard layout with session check
│   │       └── page.tsx        # Screen 2: Administrative dashboard with KPI & grid views
│   ├── components/
│   │   ├── auth/
│   │   │   └── LoginForm.tsx   # Sign-in form with validation, toggle, demo auto-fill
│   │   ├── dashboard/
│   │   │   ├── AppointmentsTable.tsx      # Upcoming appointments table with filters
│   │   │   ├── BedAvailability.tsx        # Inpatient ward bed occupancy & census
│   │   │   ├── DepartmentActivity.tsx     # Department-wise patient volume bars
│   │   │   ├── PendingLabReports.tsx      # Pathology/radiology pending review cards
│   │   │   ├── WaitingPatients.tsx        # OPD waiting queue with token numbers
│   │   │   └── WeeklyCollectionChart.tsx  # 7-day revenue collection bar chart
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Sticky top navigation with search & notifications
│   │   │   └── Sidebar.tsx     # Hospital navigation sidebar with mobile drawer
│   │   └── ui/
│   │       ├── Avatar.tsx      # User avatar with automatic initials
│   │       ├── Badge.tsx       # Status badges (success, warning, danger, info)
│   │       ├── Button.tsx      # Brand button with variants, sizes, loading state
│   │       ├── Card.tsx        # Standardized elevated white card with headers
│   │       ├── Input.tsx       # Text input with labels, errors, and icon slots
│   │       ├── KPICard.tsx     # Healthcare KPI card with trend percentages
│   │       ├── SearchInput.tsx # Specialized search input component
│   │       ├── Skeleton.tsx    # Content loading placeholder animation
│   │       └── Spinner.tsx     # Circular loading spinner
│   └── lib/
│       ├── auth.ts             # Demo authentication & session handlers
│       ├── constants.ts        # Official Brand Design System tokens
│       ├── sample-data.ts      # Structured sample clinical and financial records
│       └── types.ts            # TypeScript interfaces for all hospital entities
├── package.json                # Project dependencies and script commands
├── postcss.config.mjs          # PostCSS configuration
├── tailwind.config.ts          # Tailwind configuration with brand color extensions
└── tsconfig.json               # Strict TypeScript configuration
```

---

## 7. How to Run the Project

### Prerequisites
- Node.js (version 18.18 or later recommended; Node 20+ LTS preferred)
- Package manager: `pnpm` (preferred) or `npm` / `yarn`

### Installation & Execution Commands

```bash
# 1. Navigate to the project directory
cd caresphere-hms

# 2. Install dependencies
pnpm install
# or
npm install

# 3. Start the Next.js development server
pnpm dev
# or
npm run dev

# 4. Open in browser:
# http://localhost:3000 -> automatically redirects to http://localhost:3000/login

# 5. Production Build
pnpm build
# or
npm run build

# 6. Start Production Server
pnpm start
# or
npm start
```
#   H M S -  
 