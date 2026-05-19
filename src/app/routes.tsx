import { createBrowserRouter } from "react-router";
import RootLayout from "./components/RootLayout";
import MissionControl from "./components/MissionControl";
import TerritoryMap from "./components/TerritoryMap";
import PGIntelligence from "./components/PGIntelligence";
import HostNetwork from "./components/HostNetwork";
import CompetitorRadar from "./components/CompetitorRadar";
import ValidationFunnel from "./components/ValidationFunnel";
import ExecutionBoard from "./components/ExecutionBoard";
import RiskSOP from "./components/RiskSOP";
import InvestorSnapshot from "./components/InvestorSnapshot";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: MissionControl },
      { path: "territory", Component: TerritoryMap },
      { path: "pg-intelligence", Component: PGIntelligence },
      { path: "hosts", Component: HostNetwork },
      { path: "competitors", Component: CompetitorRadar },
      { path: "funnel", Component: ValidationFunnel },
      { path: "execution", Component: ExecutionBoard },
      { path: "risks", Component: RiskSOP },
      { path: "investor", Component: InvestorSnapshot },
    ],
  },
]);
