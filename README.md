# 🚀 Fly Universal ERP - Complete Rebuild Package

## Files Created for You

### Frontend (React + TypeScript)
| File | Purpose |
|------|---------|
| [client/index.html](sandbox:///mnt/agents/output/client_index.html) | Main HTML entry point |
| [client/src/main.tsx](sandbox:///mnt/agents/output/client_src_main.tsx) | React app bootstrap |
| [client/src/App.tsx](sandbox:///mnt/agents/output/client_src_App.tsx) | Main app with routing |
| [client/src/index.css](sandbox:///mnt/agents/output/client_src_index.css) | Tailwind CSS styles |
| [client/src/lib/trpc.ts](sandbox:///mnt/agents/output/client_src_lib_trpc.ts) | tRPC client setup |
| [client/src/lib/utils.ts](sandbox:///mnt/agents/output/client_src_lib_utils.ts) | Utility functions |
| [client/src/components/Layout.tsx](sandbox:///mnt/agents/output/client_src_components_Layout.tsx) | Sidebar + navigation |
| [client/src/pages/Dashboard.tsx](sandbox:///mnt/agents/output/client_src_pages_Dashboard.tsx) | Dashboard with stats |
| [client/src/pages/Tickets.tsx](sandbox:///mnt/agents/output/client_src_pages_Tickets.tsx) | Ticket management |
| [client/src/pages/Customers.tsx](sandbox:///mnt/agents/output/client_src_pages_Customers.tsx) | Customer management |
| [client/src/pages/Suppliers.tsx](sandbox:///mnt/agents/output/client_src_pages_Suppliers.tsx) | Supplier management |
| [client/src/pages/Payments.tsx](sandbox:///mnt/agents/output/client_src_pages_Payments.tsx) | Payments & receipts |
| [client/src/pages/Services.tsx](sandbox:///mnt/agents/output/client_src_pages_Services.tsx) | Service bookings |
| [client/src/pages/Expenses.tsx](sandbox:///mnt/agents/output/client_src_pages_Expenses.tsx) | Expense tracking |
| [client/src/pages/Reports.tsx](sandbox:///mnt/agents/output/client_src_pages_Reports.tsx) | Reports & analytics |
| [client/src/pages/Settings.tsx](sandbox:///mnt/agents/output/client_src_pages_Settings.tsx) | System settings |

### Backend (Express + tRPC)
| File | Purpose |
|------|---------|
| [server/db.ts](sandbox:///mnt/agents/output/server_db.ts) | Database connection |
| [server/db/schema.ts](sandbox:///mnt/agents/output/server_db_schema.ts) | Full database schema |
| [server/_core/index.ts](sandbox:///mnt/agents/output/server_core_index.ts) | Express server |
| [server/trpc/index.ts](sandbox:///mnt/agents/output/server_trpc_index.ts) | tRPC middleware |
| [server/trpc/router.ts](sandbox:///mnt/agents/output/server_trpc_router.ts) | API routes |
| [server/tsconfig.json](sandbox:///mnt/agents/output/server_tsconfig.json) | Server TS config |

### Configuration
| File | Purpose |
|------|---------|
| [package.json](sandbox:///mnt/agents/output/package.json) | Dependencies & scripts |
| [.env.example](sandbox:///mnt/agents/output/.env.example) | Environment variables |
| [drizzle.config.ts](sandbox:///mnt/agents/output/drizzle.config.ts) | Drizzle ORM config |
| [vite.config.ts](sandbox:///mnt/agents/output/vite.config.ts) | Vite build config |

### Database
| File | Purpose |
|------|---------|
| [database_setup.sql](sandbox:///mnt/agents/output/database_setup.sql) | Complete MySQL setup script |

---

## How to Use These Files

### Step 1: Download All Files
Right-click each link → "Save link as..." → Save to correct location

### Step 2: Create Folder Structure
```
fly-universal-erp/
├── client/
│   ├── index.html
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── index.css
│       ├── lib/
│       │   ├── trpc.ts
│       │   └── utils.ts
│       ├── components/
│       │   └── Layout.tsx
│       └── pages/
│           ├── Dashboard.tsx
│           ├── Tickets.tsx
│           ├── Customers.tsx
│           ├── Suppliers.tsx
│           ├── Payments.tsx
│           ├── Services.tsx
│           ├── Expenses.tsx
│           ├── Reports.tsx
│           └── Settings.tsx
├── server/
│   ├── db.ts
│   ├── db/
│   │   └── schema.ts
│   ├── _core/
│   │   └── index.ts
│   ├── trpc/
│   │   ├── index.ts
│   │   └── router.ts
│   └── tsconfig.json
├── package.json
├── .env.example
├── drizzle.config.ts
├── vite.config.ts
└── database_setup.sql
```

### Step 3: Setup Database
```bash
# Run the SQL script in MySQL
mysql -u root -p < database_setup.sql
```

### Step 4: Install & Run
```bash
pnpm install
pnpm db:push
pnpm dev
```

---

## Features Included

✅ **Dashboard** - Real-time stats and quick actions  
✅ **Ticket Sales** - Full CRUD with PNR search  
✅ **Customers** - Profiles and travel history  
✅ **Suppliers** - Wallet and credit tracking  
✅ **Payments** - Incoming/outgoing transactions  
✅ **Services** - Visa, insurance, hotel, tour, transfer  
✅ **Expenses** - Office and operational costs  
✅ **Reports** - Exportable analytics  
✅ **Settings** - General, notifications, security, database  
✅ **Multi-currency** - SAR, AED, INR, USD  

---

## Ready to Deploy!

All files are complete and ready to use. The app includes:
- Responsive sidebar navigation
- Modern UI with Tailwind CSS
- Full tRPC API with type safety
- Complete MySQL database schema
- Sample data for testing

**Download the files and start building! 🚀**
