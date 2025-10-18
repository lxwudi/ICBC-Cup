import React, { useMemo } from "react";
import { Agent, AgentDecision, ScenarioConfig } from "../types";

interface AgentManagerProps {
  agents: Agent[];
  onAnalyze: () => Promise<void> | void;
  isAnalyzing: boolean;
  decisions?: AgentDecision[];
  activeSymbol: string;
  selectedScenario: ScenarioConfig;
}

const roleIcons: Record<Agent["role"], string> = {
  fundamental: "📊",
  technical: "📈",
  sentiment: "😊",
  researcher: "🔍",
  trader: "💼",
  risk: "🛡️",
};

const statusLabel: Record<Agent["status"], string> = {
  analyzing: "分析中",
  ready: "就绪",
  error: "异常",
};

const recommendationLabel: Record<AgentDecision["recommendation"], string> = {
  buy: "建议买入",
  sell: "建议卖出",
  hold: "建议持有",
};

const AgentManager: React.FC<AgentManagerProps> = ({
  agents,
  onAnalyze,
  isAnalyzing,
  decisions = [],
  activeSymbol,
  selectedScenario,
}) => {
  const statusClass = isAnalyzing ? "analyzing" : "ready";

  const agentEntries = useMemo(
    () =>
      agents.map((agent) => ({
        agent,
        decision: decisions.find((item) => item.agentId === agent.id),
      })),
    [agents, decisions]
  );

  const shouldAutoScroll = agentEntries.length > 4;
  const trackEntries = shouldAutoScroll
    ? agentEntries.concat(agentEntries)
    : agentEntries;

  return (
    <section className="agent-manager">
      <div className="card-header agent-manager__header">
        <div>
          <span className="card-title">多智能体协同</span>
          <div className="card-subtitle">
            当前标的 {activeSymbol} · 情景剧本 {selectedScenario.title}
          </div>
        </div>
        <button
          className="primary-cta"
          style={{ padding: "10px 18px", fontSize: "13px" }}
          onClick={onAnalyze}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? "智能体推理中…" : "刷新智能体结论"}
        </button>
      </div>

  <div className={`agent-carousel${shouldAutoScroll ? "" : " agent-carousel--static"}`}>
        {shouldAutoScroll && (
          <>
            <span className="agent-carousel__fade agent-carousel__fade--left" />
            <span className="agent-carousel__fade agent-carousel__fade--right" />
          </>
        )}
        <div
          className={`agent-carousel__track${shouldAutoScroll ? " is-animated" : ""}`}
        >
          {trackEntries.map(({ agent, decision }, index) => (
            <div key={`${agent.id}-${index}`} className="agent-chip">
              <strong>
                <span className="agent-chip__icon">{roleIcons[agent.role]}</span>
                {agent.name}
              </strong>
              <span className="agent-role">{agent.role}</span>
              <span className={`agent-status ${agent.status}`}>
                {statusLabel[agent.status]}
              </span>
              {decision && (
                <div className="agent-chip__insight">
                  <span className={`debate-recommendation ${decision.recommendation}`}>
                    {recommendationLabel[decision.recommendation]}
                  </span>
                  <span className="agent-chip__confidence">
                    置信度 {(decision.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {decisions.length > 0 && (
        <div className="agent-log">
          <div className="card-subtitle agent-log__label">
            智能体辩论日志
          </div>
          <div className="debate-log">
            {decisions.map((decision) => (
              <div key={decision.agentId} className="debate-entry">
                <div className="debate-header">
                  <span>{decision.agentName}</span>
                  <span>{new Date(decision.timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="debate-body">{decision.reasoning}</div>
                <span className={`debate-recommendation ${decision.recommendation}`}>
                  {recommendationLabel[decision.recommendation]}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {decisions.length === 0 && (
        <div className={`status-pill ${statusClass}`}>
          {isAnalyzing ? "智能体正在同步多维数据…" : "触发协同分析后，将实时展示各席位观点"}
        </div>
      )}
    </section>
  );
};

export default AgentManager;