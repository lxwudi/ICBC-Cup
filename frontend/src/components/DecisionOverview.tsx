import React, { useMemo } from "react";
import {
  FinalDecision,
  ScenarioConfig,
  StockData,
  DecisionTimelineItem,
} from "../types";

type DecisionOverviewMode = "full" | "summary" | "timeline";

type SectionKey =
  | "summary"
  | "signals"
  | "metrics"
  | "highlights"
  | "timeline"
  | "reasoning";

interface DecisionOverviewProps {
  decision: FinalDecision | null;
  scenario: ScenarioConfig;
  isAnalyzing: boolean;
  selectedStock: StockData;
  mode?: DecisionOverviewMode;
}

const statusMap: Record<DecisionTimelineItem["status"], { text: string }> = {
  pending: { text: "待触发" },
  active: { text: "进行中" },
  completed: { text: "已完成" },
};

const SECTION_MAP: Record<DecisionOverviewMode, SectionKey[]> = {
  full: ["summary", "signals", "metrics", "highlights", "timeline", "reasoning"],
  summary: ["summary", "signals", "metrics", "reasoning"],
  timeline: ["summary", "timeline", "highlights", "reasoning"],
};

const DecisionOverview: React.FC<DecisionOverviewProps> = ({
  decision,
  scenario,
  isAnalyzing,
  selectedStock,
  mode = "full",
}) => {
  const statusClass = isAnalyzing
    ? "analyzing"
    : decision
    ? "completed"
    : "ready";
  const statusText = isAnalyzing
    ? "多智能体协商中"
    : decision
    ? "策略建议已就绪"
    : "等待触发分析";

  const visibleSections = useMemo(() => new Set(SECTION_MAP[mode] ?? SECTION_MAP.full), [mode]);

  const highlightItems = useMemo(() => {
    if (!decision) return [];
    if (mode === "summary" && decision.highlights.length > 2) {
      return decision.highlights.slice(0, 2);
    }
    return decision.highlights;
  }, [decision, mode]);

  const timelineItems = useMemo(() => {
    if (!decision) return [];
    if (mode === "summary" && decision.timeline.length > 3) {
      return decision.timeline.slice(0, 3);
    }
    return decision.timeline;
  }, [decision, mode]);

  const showSection = (section: SectionKey) => visibleSections.has(section);

  return (
    <section>
      <div className="card-header">
        <div>
          <span className="card-title">策略中枢</span>
          <div className="card-subtitle">
            {scenario.title} · {scenario.tagline}
          </div>
        </div>
        <span className={`status-pill ${statusClass}`}>{statusText}</span>
      </div>

      {decision ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {showSection("summary") && (
            <div>
              <div
                className="card-subtitle"
                style={{ color: "rgba(214, 226, 255, 0.92)", marginBottom: "12px" }}
              >
                {selectedStock.name} · {decision.summary}
              </div>
              <div className="signal-board">
                <div className="signal-item">
                  <strong>目标收益</strong>
                  <div style={{ fontSize: "20px", marginTop: "6px" }}>
                    {decision.expectedReturn.toFixed(1)}%
                  </div>
                </div>
                <div className="signal-item">
                  <strong>综合置信度</strong>
                  <div style={{ fontSize: "20px", marginTop: "6px" }}>
                    {(decision.confidence * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="signal-item">
                  <strong>风险评分</strong>
                  <div style={{ fontSize: "20px", marginTop: "6px" }}>
                    {decision.riskScore}
                  </div>
                </div>
                <div className="signal-item">
                  <strong>Alpha 强度</strong>
                  <div style={{ fontSize: "20px", marginTop: "6px" }}>
                    {decision.alphaScore}
                  </div>
                </div>
              </div>
            </div>
          )}

          {showSection("signals") && (
            <div>
              <div className="card-subtitle" style={{ marginBottom: "8px" }}>
                核心信号同步
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {decision.keySignals.map((signal) => (
                  <span key={signal} className="summary-pill">
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          )}

          {showSection("metrics") && (
            <div className="metrics-grid">
              {decision.metrics.map((metric) => (
                <div key={metric.label} className="metric-card">
                  <span className="metric-label">{metric.label}</span>
                  <div className="metric-value">{metric.value}</div>
                  {metric.delta && (
                    <span
                      className={`metric-delta ${
                        metric.sentiment === "negative" ? "negative" : ""
                      }`}
                    >
                      {metric.delta}
                    </span>
                  )}
                  {typeof metric.progress === "number" && (
                    <div className="metric-bar">
                      <span
                        style={{
                          width: `${Math.round(metric.progress * 100)}%`,
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {showSection("highlights") && (
            <div>
              <div className="card-subtitle" style={{ marginBottom: "8px" }}>
                高光瞬间
              </div>
              <div className="highlight-grid">
                {highlightItems.map((item) => (
                  <div key={item.title} className="highlight-item">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>
                ))}
              </div>
              {mode === "summary" && decision.highlights.length > highlightItems.length && (
                <div className="card-subtitle" style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  更多亮点可在「叙事时间轴」视图展开查看。
                </div>
              )}
            </div>
          )}

          {showSection("timeline") && (
            <div>
              <div className="card-subtitle" style={{ marginBottom: "8px" }}>
                关键时间轴
              </div>
              <div className={`timeline ${mode === "summary" ? "timeline-compact" : ""}`}>
                {timelineItems.map((item) => (
                  <div key={item.title} className="timeline-item">
                    <div className="timeline-time">{item.time}</div>
                    <div className="timeline-content">
                      <h5>{item.title}</h5>
                      <p>{item.impact}</p>
                      <span className={`status-pill ${item.status}`}>
                        {statusMap[item.status].text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {mode === "summary" && decision.timeline.length > timelineItems.length && (
                <div className="card-subtitle" style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  完整时间线同样可在「叙事时间轴」视图中完整呈现。
                </div>
              )}
            </div>
          )}

          {showSection("reasoning") && (
            <div className="card-subtitle" style={{ color: "rgba(214, 226, 255, 0.72)" }}>
              {decision.finalReasoning}
            </div>
          )}
        </div>
      ) : (
        <div className="empty-state">
          <div style={{ fontWeight: 600, marginBottom: "6px" }}>
            {scenario.title} 正待触发
          </div>
          <div style={{ fontSize: "13px" }}>
            选择演示情景并启动多智能体协商后，这里将展示目标收益、置信度、风控要点与时间轴。可用于演示面向评委的完整决策叙事。
          </div>
        </div>
      )}
    </section>
  );
};

export default DecisionOverview;
