import { MapPin, Home, Users, Flag, XCircle } from "lucide-react";

export default function TerritoryMap() {
  const legend = [
    { icon: MapPin, color: "blue", label: "PGs (47)", count: 47 },
    { icon: Home, color: "green", label: "Active Hosts (4)", count: 4 },
    { icon: Flag, color: "red", label: "Competitors (12)", count: 12 },
    { icon: MapPin, color: "yellow", label: "Demand Hotspots (8)", count: 8 },
    { icon: XCircle, color: "zinc", label: "No Response (15)", count: 15 },
  ];

  const mapPins = [
    { id: 1, x: 25, y: 30, type: "pg", area: "Koramangala 6th Block" },
    { id: 2, x: 35, y: 25, type: "pg", area: "BTM 1st Stage" },
    { id: 3, x: 45, y: 35, type: "host", area: "BTM 2nd Stage" },
    { id: 4, x: 55, y: 45, type: "pg", area: "Koramangala 7th Block" },
    { id: 5, x: 30, y: 50, type: "competitor", area: "BTM 1st Stage" },
    { id: 6, x: 65, y: 30, type: "hotspot", area: "HSR Layout" },
    { id: 7, x: 40, y: 60, type: "pg", area: "BTM 2nd Stage" },
    { id: 8, x: 50, y: 55, type: "pg", area: "BTM 1st Stage" },
    { id: 9, x: 70, y: 50, type: "no-response", area: "HSR Layout" },
    { id: 10, x: 20, y: 65, type: "pg", area: "Koramangala 5th Block" },
    { id: 11, x: 60, y: 40, type: "hotspot", area: "BTM 1st Stage" },
    { id: 12, x: 33, y: 42, type: "host", area: "BTM 2nd Stage" },
    { id: 13, x: 48, y: 28, type: "competitor", area: "Koramangala 6th Block" },
    { id: 14, x: 75, y: 60, type: "pg", area: "HSR Layout" },
    { id: 15, x: 28, y: 72, type: "pg", area: "Koramangala 4th Block" },
    { id: 16, x: 52, y: 68, type: "competitor", area: "BTM 2nd Stage" },
    { id: 17, x: 62, y: 22, type: "pg", area: "Koramangala 7th Block" },
    { id: 18, x: 42, y: 48, type: "host", area: "BTM 1st Stage" },
    { id: 19, x: 68, y: 70, type: "no-response", area: "HSR Layout" },
    { id: 20, x: 38, y: 38, type: "hotspot", area: "BTM 1st Stage" },
  ];

  const getPinColor = (type: string) => {
    switch (type) {
      case "pg": return "bg-blue-500";
      case "host": return "bg-green-500";
      case "competitor": return "bg-red-500";
      case "hotspot": return "bg-yellow-500";
      case "no-response": return "bg-zinc-600";
      default: return "bg-zinc-500";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Territory Map</h1>
        <p className="text-zinc-400">BTM Layout 3km Radius - Tactical Coverage</p>
      </div>

      <div className="grid grid-cols-5 gap-4 mb-8">
        {legend.map((item) => {
          const bgColor = item.color === "blue" ? "bg-blue-500/20" : item.color === "green" ? "bg-green-500/20" : item.color === "red" ? "bg-red-500/20" : item.color === "yellow" ? "bg-yellow-500/20" : "bg-zinc-500/20";
          const iconColor = item.color === "blue" ? "text-blue-500" : item.color === "green" ? "text-green-500" : item.color === "red" ? "text-red-500" : item.color === "yellow" ? "text-yellow-500" : "text-zinc-500";

          return (
            <div key={item.label} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${bgColor} flex items-center justify-center`}>
                  <item.icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                <div>
                  <div className="text-xl font-bold">{item.count}</div>
                  <div className="text-xs text-zinc-500">{item.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
        <div className="relative w-full aspect-square bg-zinc-950 rounded-lg border border-zinc-700 overflow-hidden">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, #27272a 1px, transparent 1px),
              linear-gradient(to bottom, #27272a 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}>
          </div>

          <div className="absolute top-4 left-4 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700 rounded-lg p-3">
            <div className="text-xs text-zinc-400 mb-1">Coverage Zone</div>
            <div className="font-bold">BTM Layout</div>
            <div className="text-xs text-zinc-500">3km radius</div>
          </div>

          <div className="absolute top-4 right-4 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700 rounded-lg p-3">
            <div className="text-xs text-zinc-400 mb-1">Density</div>
            <div className="font-bold text-green-500">HIGH</div>
            <div className="text-xs text-zinc-500">86 pins mapped</div>
          </div>

          {mapPins.map((pin) => (
            <div
              key={pin.id}
              className="absolute group cursor-pointer"
              style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              <div className={`w-4 h-4 rounded-full ${getPinColor(pin.type)} animate-pulse shadow-lg`}></div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-xs whitespace-nowrap">
                  {pin.area}
                </div>
              </div>
            </div>
          ))}

          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none"></div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4">
            <div className="text-sm text-zinc-500 mb-1">Highest Density</div>
            <div className="font-bold">BTM 1st Stage</div>
            <div className="text-xs text-zinc-400">18 PGs, 2 Hosts</div>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4">
            <div className="text-sm text-zinc-500 mb-1">Next Target</div>
            <div className="font-bold">HSR Layout</div>
            <div className="text-xs text-zinc-400">Week 3-4 expansion</div>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4">
            <div className="text-sm text-zinc-500 mb-1">Coverage</div>
            <div className="font-bold text-green-500">72%</div>
            <div className="text-xs text-zinc-400">Of target area</div>
          </div>
        </div>
      </div>
    </div>
  );
}
