# 💰 Expanse Tracker

A clean, lightweight expense tracker built with vanilla HTML, CSS, and JavaScript. 
Track your income and expenses, view a real-time summary of your finances, and manage transactions — all from your browser with no backend required.

---

## ✨ Features

- **Income & Expense Tracking** — Log transactions as either income or expense with a description and amount.
- **Live Financial Summary** — Instantly see your total income, total expenses, and net balance at a glance.
- **Transaction History** — View all transactions in a sortable table with date, description, type, and amount.
- **Delete Transactions** — Remove any transaction with a single click.
- **Persistent Storage** — All data is saved to `localStorage`, so your transactions survive page refreshes and browser restarts.
- **Responsive Design** — Fully responsive layout that works on desktop, tablet, and mobile screens.
- **Zero Dependencies** — No frameworks, no build tools — just pure HTML, CSS, and JS.

---

## 📸 Preview

<p align="center">
  <img src="https://github.com/user-attachments/assets/e5d8afd8-ebb8-4e8f-966f-a99d89fb4cd0" width="500" alt="Preview"/>
</p>

---

## 🚀 Getting Started

All you need is a modern web browser (Chrome, Firefox, Edge, Safari, etc.).

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ruchitgoud/Simple-ExpanseTracker.git
   cd Simple-ExpanseTracker
   ```

2. **Open in browser**
   ```
   Simply open index.html in your browser — no server needed.
   ```

3. **Start tracking!**  
   Add your income and expenses through the form, and watch the summary update in real time.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) | Page structure |
| ![CSS](https://img.shields.io/badge/css-%23663399.svg?style=for-the-badge&logo=css&logoColor=white) | Styling, layout, responsive |
| ![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) | localStorage API, event handling |

---

## 💡 How It Works

1. **Adding a Transaction** — Fill in the description, amount, and select income or expense. Click *Add Transaction* to save.
2. **Summary Updates** — The summary cards (Total Income, Total Expenses, Net Balance) recalculate automatically after every change.
3. **Data Persistence** — Transactions are serialized as JSON and stored in `localStorage`. On page load, existing transactions are restored.
4. **Deleting a Transaction** — Click the *Delete* button on any row to remove it. The summary updates immediately.

---

## 📁 Project Structure

```
TrackMySpend(alpha)/
├── index.html    # Main HTML page (app layout & structure)
├── style.css     # Styling (responsive, clean UI)
├── script.js     # Core logic (transactions, localStorage, DOM updates)
└── README.md     # You are here
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ by <strong>Ruchit Goud</strong>
</p>
