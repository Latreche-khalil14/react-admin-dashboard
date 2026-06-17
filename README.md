<div align="center">

# 🚀 Admin Dashboard

### A full-featured enterprise admin panel built with React 18 & Material UI

[![React](https://img.shields.io/badge/React-18.2-61dafb?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-4.2-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![MUI](https://img.shields.io/badge/MUI-v5-007fff?style=for-the-badge&logo=mui&logoColor=white)](https://mui.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> A modern, responsive admin dashboard featuring authentication, real-time data visualization, team management, calendar integration, and dark/light mode — all with zero backend required.

[🔗 Live Demo](#) • [📸 Screenshots](#-screenshots) • [⚙️ Installation](#️-installation) • [✨ Features](#-features)

</div>

---

## 📸 Screenshots

| Login Page | Dashboard |
|:---:|:---:|
| *Sign in with enterprise credentials* | *Real-time analytics overview* |

| Team Management | Calendar |
|:---:|:---:|
| *Full CRUD operations* | *Event scheduling & tracking* |

---

## ✨ Features

### 🔐 Authentication System
- **Login & Register** with client-side form validation
- **Local user database** stored in `localStorage` (no backend required)
- **Protected routes** — unauthenticated users are redirected automatically
- **Session persistence** — stay logged in across page refreshes
- Default admin account pre-seeded on first load

### 📊 Dashboard & Analytics
- **KPI cards** with trend indicators (revenue, users, transactions, traffic)
- **Bar Chart** — monthly revenue breakdown (Nivo)
- **Line Chart** — time-series analytics (Nivo)
- **Pie Chart** — category distribution (Nivo)
- **Geography Map** — worldwide traffic heatmap (Nivo Geo)

### 👥 Team Management
- Full **CRUD** — add, edit, delete team members
- Data fetched from **JSONPlaceholder API** (REST)
- **MUI DataGrid** with sorting, filtering, and pagination
- Persistent changes stored in `localStorage`

### 📋 Contacts & Invoices
- Contacts directory with searchable DataGrid
- Invoices list with payment status badges

### 📅 Calendar
- **FullCalendar** integration (Day / Week / Month views)
- Add and delete events via interactive click
- Events persisted in `localStorage`

### 🎨 UI/UX
- **Dark / Light mode** toggle with persistent preference
- Fully **responsive** layout (mobile → desktop)
- Collapsible sidebar with smooth animations
- Consistent design system using MUI theming

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 18 + Vite 4 |
| **UI Library** | Material UI v5 (MUI) |
| **Charts** | Nivo (Bar, Line, Pie, Geo) |
| **Calendar** | FullCalendar v6 |
| **Routing** | React Router DOM v6 |
| **Data Grid** | MUI X DataGrid |
| **State** | React useState / useContext |
| **Storage** | localStorage (simulated DB) |
| **Styling** | MUI `sx` prop + Emotion |
| **Build Tool** | Vite |

---

## ⚙️ Installation

### Prerequisites
- Node.js `v16+`
- npm `v8+`

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/admin-dashboard.git

# 2. Navigate into the project directory
cd admin-dashboard

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔑 Default Credentials

On first launch, an admin account is automatically created:

| Field | Value |
|-------|-------|
| **Email** | `admin@acme.com` |
| **Password** | `admin123` |

> You can register additional accounts via the Register page. All accounts are stored in your browser's `localStorage`.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── SideBar.jsx          # Collapsible navigation drawer
│   └── TopBar.jsx           # App bar with mode toggle & user avatar
├── page/
│   ├── 1-dashboard/         # Main analytics dashboard
│   ├── 2-team/              # Team management (CRUD)
│   ├── 3-contacts/          # Contacts directory
│   ├── 4-invoices/          # Invoices list
│   ├── 5-form/              # Profile form
│   ├── 6-calendar/          # FullCalendar integration
│   ├── 7-faq/               # FAQ accordion
│   ├── 8-barChart/          # Bar chart page
│   ├── 9-pieChart/          # Pie chart page
│   ├── 10-lineChart/        # Line chart page
│   ├── 11-geography/        # Geography map
│   └── login/               # Authentication (Login + Register)
├── App.jsx                  # Root layout, theme, auth guard
├── theme.jsx                # MUI design tokens
└── main.jsx                 # Router configuration
```

---

## 🌐 Pages Overview

| Route | Page | Description |
|-------|------|-------------|
| `/login` | Login / Register | Authentication |
| `/` | Dashboard | KPIs & charts overview |
| `/team` | Team | Manage team members |
| `/contacts` | Contacts | Contact directory |
| `/invoices` | Invoices | Invoice records |
| `/form` | Profile Form | User profile editing |
| `/calendar` | Calendar | Event scheduling |
| `/faq` | FAQ | Frequently asked questions |
| `/bar` | Bar Chart | Revenue bar chart |
| `/pie` | Pie Chart | Pie distribution chart |
| `/line` | Line Chart | Time-series line chart |
| `/geography` | Geography | World heatmap |

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Drag and drop the /dist folder to netlify.com/drop
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ using React & Material UI

⭐ **Star this repo** if you found it helpful!

</div>
