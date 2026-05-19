import { Outlet, NavLink } from "react-router";
import { Target, Map, Building2, Users, Radar, TrendingUp, Calendar, AlertTriangle, DollarSign } from "lucide-react";

export default function RootLayout() {
  const navItems = [
    { to: "/", icon: Target, label: "Mission Control", end: true },
    { to: "/territory", icon: Map, label: "Territory" },
    { to: "/pg-intelligence", icon: Building2, label: "PG Intel" },
    { to: "/hosts", icon: Users, label: "Hosts" },
    { to: "/competitors", icon: Radar, label: "Competitors" },
    { to: "/funnel", icon: TrendingUp, label: "Funnel" },
    { to: "/execution", icon: Calendar, label: "Execution" },
    { to: "/risks", icon: AlertTriangle, label: "Risks" },
    { to: "/investor", icon: DollarSign, label: "Investor" },
  ];

  return (
    <div className="h-screen bg-zinc-950 text-zinc-100 flex">
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col">
        <div className="p-6 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center font-bold text-lg">
              W
            </div>
            <div>
              <h1 className="font-bold text-xl">WRINGG</h1>
              <p className="text-xs text-zinc-500">BTM PILOT OPS</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-red-600 text-white"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="bg-zinc-800 rounded-lg p-3">
            <div className="text-xs text-zinc-500 uppercase">Status</div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-500">LIVE</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
