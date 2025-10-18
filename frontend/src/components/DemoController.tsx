import React from "react";

export type CopyStatus = "idle" | "success" | "error";

interface DemoControllerProps {
  isAutoPlay: boolean;
  isAnalyzing: boolean;
  hasDecision: boolean;
  copyStatus: CopyStatus;
  onToggleAutoPlay: () => void;
  onCopySummary: () => void;
}

const DemoController: React.FC<DemoControllerProps> = ({
  isAutoPlay,
  isAnalyzing,
  hasDecision,
  copyStatus,
  onToggleAutoPlay,
  onCopySummary,
}) => {
  const autoPlayLabel = isAutoPlay ? "停止自动轮播" : "启动自动轮播";
  const copyDisabled = !hasDecision || isAnalyzing;
  const copyLabel = isAnalyzing ? "等待策略完成…" : "复制策略摘要";

  return (
    <div className="control-strip">
      <button
        type="button"
        className={`secondary-cta ${isAutoPlay ? "active" : ""}`}
        onClick={onToggleAutoPlay}
      >
        {autoPlayLabel}
      </button>
      <button
        type="button"
        className="secondary-cta ghost"
        onClick={onCopySummary}
        disabled={copyDisabled}
      >
        {copyLabel}
      </button>
      {copyStatus !== "idle" && (
        <span className={`status-toast ${copyStatus}`}>
          {copyStatus === "success" ? "策略摘要已复制" : "复制失败，请稍后再试"}
        </span>
      )}
    </div>
  );
};

export default DemoController;
