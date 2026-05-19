import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function ValidationFunnel() {
  const funnelData = [
    { stage: "PGs Mapped", count: 47, conversion: 100, color: "#3b82f6" },
    { stage: "Residents Surveyed", count: 218, conversion: 463, color: "#22c55e" },
    { stage: "Trial Users", count: 51, conversion: 23, color: "#eab308" },
    { stage: "Repeat Users", count: 19, conversion: 37, color: "#10b981" },
    { stage: "Referrals Made", count: 7, conversion: 37, color: "#8b5cf6" },
  ];

  const weeklyProgress = [
    { week: "W1", mapped: 8, surveyed: 42, trials: 0, repeats: 0 },
    { week: "W2", mapped: 15, surveyed: 89, trials: 12, repeats: 0 },
    { week: "W3", mapped: 24, surveyed: 87, trials: 27, repeats: 8 },
    { week: "Current", mapped: 0, surveyed: 0, trials: 12, repeats: 11 },
  ];

  const conversionMetrics = [
    { metric: "PG → Survey Rate", value: "463%", trend: "up", detail: "4.6 residents per PG" },
    { metric: "Survey → Trial", value: "23%", trend: "up", detail: "51/218 converted" },
    { metric: "Trial → Repeat", value: "37%", trend: "up", detail: "19/51 came back" },
    { metric: "Repeat → Referral", value: "37%", trend: "neutral", detail: "7/19 referred others" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Validation Funnel</h1>
        <p className="text-zinc-400">User acquisition and retention metrics</p>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Conversion Funnel</h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={funnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis type="number" stroke="#71717a" />
              <YAxis type="category" dataKey="stage" stroke="#71717a" width={150} />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46" }}
                labelStyle={{ color: "#fafafa" }}
              />
              <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Weekly Progress</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="week" stroke="#71717a" />
              <YAxis stroke="#71717a" />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46" }}
                labelStyle={{ color: "#fafafa" }}
              />
              <Line type="monotone" dataKey="mapped" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="surveyed" stroke="#22c55e" strokeWidth={2} />
              <Line type="monotone" dataKey="trials" stroke="#eab308" strokeWidth={2} />
              <Line type="monotone" dataKey="repeats" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        {conversionMetrics.map((metric) => (
          <div key={metric.metric} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="text-sm text-zinc-500">{metric.metric}</div>
              {metric.trend === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
              {metric.trend === "down" && <TrendingDown className="w-4 h-4 text-red-500" />}
            </div>
            <div className={`text-2xl font-bold mb-1 ${
              metric.trend === "up" ? "text-green-500" : "text-zinc-100"
            }`}>
              {metric.value}
            </div>
            <div className="text-xs text-zinc-400">{metric.detail}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="font-bold mb-4">Top Acquisition Channel</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">PG Manager Referrals</span>
              <span className="font-bold text-green-500">42%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Word of Mouth</span>
              <span className="font-bold text-yellow-500">31%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Field Survey</span>
              <span className="font-bold text-blue-500">27%</span>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="font-bold mb-4">Retention Cohort</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Week 1 Users</span>
              <span className="font-bold">8 → 3 active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Week 2 Users</span>
              <span className="font-bold">27 → 12 active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Week 3 Users</span>
              <span className="font-bold">16 → 4 active</span>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="font-bold mb-4">Churn Reasons</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Quality Issues</span>
              <span className="font-bold text-red-500">4 users</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Moved Out of Area</span>
              <span className="font-bold text-yellow-500">3 users</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Price Sensitive</span>
              <span className="font-bold text-zinc-500">2 users</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600/10 to-green-600/5 border border-green-600/20 rounded-xl p-6">
        <h3 className="font-bold text-lg mb-4">Validation Success Metrics</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm text-zinc-400 mb-3">Strong Signals</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>37% repeat rate validates product-market fit</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Organic referrals happening without incentives</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>1.8% complaint rate shows quality control works</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm text-zinc-400 mb-3">Areas to Improve</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-yellow-500">!</span>
                <span>Survey → trial at 23% needs improvement (target: 30%)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500">!</span>
                <span>Quality issues causing 44% of churn - fix via audits</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500">!</span>
                <span>Need more hosts to reduce turnaround time</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
