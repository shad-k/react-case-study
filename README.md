# 🧠 React Issue Board

A Kanban-style issue board built with **React** and **TypeScript**, showcasing frontend architecture, state management, and rich user interaction — built as part of a hiring assignment.

---

## 🚀 Features

### 🧭 Core Functionality

- 🗂️ Three-column board: **Backlog**, **In Progress**, **Done**
- 🔀 **Drag & Drop** issues between columns (admin-only)
- 🔄 **Optimistic updates** with 5s **undo rollback**
- 🔍 **Live search** (title & tags), **filter** (assignee & severity)
- 🧮 **Custom sort** based on priority score:
```
score = severity * 10 + (daysSinceCreated * -1) + userDefinedRank
```
- 📋 **Pagination** per column (5 issues per page)
- 🔐 **Role-based access**:  
- `admin`: full control  
- `contributor`: read-only view

---

### 💡 Enhancements

- 🕒 **Polling** with configurable interval (default: 10s)
- ⚙️ **Settings Page** to change polling interval
- 🔁 **Retry with exponential backoff** on update failures
- ⚠️ **Error toast** when updates fail and rollback
- 🌙 **Dark mode** toggle (persisted in `localStorage`)
- 📌 **Recently accessed issues sidebar** (top 5, `localStorage` backed)

---

## 🛠️ Tech Stack

- **React + TypeScript**
- **Zustand** for state management
- **@dnd-kit/core** for drag and drop
- **React Router** for routing
- **Custom CSS** (no UI libraries)

---

## 📦 Getting Started

```bash
npm install
npm start
```

---

## 👩‍💻 User Context
User info is mocked in src/constants/currentUser.ts:

```ts
export const currentUser = {
  name: 'Alice',
  role: 'admin', // or 'contributor'
};
```

---

## 🧪 Testing (Bonus)
```bash
npm test
```

---

## 🧹 Notes
- Fully client-side, built on top of starter boilerplate provided in assignment.
- No additional UI libraries used (as per instructions).
- All data is fetched from mock API with simulated latency & errors.

---

## ✅ Highlights That Demonstrate My Expertise
- Architected clean component hierarchy with clear separation of concerns.
- Implemented Zustand store from scratch with rollback support, persistent settings, and derived UI state.
- Handled real-world failures via optimistic UI, rollback, retry, and user feedback.
- Delivered feature-complete UI under realistic time constraints.

---

✨ Thank you for reviewing this assignment. I'm excited about the opportunity and happy to walk through the implementation if needed!
