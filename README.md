# 💰 Expanse Tracker

A clean, lightweight expense tracker built with vanilla HTML, CSS, and JavaScript. Track your income and expenses, view a real-time summary of your finances, and manage transactions — all from your browser with no backend required.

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

| Summary Dashboard | Transaction Form | Transaction List |
|---|---|---|
| Total Income, Expenses & Net Balance cards | Add new transactions with description, amount & type | Tabular history with delete actions |

---

## 🚀 Getting Started

All you need is a modern web browser (Chrome, Firefox, Edge, Safari, etc.).

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ruchitgoud/BasicExpanseTracker-PC.git
   cd BasicExpanseTracker-PC
   ```

2. **Open in browser**
   ```
   Simply open index.html in your browser — no server needed.
   ```

3. **Start tracking!**  
   Add your income and expenses through the form, and watch the summary update in real time.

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

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Styling, Flexbox layout, responsive media queries |
| **JavaScript (ES6+)** | localStorage API, event handling |

---

## 💡 How It Works

1. **Adding a Transaction** — Fill in the description, amount, and select income or expense. Click *Add Transaction* to save.
2. **Summary Updates** — The summary cards (Total Income, Total Expenses, Net Balance) recalculate automatically after every change.
3. **Data Persistence** — Transactions are serialized as JSON and stored in `localStorage`. On page load, existing transactions are restored.
4. **Deleting a Transaction** — Click the *Delete* button on any row to remove it. The summary updates immediately.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ by <strong>Ruchit Goud</strong>
</p>
