import React, { useMemo, useState } from "react";
import DecisionOverview from "./DecisionOverview";
import TradingPanel from "./TradingPanel";
import { FinalDecision, Order, ScenarioConfig, StockData } from "../types";

interface InsightDockProps {
  decision: FinalDecision | null;
  scenario: ScenarioConfig;
  isAnalyzing: boolean;
  selectedStock: StockData;
  orders: Order[];
  onPlaceOrder: (order: Omit<Order, "id" | "timestamp" | "status">) => void;
}

type DockTab = "summary" | "timeline" | "trade";

const TAB_CONFIG: Array<{
  id: DockTab;
  label: string;
  description: string;
}> = [
  {
    id: "summary",
    label: "策略脉络",
    description: "快速聚焦收益、置信度与核心信号",
  },
  {
    id: "timeline",
    label: "叙事时间轴",
    description: "沿着事件进程讲述策略故事线",
  },
  {
    id: "trade",
    label: "执行面板",
    description: "联动策略建议完成模拟下单",
  },
];

const InsightDock: React.FC<InsightDockProps> = ({
  decision,
  scenario,
  isAnalyzing,
  selectedStock,
  orders,
  onPlaceOrder,
}) => {
  const [activeTab, setActiveTab] = useState<DockTab>("summary");

  const activeDescriptor = useMemo(
    () => TAB_CONFIG.find((tab) => tab.id === activeTab),
    [activeTab]
  );

  return (
    <div className="card insight-dock">
      <div className="insight-dock__header">
        <div>
          <span className="card-title">策略洞察工作台</span>
          <div className="card-subtitle">
            通过分阶段视图串联策略拆解、叙事讲解与执行联动。
          </div>
        </div>
        <div className="insight-dock__status">
          <span className="badge">{scenario.title}</span>
          <span className={`status-pill ${isAnalyzing ? "analyzing" : decision ? "completed" : "ready"}`}>
            {isAnalyzing ? "智能体协商中" : decision ? "决策已生成" : "等待触发"}
          </span>
        </div>
      </div>

      <div className="insight-dock__tabs">
        {TAB_CONFIG.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`insight-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="insight-tab__label">{tab.label}</span>
            <span className="insight-tab__desc">{tab.description}</span>
          </button>
        ))}
      </div>

      {activeDescriptor && (
        <div className="insight-dock__descriptor">{activeDescriptor.description}</div>
      )}

      <div className="insight-dock__body">
        {activeTab === "summary" && (
          <DecisionOverview
            decision={decision}
            scenario={scenario}
            isAnalyzing={isAnalyzing}
            selectedStock={selectedStock}
            mode="summary"
          />
        )}
        {activeTab === "timeline" && (
          <DecisionOverview
            decision={decision}
            scenario={scenario}
            isAnalyzing={isAnalyzing}
            selectedStock={selectedStock}
            mode="timeline"
          />
        )}
        {activeTab === "trade" && (
          <TradingPanel
            selectedStock={selectedStock}
            onPlaceOrder={onPlaceOrder}
            orders={orders}
            finalDecision={decision ?? undefined}
          />
        )}
      </div>
    </div>
  );
};

export default InsightDock;
