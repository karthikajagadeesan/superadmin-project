# Common Super Admin Application – Requirement Description

---

## 1. Overview

The **Common Super Admin Application** is a centralized administration panel designed to manage multiple applications from a single interface. The basic authentication system (login and signup) is already implemented.

The goal is to provide one unified Super Admin panel capable of controlling and overseeing multiple connected applications such as:

- **Booking App**
- **Ticketing App**
- Other future applications

---

## 2. Core Objectives

| Objective | Description |
|---|---|
| Centralized Management | One panel to manage all integrated applications |
| User Synchronization | Users created in Super Admin are synced to connected app databases |
| API Exposure | Super Admin exposes APIs consumed by each connected application backend |
| Application Overview | Per-app dashboards with statistics and management controls |
| Modular Architecture | New apps can be added without changing the core system |

---

## 3. Expected Workflow

### 3.1 User Creation & Synchronization

1. Admin creates a user in the Super Admin App.
2. The Super Admin App triggers an API call to the connected application (e.g., Booking App).
3. The same user record is created in the connected application's database.
4. Any user updates or deletions should also propagate to connected apps.

### 3.2 API Communication

- The Super Admin App **exposes APIs**.
- Each application backend (e.g., Booking App backend) **connects to those APIs**.
- Communication follows a secure, authenticated API contract between systems.

### 3.3 Admin Capabilities

Through the Super Admin panel, the admin should be able to:

- **Create Users** – Add new users and sync them to connected apps
- **Manage Users** – Edit, deactivate, or delete users across apps
- **Access Application Data** – View and interact with data from each connected app
- **View Application Overview** – See statistics and summaries per app (e.g., total bookings, active tickets)

---

## 4. Application Selection UI

The Super Admin interface must include an **Application Selector** section that lists all integrated apps:

- Booking App
- Ticketing App
- Other integrated apps (expandable)

### Behavior on App Selection

When the admin clicks on an application (e.g., **Booking App**), the dashboard must display:

| Section | Content |
|---|---|
| Overview | Booking App statistics (total bookings, revenue, active users, etc.) |
| Users | List of users belonging to the Booking App |
| Management | Booking-specific features (e.g., manage schedules, cancel bookings) |
| Settings | Booking App configuration options |

---

## 5. Code Structure

The codebase must follow a **modular and component-based** architecture. Each application has its own isolated component folder that is imported into the main app routing system.

### 5.1 Folder Structure

```
/components
   /booking-app
      BookingDashboard.tsx       # Overview stats and charts
      BookingUsers.tsx           # User list and management
      BookingSettings.tsx        # App-specific settings

   /ticketing-app
      TicketDashboard.tsx        # Ticketing overview
      TicketUsers.tsx            # Ticket user management
      TicketSettings.tsx         # Ticketing settings

   /shared
      AppCard.tsx                # Reusable app selector card
      UserTable.tsx              # Shared user table component
      StatWidget.tsx             # Shared stat/KPI widget

    /sidebar
       theme-toggle.tsx
       sidebar-item.tsx

/app
      page.tsx                   # Main Super Admin dashboard

   /booking
      page.tsx                   # Booking App route (imports BookingDashboard, etc.)

   /ticketing
      page.tsx                   # Ticketing App route (imports TicketDashboard, etc.)

   /users
      page.tsx                   # Global user management

/lib
   /api
      superAdminApi.ts           # Core API client for Super Admin
      bookingApi.ts              # Booking App API connector
      ticketingApi.ts            # Ticketing App API connector

/types
   app.type.ts                  # Shared TypeScript types/interfaces
   user.type.ts
   database-type.ts
   general-type.ts
```

### 5.2 Modularity Rules

- **Each app module is self-contained** – its own components, logic, and API connector.
- **The core Super Admin system handles routing** and renders the appropriate module.
- **Adding a new application** requires only:
  1. Creating a new component folder under `/components/<new-app>/`
  2. Adding a new route under `/app/<new-app>/page.tsx`
  3. Registering the app in the central app registry/config
- **No changes to the core system** are needed when integrating new apps.

### 5.3 App Registry Example

```typescript
// config/apps.config.ts

export const REGISTERED_APPS = [
  {
    id: "booking-app",
    name: "Booking App",
    icon: "calendar",
    route: "/booking",
    apiBaseUrl: process.env.BOOKING_APP_API_URL,
  },
  {
    id: "ticketing-app",
    name: "Ticketing App",
    icon: "ticket",
    route: "/ticketing",
    apiBaseUrl: process.env.TICKETING_APP_API_URL,
  },
  // Add new apps here only
];
```

---

## 6. UI Requirements

The UI should be **modern, clean, and intuitive**, enabling the admin to navigate and manage with ease.

### 6.1 Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│  SIDEBAR              │  MAIN CONTENT AREA              │
│                       │                                 │
│  [Super Admin Logo]   │  [App Dashboard / Overview]     │
│                       │                                 │
│  > Dashboard          │                                 │
│  > Applications       │                                 │
│     - Booking App     │                                 │
│     - Ticketing App   │                                 │
│  > Users              │                                 │
│  > Settings           │                                 │
│                       │                                 │
└───────────────────────┴─────────────────────────────────┘
```

### 6.2 Key UI Components

| Component | Description |
|---|---|
| App Selector Cards | Visual cards for each connected app with icon, name, and quick stats |
| Dynamic Dashboard | Changes content based on selected application |
| User Management Table | Searchable, filterable table with inline actions |
| KPI / Stat Widgets | Summary widgets (e.g., total users, active sessions) |
| Navigation Sidebar | Collapsible sidebar with app-level navigation |
| Breadcrumb Navigation | Contextual path indicator for deep navigation |
| Notification System | Alerts for sync failures, API errors, or admin actions |

### 6.3 Design Principles

- **Consistent color theming** per application (e.g., Booking App uses blue, Ticketing App uses green)
- **Responsive design** for desktop and tablet viewports
- **Loading states** and skeleton screens during API data fetches
- **Empty states** with actionable prompts when no data is available
- **Role-aware UI** – future-proof for multi-role admin support

---

## 7. API Design Guidelines

### 7.1 Super Admin Exposed Endpoints (Examples)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/users` | Create a user (triggers sync to connected apps) |
| `GET` | `/api/users` | List all users |
| `PUT` | `/api/users/:id` | Update a user |
| `DELETE` | `/api/users/:id` | Delete a user |
| `GET` | `/api/apps` | List all registered applications |
| `GET` | `/api/apps/:appId/overview` | Get overview stats for a specific app |
| `GET` | `/api/apps/:appId/users` | Get users for a specific app |

### 7.2 Connected App Integration Contract

Each connected application must implement:

- A **webhook or API endpoint** to receive user create/update/delete events from Super Admin.
- An **overview stats endpoint** that Super Admin can poll for dashboard data.
- **Authentication** via API keys or JWT tokens shared securely between systems.

---

## 8. Technology Stack (Recommended)

| Layer | Technology |
|---|---|
| Frontend Framework | Next.js (App Router) with TypeScript |
| UI Components | Tailwind CSS + shadcn/ui or similar |
| State Management | Zustand or React Context |
| API Communication | Axios or native fetch with typed API clients |
| Authentication | Already implemented (extend as needed) |
| Backend (Super Admin) | Node.js / Next.js API Routes or dedicated Express service |
| Database | PostgreSQL or MongoDB (for Super Admin data) |

---

## 9. Future Considerations

- **Role-Based Access Control (RBAC)** – Different admin roles with scoped permissions per app
- **Audit Logs** – Track all admin actions across apps
- **App Health Monitoring** – Real-time status indicators for each connected application
- **Bulk User Operations** – Import/export users across applications
- **Two-Factor Authentication (2FA)** – Enhanced security for Super Admin access
- **Plugin/Extension System** – Formalized SDK for third-party app integration

---

## 10. Summary

The Common Super Admin Application serves as the **single source of truth** for user management and operational oversight across all connected applications. By following a modular architecture and clean API contract, the system remains extensible — new applications can be onboarded with minimal effort while the core Super Admin platform stays stable and maintainable.

---

*Document Version: 1.0 | Status: Draft | Last Updated: March 2026*