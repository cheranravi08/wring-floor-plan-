import { TrendingUp, Target, Zap, DollarSign, Users, MapPin } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function InvestorSnapshot() {
  const marketSizing = [
    { label: "TAM", market: "Urban India PG Residents", value: "12M students/professionals", revenue: "₹8,640 Cr/year", description: "720 cr loads @ ₹120 avg" },
    { label: "SAM", market: "Bangalore PG Market", value: "350K residents", revenue: "₹252 Cr/year", description: "21 cr loads @ ₹120 avg" },
    { label: "SOM", market: "BTM + 5 Adjacent Areas", value: "8,200 residents (Y1 target)", revenue: "₹5.9 Cr/year", description: "Year 1 achievable market" },
  ];

  const btmProof = [
    { metric: "Validation Speed", value: "14 days", insight: "PG → repeat users in 2 weeks" },
    { metric: "User Conversion", value: "23%", insight: "Survey → trial (industry: 8-12%)" },
    { metric: "Retention Rate", value: "37%", insight: "Trial → repeat (target: 40%)" },
    { metric: "NPS Score", value: "72", insight: "Strong product-market fit signal" },
    { metric: "CAC", value: "₹180", insight: "Via PG partnerships (sustainable)" },
    { metric: "LTV", value: "₹2,400", insight: "12-month avg (LTV:CAC = 13x)" },
  ];

  const projectionData = [
    { month: "M1", users: 50, gmv: 35000 },
    { month: "M2", users: 120, gmv: 84000 },
    { month: "M3", users: 280, gmv: 196000 },
    { month: "M6", users: 850, gmv: 595000 },
    { month: "M9", users: 1800, gmv: 1260000 },
    { month: "M12", users: 3200, gmv: 2240000 },
  ];

  const unfairAdvantages = [
    { title: "Hyperlocal P2P Model", icon: MapPin, description: "Trust via proximity - hosts are neighbors, not faceless corporations" },
    { title: "Capital Efficient", icon: DollarSign, description: "No washing infrastructure capex - asset-light marketplace" },
    { title: "PG Distribution", icon: Users, description: "Built-in acquisition channel via PG partnerships" },
    { title: "Speed to Market", icon: Zap, description: "Validated in 14 days what competitors take 6 months" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Investor Snapshot</h1>
        <p className="text-zinc-400">Market sizing, BTM proof points, and growth projections</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        {marketSizing.map((market) => (
          <div key={market.label} className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-blue-500" />
              <span className={`px-2 py-1 rounded text-xs font-bold ${
                market.label === "TAM" ? "bg-blue-600/20 text-blue-400" :
                market.label === "SAM" ? "bg-yellow-600/20 text-yellow-400" :
                "bg-green-600/20 text-green-400"
              }`}>
                {market.label}
              </span>
            </div>
            <h3 className="font-bold mb-2">{market.market}</h3>
            <div className="text-2xl font-bold mb-2">{market.value}</div>
            <div className="text-xl font-bold text-green-500 mb-2">{market.revenue}</div>
            <div className="text-xs text-zinc-400">{market.description}</div>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold mb-6">BTM Pilot Proof Points</h2>
        <div className="grid grid-cols-3 gap-6">
          {btmProof.map((proof) => (
            <div key={proof.metric} className="border-l-4 border-green-500 pl-4">
              <div className="text-sm text-zinc-500 mb-1">{proof.metric}</div>
              <div className="text-3xl font-bold mb-2">{proof.value}</div>
              <div className="text-xs text-zinc-400">{proof.insight}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold mb-6">12-Month Growth Projection</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={projectionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="month" stroke="#71717a" />
            <YAxis yAxisId="left" stroke="#71717a" />
            <YAxis yAxisId="right" orientation="right" stroke="#71717a" />
            <Tooltip
              contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46" }}
              labelStyle={{ color: "#fafafa" }}
            />
            <Line yAxisId="left" type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} name="Users" />
            <Line yAxisId="right" type="monotone" dataKey="gmv" stroke="#22c55e" strokeWidth={3} name="GMV (₹)" />
          </LineChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div className="bg-zinc-950 rounded-lg p-4">
            <div className="text-sm text-zinc-500 mb-1">Year 1 Target Users</div>
            <div className="text-2xl font-bold text-blue-500">3,200</div>
            <div className="text-xs text-zinc-400">Across 5 Bangalore localities</div>
          </div>
          <div className="bg-zinc-950 rounded-lg p-4">
            <div className="text-sm text-zinc-500 mb-1">Year 1 Target GMV</div>
            <div className="text-2xl font-bold text-green-500">₹22.4L</div>
            <div className="text-xs text-zinc-400">Monthly run-rate: ₹2.7L by M12</div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-6">Unfair Advantages</h2>
        <div className="grid grid-cols-2 gap-6">
          {unfairAdvantages.map((adv) => (
            <div key={adv.title} className="bg-gradient-to-br from-red-600/10 to-red-600/5 border border-red-600/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <adv.icon className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">{adv.title}</h3>
                  <p className="text-sm text-zinc-400">{adv.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600/10 to-green-600/5 border border-green-600/20 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">Why Now?</h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold mb-3 text-green-500">Market Timing</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>PG population growing 18% YoY in tier-1 cities</span>
              </li>
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Gig economy normalized - consumers trust P2P</span>
              </li>
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Existing solutions either too expensive or unreliable</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3 text-green-500">Execution Proof</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Validated in 14 days - fastest in laundry space</span>
              </li>
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>37% repeat rate proves sticky product</span>
              </li>
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Capital efficient model - ₹5L seed can hit ₹50L ARR</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">The Ask</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="border-l-4 border-red-500 pl-4">
            <div className="text-sm text-zinc-500 mb-1">Seed Round</div>
            <div className="text-3xl font-bold text-red-500">₹25L</div>
            <div className="text-xs text-zinc-400 mt-2">6-month runway to ₹1 Cr ARR</div>
          </div>
          <div className="border-l-4 border-yellow-500 pl-4">
            <div className="text-sm text-zinc-500 mb-1">Use of Funds</div>
            <div className="text-sm mt-2 space-y-1">
              <div>• 40% field ops team (3 ppl)</div>
              <div>• 30% host acquisition</div>
              <div>• 20% tech (app v2)</div>
              <div>• 10% working capital</div>
            </div>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <div className="text-sm text-zinc-500 mb-1">6-Month Targets</div>
            <div className="text-sm mt-2 space-y-1">
              <div>• 850 active users</div>
              <div>• 5 Bangalore areas</div>
              <div>• ₹1 Cr ARR run-rate</div>
              <div>• Series A ready metrics</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
