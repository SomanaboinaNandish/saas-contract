SaaS Contracts Management Dashboard

A modern React-based contract management system with AI-powered insights, built for the UI/UX Developer Assignment.

🚀 Live Demo

The application is deployed and accessible at: [saas-contract-2hjl25txg-nandishsomanaboina-8250s-projects.vercel.app]

📋 Overview

This single-page application (SPA) simulates a comprehensive SaaS contracts management dashboard that allows users to:

Login with mock authentication

Upload files with drag & drop simulation

View contracts with advanced filtering and pagination

Explore contract insights including clauses, AI risk analysis, and evidence

🛠 Tech Stack

React 18 – Functional components with hooks

Tailwind CSS – Utility-first CSS framework

React Router DOM – Client-side routing

Context API – State management

Lucide React – Modern icon library

Vite – Build tool and development server

✨ Features
🔐 Authentication

Mock login accepting any username with password test123

JWT token simulation with localStorage persistence

Protected routes with automatic redirects

📊 Dashboard

Modern layout: Sidebar navigation with collapsible mobile support

Comprehensive stats: Contract counts, status distribution, and risk metrics

Advanced table: Sortable columns with hover effects and click navigation

Smart filtering: Real-time search by name/parties + status/risk filters

Pagination: Clean pagination with page numbers and navigation controls

📑 Contract Details

Rich metadata: Parties, dates, status, and risk scores

Clause analysis: Confidence-scored contract clauses

AI insights: Risk assessments with severity indicators and recommendations

Evidence panel: Supporting text snippets with relevance scores and drawer view

📤 File Upload

Drag & drop: Intuitive file upload with visual feedback

Progress simulation: Realistic upload progress with success/error states

File management: Remove files and view upload status

🎨 UI/UX Excellence

Responsive design: Optimized for mobile, tablet, and desktop

Loading states: Skeleton loaders and spinners

Empty states: Helpful empty state messages with actions

Error handling: Graceful error messages with retry options

Micro-interactions: Smooth transitions and hover effects


src/
├── components/
│   ├── Layout/
│   │   ├── DashboardLayout.jsx
│   │   ├── Sidebar.jsx
│   │   └── TopBar.jsx
│   ├── Contracts/
│   │   ├── ContractsTable.jsx
│   │   ├── ContractsFilters.jsx
│   │   ├── ContractsPagination.jsx
│   │   └── UploadModal.jsx
│   └── UI/
│       ├── LoadingSpinner.jsx
│       ├── Badge.jsx
│       ├── EmptyState.jsx
│       └── ErrorState.jsx
├── contexts/
│   ├── AuthContext.jsx
│   └── ContractsContext.jsx
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── ContractDetail.jsx
│   ├── Insights.jsx
│   ├── Reports.jsx
│   └── Settings.jsx
└── App.jsx
contact : nandish.s22@iiits.in
