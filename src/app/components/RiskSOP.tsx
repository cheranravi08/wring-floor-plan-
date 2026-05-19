import { AlertTriangle, Shield, XCircle } from "lucide-react";

export default function RiskSOP() {
  const risks = [
    {
      category: "Operational",
      risk: "Host quality inconsistency",
      severity: "High",
      probability: "Medium",
      impact: "Churn, bad reviews",
      prevention: "Weekly quality audits, customer feedback loops",
      mitigation: "Host rating system, immediate replacement protocol"
    },
    {
      category: "Operational",
      risk: "Pickup/delivery logistics breakdown",
      severity: "High",
      probability: "Medium",
      impact: "SLA miss, user frustration",
      prevention: "Redundant pickup partners, buffer time in scheduling",
      mitigation: "Instant customer notification, expedited delivery options"
    },
    {
      category: "Market",
      risk: "Competitor launches aggressive pricing",
      severity: "Medium",
      probability: "High",
      impact: "User acquisition slowdown",
      prevention: "Build quality/convenience moat, lock users via subscriptions",
      mitigation: "Price match temporarily, emphasize local trust advantage"
    },
    {
      category: "Market",
      risk: "PG managers block access",
      severity: "Medium",
      probability: "Low",
      impact: "Lost acquisition channel",
      prevention: "Revenue share model with PG managers",
      mitigation: "Direct resident outreach, bypass gatekeepers"
    },
    {
      category: "Regulatory",
      risk: "Gig worker classification issues",
      severity: "Low",
      probability: "Low",
      impact: "Legal compliance costs",
      prevention: "Structure as true P2P marketplace, not employer",
      mitigation: "Legal counsel on labor laws, adjust contract structure"
    },
    {
      category: "Financial",
      risk: "Host payment disputes",
      severity: "Medium",
      probability: "Medium",
      impact: "Host churn, operational chaos",
      prevention: "Transparent commission structure, auto-payments",
      mitigation: "Rapid dispute resolution, manual override capability"
    },
    {
      category: "Technical",
      risk: "App bugs during peak usage",
      severity: "Medium",
      probability: "Medium",
      impact: "Order loss, reputation damage",
      prevention: "Load testing, manual fallback workflows",
      mitigation: "Phone-based order intake, SMS confirmations"
    },
    {
      category: "Safety",
      risk: "Lost/damaged clothing",
      severity: "High",
      probability: "Low",
      impact: "Customer trust erosion",
      prevention: "Photo documentation, item-level tracking",
      mitigation: "Insurance coverage, instant replacement fund"
    },
  ];

  const sops = [
    {
      title: "Quality Audit Protocol",
      frequency: "Weekly",
      steps: [
        "Send mystery orders to each host",
        "Inspect fabric care, folding, packaging",
        "Rate on 10-point scale across 5 dimensions",
        "Hosts below 7.5 get warning + training",
        "Hosts below 6.0 get suspended"
      ]
    },
    {
      title: "Customer Complaint Response",
      frequency: "Real-time",
      steps: [
        "Acknowledge within 15 minutes",
        "Assess severity (critical/major/minor)",
        "Critical: immediate re-wash + refund",
        "Major: re-wash or 50% refund",
        "Minor: apology + next order discount",
        "Log incident, flag host if recurring"
      ]
    },
    {
      title: "Host Onboarding Checklist",
      frequency: "Per new host",
      steps: [
        "Home visit to inspect washing setup",
        "Verify machine capacity and detergent quality",
        "Provide WRINGG starter kit (bags, tags)",
        "Train on app, SLA expectations",
        "Test order with supervisor present",
        "Add to active roster after approval"
      ]
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High": return "bg-red-600/20 text-red-400";
      case "Medium": return "bg-yellow-600/20 text-yellow-400";
      case "Low": return "bg-green-600/20 text-green-400";
      default: return "bg-zinc-700 text-zinc-400";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Risk & SOP Matrix</h1>
        <p className="text-zinc-400">Operational risks and standard operating procedures</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-zinc-900 border border-red-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">High Severity</div>
          <div className="text-2xl font-bold text-red-500">3</div>
          <div className="text-xs text-zinc-400 mt-1">Critical risks</div>
        </div>
        <div className="bg-zinc-900 border border-yellow-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Medium Severity</div>
          <div className="text-2xl font-bold text-yellow-500">4</div>
          <div className="text-xs text-zinc-400 mt-1">Monitor closely</div>
        </div>
        <div className="bg-zinc-900 border border-green-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Low Severity</div>
          <div className="text-2xl font-bold text-green-500">1</div>
          <div className="text-xs text-zinc-400 mt-1">Manageable</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">SOPs Defined</div>
          <div className="text-2xl font-bold">3</div>
          <div className="text-xs text-zinc-400 mt-1">Documented</div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-red-500" />
          Risk Register
        </h2>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950">
                  <th className="text-left p-4 text-sm font-medium text-zinc-400">Category</th>
                  <th className="text-left p-4 text-sm font-medium text-zinc-400">Risk</th>
                  <th className="text-left p-4 text-sm font-medium text-zinc-400">Severity</th>
                  <th className="text-left p-4 text-sm font-medium text-zinc-400">Impact</th>
                  <th className="text-left p-4 text-sm font-medium text-zinc-400">Prevention</th>
                </tr>
              </thead>
              <tbody>
                {risks.map((risk, idx) => (
                  <tr key={idx} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                    <td className="p-4">
                      <span className="px-2 py-1 rounded text-xs bg-zinc-800 text-zinc-300">
                        {risk.category}
                      </span>
                    </td>
                    <td className="p-4 font-medium">{risk.risk}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs ${getSeverityColor(risk.severity)}`}>
                        {risk.severity}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-zinc-400">{risk.impact}</td>
                    <td className="p-4 text-sm text-zinc-400">{risk.prevention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Shield className="w-6 h-6 text-green-500" />
          Standard Operating Procedures
        </h2>
        <div className="grid grid-cols-1 gap-6">
          {sops.map((sop, idx) => (
            <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold">{sop.title}</h3>
                  <p className="text-sm text-zinc-500">Frequency: {sop.frequency}</p>
                </div>
              </div>
              <div className="space-y-2">
                {sop.steps.map((step, stepIdx) => (
                  <div key={stepIdx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-blue-500">{stepIdx + 1}</span>
                    </div>
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-600/10 to-red-600/5 border border-red-600/20 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <XCircle className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Emergency Escalation</h3>
            <p className="text-sm text-zinc-400 mb-3">
              Critical incidents (major quality failure, safety issue, payment fraud) trigger immediate founder notification via SMS + Slack. All hands on deck within 30 minutes.
            </p>
            <div className="flex gap-4 text-sm">
              <div>
                <span className="text-zinc-500">Founder Phone:</span> <span className="font-mono">+91-XXXX-XXXX</span>
              </div>
              <div>
                <span className="text-zinc-500">Slack:</span> <span className="font-mono">#wringg-incidents</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
