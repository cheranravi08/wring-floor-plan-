import { CheckCircle, XCircle, Clock, TrendingUp } from "lucide-react";

export default function PGIntelligence() {
  const pgData = [
    {
      name: "Nest PG",
      area: "Koramangala 6th Block",
      residents: 32,
      gender: "70% M / 30% F",
      laundry: "No in-house",
      painScore: 9.2,
      status: "converted",
      gmv: "₹18,400"
    },
    {
      name: "Stanza Living Premium",
      area: "BTM 1st Stage",
      residents: 48,
      gender: "100% M",
      laundry: "Yes (₹120/kg)",
      painScore: 4.1,
      status: "rejected",
      gmv: "₹0"
    },
    {
      name: "Olive PG",
      area: "BTM 2nd Stage",
      residents: 24,
      gender: "100% F",
      laundry: "No in-house",
      painScore: 8.7,
      status: "trial",
      gmv: "₹12,800"
    },
    {
      name: "Colive Campus",
      area: "Koramangala 7th Block",
      residents: 56,
      gender: "85% M / 15% F",
      laundry: "Yes (₹150/kg)",
      painScore: 5.3,
      status: "surveyed",
      gmv: "₹22,400"
    },
    {
      name: "Happy Homes PG",
      area: "BTM 1st Stage",
      residents: 18,
      gender: "100% F",
      laundry: "No in-house",
      painScore: 9.5,
      status: "converted",
      gmv: "₹9,600"
    },
    {
      name: "Urban Casa",
      area: "HSR Layout",
      residents: 40,
      gender: "60% M / 40% F",
      laundry: "Yes (₹100/kg)",
      painScore: 6.8,
      status: "trial",
      gmv: "₹16,000"
    },
    {
      name: "Zostel Homes",
      area: "Koramangala 5th Block",
      residents: 28,
      gender: "100% M",
      laundry: "No in-house",
      painScore: 8.1,
      status: "surveyed",
      gmv: "₹11,200"
    },
    {
      name: "Girls Hostel BTM",
      area: "BTM 2nd Stage",
      residents: 35,
      gender: "100% F",
      laundry: "No in-house",
      painScore: 9.8,
      status: "converted",
      gmv: "₹21,000"
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "converted":
        return (
          <div className="flex items-center gap-1.5 text-green-500">
            <CheckCircle className="w-4 h-4" />
            <span className="text-xs font-medium">Converted</span>
          </div>
        );
      case "trial":
        return (
          <div className="flex items-center gap-1.5 text-yellow-500">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-medium">Trial</span>
          </div>
        );
      case "surveyed":
        return (
          <div className="flex items-center gap-1.5 text-blue-500">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-medium">Surveyed</span>
          </div>
        );
      case "rejected":
        return (
          <div className="flex items-center gap-1.5 text-red-500">
            <XCircle className="w-4 h-4" />
            <span className="text-xs font-medium">Rejected</span>
          </div>
        );
    }
  };

  const getPainScoreColor = (score: number) => {
    if (score >= 8) return "text-red-500";
    if (score >= 6) return "text-yellow-500";
    return "text-green-500";
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">PG Intelligence</h1>
        <p className="text-zinc-400">Property-level market intelligence and conversion tracking</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Total PGs</div>
          <div className="text-2xl font-bold">47</div>
        </div>
        <div className="bg-zinc-900 border border-green-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Converted</div>
          <div className="text-2xl font-bold text-green-500">3</div>
        </div>
        <div className="bg-zinc-900 border border-yellow-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">In Trial</div>
          <div className="text-2xl font-bold text-yellow-500">2</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Avg Pain Score</div>
          <div className="text-2xl font-bold text-red-500">7.8</div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950">
                <th className="text-left p-4 text-sm font-medium text-zinc-400">PG Name</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Area</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Residents</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Gender Split</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Laundry Avail.</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Pain Score</th>
                <th className="text-left p-4 text-sm font-medium text-zinc-400">Status</th>
                <th className="text-right p-4 text-sm font-medium text-zinc-400">Monthly GMV</th>
              </tr>
            </thead>
            <tbody>
              {pgData.map((pg, idx) => (
                <tr key={idx} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 font-medium">{pg.name}</td>
                  <td className="p-4 text-sm text-zinc-400">{pg.area}</td>
                  <td className="p-4 text-sm">{pg.residents}</td>
                  <td className="p-4 text-sm text-zinc-400">{pg.gender}</td>
                  <td className="p-4 text-sm text-zinc-400">{pg.laundry}</td>
                  <td className="p-4">
                    <span className={`font-bold ${getPainScoreColor(pg.painScore)}`}>
                      {pg.painScore}
                    </span>
                  </td>
                  <td className="p-4">{getStatusBadge(pg.status)}</td>
                  <td className="p-4 text-right font-medium">{pg.gmv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-red-600/10 to-red-600/5 border border-red-600/20 rounded-xl p-6">
          <h3 className="font-bold mb-2">High Pain Score Target</h3>
          <p className="text-sm text-zinc-400 mb-3">
            PGs with 8+ pain score and no in-house laundry = highest conversion potential
          </p>
          <div className="text-2xl font-bold text-red-500">12 properties</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-600/10 to-yellow-600/5 border border-yellow-600/20 rounded-xl p-6">
          <h3 className="font-bold mb-2">Female PG Focus</h3>
          <p className="text-sm text-zinc-400 mb-3">
            100% female PGs show 2.3x higher trial-to-repeat conversion
          </p>
          <div className="text-2xl font-bold text-yellow-500">8 properties</div>
        </div>
        <div className="bg-gradient-to-br from-green-600/10 to-green-600/5 border border-green-600/20 rounded-xl p-6">
          <h3 className="font-bold mb-2">Total GMV Pipeline</h3>
          <p className="text-sm text-zinc-400 mb-3">
            Combined monthly revenue potential from all converted PGs
          </p>
          <div className="text-2xl font-bold text-green-500">₹1.4L</div>
        </div>
      </div>
    </div>
  );
}
