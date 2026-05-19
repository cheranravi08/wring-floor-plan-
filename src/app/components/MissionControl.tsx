import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { MapPin, Users, TrendingUp, Package, AlertCircle, CheckCircle } from "lucide-react";

export default function MissionControl() {
  const kpis = [
    { label: "PGs Mapped", value: "47", change: "+12 this week", icon: MapPin, color: "blue" },
    { label: "Residents Surveyed", value: "218", change: "+34 this week", icon: Users, color: "green" },
    { label: "Trial Users", value: "51", change: "23% conversion", icon: TrendingUp, color: "yellow" },
    { label: "Repeat Users", value: "19", change: "37% retention", icon: CheckCircle, color: "emerald" },
  ];

  const funnelData = [
    { stage: "PGs Mapped", count: 47, color: "#3b82f6" },
    { stage: "Residents", count: 218, color: "#22c55e" },
    { stage: "Trials", count: 51, color: "#eab308" },
    { stage: "Repeats", count: 19, color: "#10b981" },
  ];

  const executionStatus = [
    { task: "Field Survey - Koramangala", status: "complete", progress: 100 },
    { task: "Housewife Host Onboarding", status: "active", progress: 75 },
    { task: "PG Manager Partnerships", status: "active", progress: 60 },
    { task: "Quality Audit Round 1", status: "pending", progress: 0 },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Mission Control</h1>
        <p className="text-zinc-400">BTM Layout Validation Pilot - Real-time Operations</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi) => {
          const bgColor = kpi.color === "blue" ? "bg-blue-600/10" : kpi.color === "green" ? "bg-green-600/10" : kpi.color === "yellow" ? "bg-yellow-600/10" : "bg-emerald-600/10";
          const iconColor = kpi.color === "blue" ? "text-blue-500" : kpi.color === "green" ? "text-green-500" : kpi.color === "yellow" ? "text-yellow-500" : "text-emerald-500";

          return (
            <div key={kpi.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${bgColor}`}>
                  <kpi.icon className={`w-6 h-6 ${iconColor}`} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{kpi.value}</div>
              <div className="text-sm text-zinc-500 mb-2">{kpi.label}</div>
              <div className="text-xs text-zinc-400">{kpi.change}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Conversion Funnel</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={funnelData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="stage" stroke="#71717a" />
              <YAxis stroke="#71717a" />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46" }}
                labelStyle={{ color: "#fafafa" }}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Key Metrics</h2>
          <div className="space-y-4">
            <div className="border-b border-zinc-800 pb-4">
              <div className="text-sm text-zinc-500 mb-1">Active Hosts</div>
              <div className="text-2xl font-bold">4</div>
            </div>
            <div className="border-b border-zinc-800 pb-4">
              <div className="text-sm text-zinc-500 mb-1">Orders Delivered</div>
              <div className="text-2xl font-bold">76</div>
            </div>
            <div className="border-b border-zinc-800 pb-4">
              <div className="text-sm text-zinc-500 mb-1">Complaint Rate</div>
              <div className="text-2xl font-bold text-green-500">1.8%</div>
            </div>
            <div>
              <div className="text-sm text-zinc-500 mb-1">Monthly GMV Potential</div>
              <div className="text-2xl font-bold text-yellow-500">₹1.4L</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-6">Live Execution Status</h2>
        <div className="space-y-4">
          {executionStatus.map((item) => (
            <div key={item.task} className="border-b border-zinc-800 last:border-0 pb-4 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {item.status === "complete" && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  {item.status === "active" && (
                    <div className="w-5 h-5 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin" />
                  )}
                  {item.status === "pending" && (
                    <AlertCircle className="w-5 h-5 text-zinc-600" />
                  )}
                  <span className="font-medium">{item.task}</span>
                </div>
                <span className="text-sm text-zinc-500">{item.progress}%</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    item.status === "complete"
                      ? "bg-green-500"
                      : item.status === "active"
                      ? "bg-yellow-500"
                      : "bg-zinc-700"
                  }`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-red-600/10 to-red-600/5 border border-red-600/20 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Package className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">BTM 3km Radius Coverage</h3>
            <p className="text-zinc-400 text-sm">
              47 PG properties mapped across Koramangala, BTM 1st Stage, BTM 2nd Stage.
              Next expansion zone: HSR Layout (Week 3-4).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
