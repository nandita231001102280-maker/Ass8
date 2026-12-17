import { useState } from "react";

const CATEGORIES = {
  Expense: ["Food", "Travel", "Education", "Shopping", "Bills", "Other"],
  Income: ["Salary", "Pocket money", "Scholarship", "Other"],
};

export default function EntryForm({ today, onAdd }) {
  const [form, setForm] = useState({ type: "Expense", title: "", amount: "", category: "Food", date: today });
  const change = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value, ...(name === "type" && { category: CATEGORIES[value][0] }) });
  };

  function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAdd({ ...form, title: form.title.trim(), amount: Number(form.amount) });
    setForm({ ...form, title: "", amount: "" });
  }

  return (
    <form className="row" onSubmit={submit}>
      <select name="type" aria-label="Type" value={form.type} onChange={change}>
        <option>Expense</option>
        <option>Income</option>
      </select>
      <input name="title" placeholder="Title" value={form.title} onChange={change} required />
      <input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount" value={form.amount} onChange={change} required />
      <select name="category" aria-label="Category" value={form.category} onChange={change}>
        {CATEGORIES[form.type].map((c) => <option key={c}>{c}</option>)}
      </select>
      <input name="date" type="date" aria-label="Date" value={form.date} onChange={change} required />
      <button>Add</button>
    </form>
  );
}
