import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";

const COLORS = ["#1f5fae", "#2e7d5b", "#b35c1e", "#8a4fa0", "#b00020", "#5f6b75"];

// Add up amounts that share the same key
function totals(list, key) {
  const result = {};
  list.forEach((e) => (result[e[key]] = (result[e[key]] || 0) + e.amount));
  return Object.entries(result).map(([name, value]) => ({ name, value }));
}

export default function Charts({ entries, income, expense }) {
  const expenses = entries.filter((e) => e.type === "Expense");
  const byCategory = totals(expenses, "category");
  const byDay = totals(expenses, "date").sort((a, b) => a.name.localeCompare(b.name));

  const box = (title, chart) => (
    <article>
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={250}>{chart}</ResponsiveContainer>
    </article>
  );

  return (
    <div className="charts">
      {box("Expenses by category",
        <PieChart>
          <Pie data={byCategory} dataKey="value" nameKey="name" outerRadius={75}>
            {byCategory.map((d, i) => <Cell key={d.name} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      )}
      {box("Income vs expense",
        <BarChart data={[{ name: "Income", value: income }, { name: "Expense", value: expense }]}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#1f5fae" />
        </BarChart>
      )}
      {box("Daily expense trend",
        <LineChart data={byDay}>
          <XAxis dataKey="name" tickFormatter={(d) => d.slice(8)} />
          <YAxis />
          <Tooltip />
          <Line dataKey="value" name="Expense" stroke="#b35c1e" />
        </LineChart>
      )}
    </div>
  );
}
