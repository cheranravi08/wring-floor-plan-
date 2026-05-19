import { CheckCircle, XCircle, Activity } from "lucide-react";

export default function HostNetwork() {
  const hosts = [
    {
      name: "Lakshmi Aunty",
      type: "Housewife",
      area: "BTM 2nd Stage",
      machines: 2,
      capacity: "15 kg/day",
      quality: 9.4,
      utilization: 87,
      orders: 34,
      status: "active",
      earnings: "₹12,400"
    },
    {
      name: "Ramesh Dhobi",
      type: "Professional Dhobi",
      area: "Koramangala 6th Block",
      machines: 3,
      capacity: "25 kg/day",
      quality: 8.8,
      utilization: 92,
      orders: 28,
      status: "active",
      earnings: "₹18,600"
    },
    {
      name: "Meena Ben",
      type: "Housewife",
      area: "BTM 1st Stage",
      machines: 1,
      capacity: "10 kg/day",
      quality: 9.1,
      utilization: 65,
      orders: 9,
      status: "active",
      earnings: "₹5,800"
    },
    {
      name: "Kumar Ironing",
      type: "Professional Dhobi",
      area: "HSR Layout",
      machines: 2,
      capacity: "20 kg/day",
      quality: 7.9,
      utilization: 45,
      orders: 5,
      status: "active",
      earnings: "₹3,200"
    },
    {
      name: "Priya Homemaker",
      type: "Housewife",
      area: "Koramangala 7th Block",
      machines: 2,
      capacity: "12 kg/day",
      quality: 8.5,
      utilization: 0,
      orders: 0,
      status: "inactive",
      earnings: "₹0"
    },
  ];

  const getStatusBadge = (status: string) => {
    if (status === "active") {
      return (
        <div className="flex items-center gap-1.5 text-green-500">
          <CheckCircle className="w-4 h-4" />
          <span className="text-xs font-medium">Active</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1.5 text-zinc-500">
        <XCircle className="w-4 h-4" />
        <span className="text-xs font-medium">Inactive</span>
      </div>
    );
  };

  const getQualityColor = (score: number) => {
    if (score >= 9) return "text-green-500";
    if (score >= 8) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Host Network</h1>
        <p className="text-zinc-400">Supply-side capacity and performance tracking</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Total Hosts</div>
          <div className="text-2xl font-bold">5</div>
          <div className="text-xs text-zinc-400 mt-1">4 active, 1 inactive</div>
        </div>
        <div className="bg-zinc-900 border border-green-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Total Capacity</div>
          <div className="text-2xl font-bold text-green-500">82 kg/day</div>
          <div className="text-xs text-zinc-400 mt-1">Across all hosts</div>
        </div>
        <div className="bg-zinc-900 border border-yellow-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Avg Utilization</div>
          <div className="text-2xl font-bold text-yellow-500">72%</div>
          <div className="text-xs text-zinc-400 mt-1">Of total capacity</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Avg Quality Score</div>
          <div className="text-2xl font-bold text-green-500">8.7</div>
          <div className="text-xs text-zinc-400 mt-1">Customer ratings</div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950">
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Host Name</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Type</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Area</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Machines</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Capacity</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Quality</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Utilization</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Orders</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Status</th>
                <th className="text-right p-4 text-sm font-medium text-zinc-400">Earnings</th>
              </tr>
            </thead>
            <tbody>
              {hosts.map((host, idx) => (
                <tr key={idx} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 font-medium">{host.name}</td>
                  <td className="p-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${
                      host.type === "Housewife"
                        ? "bg-purple-600/20 text-purple-400"
                        : "bg-blue-600/20 text-blue-400"
                    }`}>
                      {host.type}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-zinc-400">{host.area}</td>
                  <td className="p-4 text-sm">{host.machines}</td>
                  <td className="p-4 text-sm">{host.capacity}</td>
                  <td className="p-4">
                    <span className={`font-bold ${getQualityColor(host.quality)}`}>
                      {host.quality}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-zinc-800 rounded-full h-2 w-16">
                        <div
                          className={`h-2 rounded-full ${
                            host.utilization >= 80 ? "bg-green-500" :
                            host.utilization >= 50 ? "bg-yellow-500" : "bg-red-500"
                          }`}
                          style={{ width: `${host.utilization}%` }}
                        />
                      </div>
                      <span className="text-sm w-10 text-right">{host.utilization}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{host.orders}</td>
                  <td className="p-4">{getStatusBadge(host.status)}</td>
                  <td className="p-4 text-right font-medium">{host.earnings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-purple-600/10 to-purple-600/5 border border-purple-600/20 rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold mb-2">Housewife Hosts</h3>
              <p className="text-sm text-zinc-400">
                Higher quality scores, flexible capacity
              </p>
            </div>
            <Activity className="w-8 h-8 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-purple-500">3 active</div>
          <div className="text-sm text-zinc-400 mt-1">37 kg/day capacity</div>
        </div>

        <div className="bg-gradient-to-br from-blue-600/10 to-blue-600/5 border border-blue-600/20 rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold mb-2">Professional Dhobis</h3>
              <p className="text-sm text-zinc-400">
                Higher volume, commercial setup
              </p>
            </div>
            <Activity className="w-8 h-8 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-blue-500">2 active</div>
          <div className="text-sm text-zinc-400 mt-1">45 kg/day capacity</div>
        </div>

        <div className="bg-gradient-to-br from-red-600/10 to-red-600/5 border border-red-600/20 rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold mb-2">Expansion Need</h3>
              <p className="text-sm text-zinc-400">
                To hit 100 users, need 5 more hosts
              </p>
            </div>
            <Activity className="w-8 h-8 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-red-500">+5 hosts</div>
          <div className="text-sm text-zinc-400 mt-1">Target by Week 4</div>
        </div>
      </div>
    </div>
  );
}
