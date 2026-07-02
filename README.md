# EduCRM — College Management System

A production-quality, frontend-only College CRM built for client demonstrations. Premium SaaS UI with role-based dashboards, full CRM modules, and realistic mock data.

## Tech Stack

- React 19 + Vite
- React Router DOM
- Context API + Local Storage
- React Hook Form
- Axios (API-ready)
- Framer Motion
- React Icons
- Recharts
- React Hot Toast
- Tailwind CSS v4

## Quick Start

```bash
cd college-crm
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Demo Credentials

| Role    | Email               | Password |
|---------|---------------------|----------|
| Admin   | admin@gmail.com     | 123456   |
| Faculty | faculty@gmail.com   | 123456   |
| Student | student@gmail.com   | 123456   |
| Parent  | parent@gmail.com    | 123456   |

## Features

- **Role-based dashboards** — Admin, Faculty, Student, Parent
- **18 CRM modules** — Students, Faculty, Courses, Attendance, Fees, Library, and more
- **Full CRUD UI** — Search, filters, pagination, modals, drawers
- **Charts** — Bar, Line, Area, Pie, Donut (Recharts)
- **Dark mode** — Toggle in top navigation
- **Responsive** — Desktop, tablet, and mobile layouts
- **Mock data** — 100+ students, 30 faculty, 50 courses, and more

## Project Structure

```
src/
├── components/   # Reusable UI (common, charts, layout)
├── context/      # Auth, Theme, Data providers
├── hooks/        # Pagination, filtering
├── layout/       # Main layout shell
├── mock/         # Mock data generators
├── pages/        # Route pages by module
├── routes/       # App routing & guards
├── services/     # Axios API setup
├── styles/       # Global CSS + Tailwind
└── utils/        # Helpers & constants
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run preview` — Preview production build

## License

Private — Demo use only.
