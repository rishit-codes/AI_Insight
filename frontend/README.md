# AI Insights Hub - Frontend

A Next.js application providing AI-powered insights for customer analytics, fraud detection, and fake news classification.

## File Structure

```
src/
├── app/                          # Next.js App Router directory
│   ├── api/                      # API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   │   ├── login/route.ts    # User login API
│   │   │   ├── signup/route.ts   # User registration API
│   │   │   └── verify/route.ts   # Email verification API
│   │   └── ml/                   # Machine learning endpoints
│   │       ├── customer-insights/
│   │       │   ├── churn/route.ts        # Customer churn prediction
│   │       │   └── segmentation/route.ts # Customer segmentation
│   │       ├── fake-news/
│   │       │   ├── classify/route.ts     # News classification
│   │       │   └── topics/route.ts       # Topic extraction
│   │       └── fraud-detection/
│   │           ├── batch/route.ts        # Batch fraud detection
│   │           └── single/route.ts       # Single transaction check
│   ├── dashboard/                # Dashboard pages
│   │   ├── customer-insights/page.tsx    # Customer analytics dashboard
│   │   ├── fake-news/page.tsx           # Fake news detection interface
│   │   ├── fraud-detection/page.tsx     # Fraud detection dashboard
│   │   ├── layout.tsx                   # Dashboard layout wrapper
│   │   └── page.tsx                     # Main dashboard page
│   ├── login/page.tsx            # Login page
│   ├── signup/page.tsx           # Registration page
│   ├── global-error.tsx          # Global error boundary
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Landing page
├── components/                   # Reusable components
│   ├── ui/                       # UI component library
│   │   ├── button.tsx            # Button component
│   │   ├── card.tsx              # Card component
│   │   ├── input.tsx             # Input component
│   │   ├── chart.tsx             # Chart components
│   │   └── ...                   # Other UI components
│   ├── DashboardNav.tsx          # Dashboard navigation
│   ├── ErrorReporter.tsx         # Error reporting component
│   └── ProtectedRoute.tsx        # Route protection wrapper
├── contexts/
│   └── AuthContext.tsx           # Authentication context provider
├── hooks/
│   └── use-mobile.ts             # Mobile detection hook
├── lib/
│   ├── auth.ts                   # Authentication utilities
│   └── utils.ts                  # General utility functions
└── visual-edits/                 # Visual editing tools
    ├── component-tagger-loader.js # Component tagging loader
    └── VisualEditsMessenger.tsx   # Visual editing messenger

public/                           # Static assets
├── file.svg                      # File icon
├── globe.svg                     # Globe icon
├── next.svg                      # Next.js logo
├── vercel.svg                    # Vercel logo
└── window.svg                    # Window icon

Configuration Files:
├── .gitignore                    # Git ignore rules
├── components.json               # UI components configuration
├── eslint.config.mjs             # ESLint configuration
├── next-env.d.ts                 # Next.js TypeScript declarations
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies and scripts
├── postcss.config.mjs            # PostCSS configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # Project documentation
```

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.
