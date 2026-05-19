import { CheckCircle, Circle, Clock } from "lucide-react";

export default function ExecutionBoard() {
  const executionPlan = [
    {
      day: "Day 1-2",
      tasks: [
        { task: "Map 10 PGs in Koramangala 6th Block", status: "done" },
        { task: "Survey residents for pain points", status: "done" },
        { task: "Identify 2 potential hosts", status: "done" },
      ]
    },
    {
      day: "Day 3-4",
      tasks: [
        { task: "Onboard first housewife host (Lakshmi)", status: "done" },
        { task: "Map 15 more PGs in BTM 1st Stage", status: "done" },
        { task: "Quality audit host setup", status: "done" },
      ]
    },
    {
      day: "Day 5-7",
      tasks: [
        { task: "Launch trial with first 10 users", status: "done" },
        { task: "Onboard dhobi host (Ramesh)", status: "done" },
        { task: "Collect feedback on turnaround time", status: "done" },
      ]
    },
    {
      day: "Day 8-10",
      tasks: [
        { task: "Expand to BTM 2nd Stage (12 PGs)", status: "done" },
        { task: "Onboard 2nd housewife host (Meena)", status: "done" },
        { task: "Hit 25 trial users milestone", status: "done" },
      ]
    },
    {
      day: "Day 11-12",
      tasks: [
        { task: "Map competitor pricing in detail", status: "active" },
        { task: "Conduct first repeat user interviews", status: "active" },
        { task: "Optimize pickup/delivery routes", status: "active" },
      ]
    },
    {
      day: "Day 13-14",
      tasks: [
        { task: "Hit 50 trial users target", status: "pending" },
        { task: "Prepare investor deck with metrics", status: "pending" },
        { task: "Plan HSR Layout expansion", status: "pending" },
      ]
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "done":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "active":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "pending":
        return <Circle className="w-5 h-5 text-zinc-600" />;
    }
  };

  const completedTasks = executionPlan.reduce((sum, day) =>
    sum + day.tasks.filter(t => t.status === "done").length, 0
  );
  const totalTasks = executionPlan.reduce((sum, day) => sum + day.tasks.length, 0);
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">14-Day Execution Board</h1>
        <p className="text-zinc-400">Field validation sprint - daily task tracking</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Total Tasks</div>
          <div className="text-2xl font-bold">{totalTasks}</div>
        </div>
        <div className="bg-zinc-900 border border-green-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Completed</div>
          <div className="text-2xl font-bold text-green-500">{completedTasks}</div>
        </div>
        <div className="bg-zinc-900 border border-yellow-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">In Progress</div>
          <div className="text-2xl font-bold text-yellow-500">3</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="text-sm text-zinc-500 mb-1">Progress</div>
          <div className="text-2xl font-bold text-blue-500">{progressPercent}%</div>
        </div>
      </div>

      <div className="mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-500">Overall Sprint Progress</span>
            <span className="text-sm font-medium">{progressPercent}%</span>
          </div>
          <div className="w-full bg-zinc-800 rounded-full h-3">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-green-600 to-green-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {executionPlan.map((dayPlan, idx) => (
          <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">{dayPlan.day}</h3>
              <div className="text-sm text-zinc-500">
                {dayPlan.tasks.filter(t => t.status === "done").length}/{dayPlan.tasks.length} complete
              </div>
            </div>

            <div className="space-y-3">
              {dayPlan.tasks.map((taskItem, taskIdx) => (
                <div
                  key={taskIdx}
                  className={`flex items-center gap-3 p-3 rounded-lg ${
                    taskItem.status === "done"
                      ? "bg-green-600/10"
                      : taskItem.status === "active"
                      ? "bg-yellow-600/10"
                      : "bg-zinc-950"
                  }`}
                >
                  {getStatusIcon(taskItem.status)}
                  <span className={taskItem.status === "done" ? "line-through text-zinc-500" : ""}>
                    {taskItem.task}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-600/10 to-blue-600/5 border border-blue-600/20 rounded-xl p-6">
        <h3 className="font-bold text-lg mb-4">Sprint Philosophy</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm text-zinc-400 mb-3">Execution Principles</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>Move fast, validate assumptions daily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>Talk to users every single day</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>Bias toward action over planning</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm text-zinc-400 mb-3">Kill Criteria</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-red-500">✗</span>
                <span>If survey → trial drops below 15%</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500">✗</span>
                <span>If complaint rate exceeds 5%</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500">✗</span>
                <span>If host churn rate exceeds 50%</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
