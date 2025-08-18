# 💸 Expenses Tracker (Frontend Only)

A **React + Vite + Tailwind** Expenses Tracker with **localStorage persistence**, animations, charts, and a polished UI — purpose-built for fast internship screening demos.

## 🚀 Features
- React (Vite) + TailwindCSS + custom utilities
- Dark/Light mode (persisted)
- Mock Auth (Login/Register → saved to localStorage)
- Add / Edit / Delete expenses
- Filters: text, category, date range
- Summary dashboard with **Recharts** (pie + bar)
- Smooth animations with **Framer Motion**
- Toast notifications with **react-hot-toast**
- Fully responsive, mobile-first
- Clean folder structure & comments

## 🛠️ Setup
```bash
npm install
npm run dev
```
Open the printed URL (usually http://localhost:5173).

## 🧠 Notes
- All data is stored in `localStorage`, scoped per logged-in email, under the key: `et:<email>`.
- No backend required.

## 📁 Structure
```
src/
 ├── components/
 ├── context/
 ├── hooks/
 ├── pages/
 ├── styles.css
 ├── App.jsx
 └── main.jsx
```

## 🧪 Demo Users
- Register any email/password. Data is isolated by email.

## ✅ Roadmap (if you want extra polish)
- CSV export, import
- Recurring expenses
- Multi-currency
- PWA install
