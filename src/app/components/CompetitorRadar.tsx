import { Target, TrendingDown, Shield } from "lucide-react";

export default function CompetitorRadar() {
  const competitors = [
    {
      name: "Local Dhobi Ramesh",
      type: "Traditional",
      area: "BTM 1st Stage",
      pricing: "₹60/kg wash",
      turnaround: "3-4 days",
      weakness: "Inconsistent quality, no tracking",
      customers: "~50",
      threat: "Low",
      strategy: "Quality + speed advantage"
    },
    {
      name: "QuickWash BTM",
      type: "Local Shop",
      area: "BTM 2nd Stage",
      pricing: "₹80/kg wash+iron",
      turnaround: "2 days",
      weakness: "Higher price, limited hours",
      customers: "~30",
      threat: "Medium",
      strategy: "Compete on convenience"
    },
    {
      name: "UClean App",
      type: "App-based",
      area: "Bangalore-wide",
      pricing: "₹100/kg premium",
      turnaround: "24-48 hrs",
      weakness: "High prices, min order ₹300",
      customers: "1200+",
      threat: "High",
      strategy: "Undercut pricing by 30%"
    },
    {
      name: "Washio Express",
      type: "App-based",
      area: "Koramangala only",
      pricing: "₹90/kg",
      turnaround: "24 hrs",
      weakness: "Limited coverage, app bugs",
      customers: "~400",
      threat: "Medium",
      strategy: "Better UX, reliability"
    },
    {
      name: "College Gate Ironing",
      type: "Traditional",
      area: "Koramangala 6th Block",
      pricing: "₹10/piece iron",
      turnaround: "Same day",
      weakness: "No pickup/delivery",
      customers: "~80",
      threat: "Low",
      strategy: "Full-service offering"
    },
    {
      name: "Mr. Wash Dry Clean",
      type: "Dry Cleaner",
      area: "HSR Layout",
      pricing: "₹150-300/piece",
      turnaround: "3-5 days",
      weakness: "Only dry clean, expensive",
      customers: "~100",
      threat: "Low",
      strategy: "Different market segment"
    },
  ];

  const getThreatBadge = (threat: string) => {
    switch (threat) {
      case "High":
        return <span className="px-2 py-1 rounded text-xs bg-red-600/20 text-red-400">High Threat</span>;
      case "Medium":
        return <span className="px-2 py-1 rounded text-xs bg-yellow-600/20 text-yellow-400">Med Threat</span>;
      case "Low":
        return <span className="px-2 py-1 rounded text-xs bg-green-600/20 text-green-400">Low Threat</span>;
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Competitor Radar</h1>
        <p className="text-zinc-400">Competitive intelligence and attack strategy</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Total Competitors</div>
          <div className="text-2xl font-bold">12</div>
          <div className="text-xs text-zinc-400 mt-1">In 3km radius</div>
        </div>
        <div className="bg-zinc-900 border border-red-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">High Threat</div>
          <div className="text-2xl font-bold text-red-500">2</div>
          <div className="text-xs text-zinc-400 mt-1">App-based services</div>
        </div>
        <div className="bg-zinc-900 border border-yellow-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Our Price Advantage</div>
          <div className="text-2xl font-bold text-green-500">30%</div>
          <div className="text-xs text-zinc-400 mt-1">Cheaper than apps</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Traditional Players</div>
          <div className="text-2xl font-bold">8</div>
          <div className="text-xs text-zinc-400 mt-1">Easy to displace</div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950">
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Competitor</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Type</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Area</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Pricing</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Turnaround</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Key Weakness</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Customers</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Threat Level</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((comp, idx) => (
                <tr key={idx} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 font-medium">{comp.name}</td>
                  <td className="p-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${
                      comp.type === "App-based"
                        ? "bg-red-600/20 text-red-400"
                        : comp.type === "Local Shop"
                        ? "bg-yellow-600/20 text-yellow-400"
                        : "bg-zinc-700 text-zinc-400"
                    }`}>
                      {comp.type}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-zinc-400">{comp.area}</td>
                  <td className="p-4 text-sm font-medium">{comp.pricing}</td>
                  <td className="p-4 text-sm text-zinc-400">{comp.turnaround}</td>
                  <td className="p-4 text-sm text-zinc-400">{comp.weakness}</td>
                  <td className="p-4 text-sm">{comp.customers}</td>
                  <td className="p-4">{getThreatBadge(comp.threat)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-red-600/10 to-red-600/5 border border-red-600/20 rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold mb-2">Primary Threat: UClean</h3>
              <p className="text-sm text-zinc-400">
                Largest app-based player, premium positioning
              </p>
            </div>
            <Target className="w-8 h-8 text-red-500" />
          </div>
          <div className="space-y-2">
            <div className="text-sm">
              <span className="text-zinc-500">Price:</span> ₹100/kg vs our ₹70/kg
            </div>
            <div className="text-sm">
              <span className="text-zinc-500">Strategy:</span> Undercut + better service
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-600/10 to-yellow-600/5 border border-yellow-600/20 rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold mb-2">Attack Vector</h3>
              <p className="text-sm text-zinc-400">
                Target their pain points directly
              </p>
            </div>
            <TrendingDown className="w-8 h-8 text-yellow-500" />
          </div>
          <div className="space-y-2">
            <div className="text-sm">
              <span className="text-zinc-500">•</span> Minimum order barriers
            </div>
            <div className="text-sm">
              <span className="text-zinc-500">•</span> Limited pickup windows
            </div>
            <div className="text-sm">
              <span className="text-zinc-500">•</span> Premium pricing fatigue
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-600/10 to-green-600/5 border border-green-600/20 rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold mb-2">Competitive Moat</h3>
              <p className="text-sm text-zinc-400">
                Our unfair advantages
              </p>
            </div>
            <Shield className="w-8 h-8 text-green-500" />
          </div>
          <div className="space-y-2">
            <div className="text-sm">
              <span className="text-zinc-500">•</span> Hyperlocal P2P model
            </div>
            <div className="text-sm">
              <span className="text-zinc-500">•</span> 30% price advantage
            </div>
            <div className="text-sm">
              <span className="text-zinc-500">•</span> Trust via proximity
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700 rounded-xl p-6">
        <h3 className="font-bold text-lg mb-4">Market Positioning</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm text-zinc-400 mb-3">Traditional Players (Low Threat)</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Compete on tech, tracking, reliability</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Easy customer acquisition from dissatisfied users</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm text-zinc-400 mb-3">App Players (High Threat)</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-yellow-500">!</span>
                <span>Must compete on price + convenience simultaneously</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500">!</span>
                <span>Win by being "local champion" vs corporate service</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
