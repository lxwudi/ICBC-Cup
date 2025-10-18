import React from "react";
import { CopyStatus } from "./DemoController";
import DemoController from "./DemoController";
import { FinalDecision, ScenarioConfig, StockData } from "../types";

interface ActionPanelProps {
  scenario: ScenarioConfig;
  isAnalyzing: boolean;
  finalDecision: FinalDecision | null;
  selectedStock: StockData;
  isAutoPlay: boolean;
  copyStatus: CopyStatus;
  onAnalyze: () => void;
  onToggleAutoPlay: () => void;
  onCopySummary: () => void;
}

const ActionPanel: React.FC<ActionPanelProps> = ({
  scenario,
  isAnalyzing,
  finalDecision,
  selectedStock,
  isAutoPlay,
  copyStatus,
  onAnalyze,
  onToggleAutoPlay,
  onCopySummary,
}) => {
  const statusClass = isAnalyzing
    ? "analyzing"
    : finalDecision
    ? "completed"
    : "ready";

  const statusText = isAnalyzing
    ? "智能体协商中"
    : finalDecision
    ? "策略建议已生成"
    : "等待触发分析";

  const primaryLabel = isAnalyzing
    ? "协同分析进行中"
    : finalDecision
    ? "重新生成策略"
    : "启动多智能体协同";

  const highlightText = finalDecision
    ? `${selectedStock.name} · ${(finalDecision.confidence * 100).toFixed(0)}% 置信度 · 目标收益 ${finalDecision.expectedReturn.toFixed(1)}%`
    : `当前焦点：${scenario.focus}`;

  return (
    <div className="card action-panel">
      <div className="action-panel__header">
        <div className="action-panel__headline">
          <span className="card-title">协同控制台</span>
          <div className="action-panel__badges">
            <span className="badge subtle">{scenario.title}</span>
            <span className="badge outline">{scenario.horizon}</span>
          </div>
        </div>
        <span className={`status-pill ${statusClass}`}>{statusText}</span>
      </div>

      <div className="action-panel__summary">{highlightText}</div>

      <div className="action-panel__actions">
        <button
          type="button"
          className="primary-cta primary-cta--compact"
          onClick={onAnalyze}
          disabled={isAnalyzing}
        >
          {primaryLabel}
        </button>
        <DemoController
          isAutoPlay={isAutoPlay}
          isAnalyzing={isAnalyzing}
          hasDecision={!!finalDecision}
          copyStatus={copyStatus}
          onToggleAutoPlay={onToggleAutoPlay}
          onCopySummary={onCopySummary}
        />
      </div>
    </div>
  );
};

export default ActionPanel;
