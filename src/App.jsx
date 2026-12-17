import { useEffect, useState } from "react";
import EntryForm from "./components/EntryForm.jsx";
import Charts from "./components/Charts.jsx";

const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

function load() {
  try {
    return JSON.parse(localStorage.getItem("entries")) ?? [];
  } catch {
    return [];
  }
}

export default function App() {
  const [entries, setEntries] = useState(load);
  const [month, setMonth] = useState(today.slice(0, 7));
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => localStorage.setItem("entries", JSON.stringify(entries)), [entries]);

  const monthly = entries.filter((e) => e.date.startsWith(month));
  const sum = (type) => monthly.filter((e) => e.type === type).reduce((s, e) => s + e.amount, 0);
  const income = sum("Income");
  const expense = sum("Expense");
  const categories = ["All", ...new Set(entries.map((e) => e.category))];
  const visible = monthly.filter(
    (e) =>
      (category === "All" || e.category === category) &&
      e.title.toLowerCase().includes(search.toLowerCase())
  );

  function exportCSV() {
    // Quote text and neutralise values a spreadsheet would read as formulas
    const cell = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const rows = visible.map((e) => [e.date, e.type, e.category, e.title, e.amount].map(cell).join(","));
    const csv = ["Date,Type,Category,Title,Amount", ...rows].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    link.download = `expenses-${month}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <main>
      <h1>Expense Tracker</h1>
      <EntryForm today={today} onAdd={(e) => setEntries([...entries, { ...e, id: Date.now() }])} />

      <h2>Monthly summary</h2>
      <input type="month" aria-label="Month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} />
      <p>Income: ₹{income} | Expense: ₹{expense} | Balance: ₹{income - expense}</p>
      <Charts entries={monthly} income={income} expense={expense} />

      <h2>Records</h2>
      <div className="row">
        <input aria-label="Search" placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Category filter" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button onClick={exportCSV} disabled={visible.length === 0}>Export CSV</button>
      </div>
      {visible.length === 0 && <p>No records found.</p>}
      {visible.map((e) => (
        <div className="item" key={e.id}>
          <span>{e.date}, {e.title} ({e.category}), {e.type}: ₹{e.amount}</span>
          <button onClick={() => setEntries(entries.filter((x) => x.id !== e.id))}>Delete</button>
        </div>
      ))}
    </main>
  );
}
