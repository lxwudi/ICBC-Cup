import React, { useMemo, useRef, useState } from "react";
import { ScenarioConfig, ScenarioId } from "../types";

interface ScenarioSelectorProps {
  scenarios: ScenarioConfig[];
  selectedScenario: ScenarioId;
  onSelectScenario: (scenario: ScenarioId) => void;
}

type TooltipAlign = "left" | "right";

interface TooltipState {
  id: ScenarioId;
  top: number;
  left: number;
  align: TooltipAlign;
}

const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({
  scenarios,
  selectedScenario,
  onSelectScenario,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [tooltipState, setTooltipState] = useState<TooltipState | null>(null);

  const hoveredScenario = useMemo(() => {
    if (!tooltipState) return null;
    return scenarios.find((scenario) => scenario.id === tooltipState.id) ?? null;
  }, [tooltipState, scenarios]);

  const handleMouseEnter = (
    scenario: ScenarioConfig,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (!wrapperRef.current) {
      setTooltipState({ id: scenario.id, top: 0, left: 0, align: "right" });
      return;
    }

    const cardRect = event.currentTarget.getBoundingClientRect();
    const wrapperRect = wrapperRef.current.getBoundingClientRect();
    const tooltipWidth = 260;
    const spaceRight = wrapperRect.right - cardRect.right;
    const spaceLeft = cardRect.left - wrapperRect.left;

    let align: TooltipAlign = "right";
    let left = cardRect.right - wrapperRect.left + 12;

    if (spaceRight < tooltipWidth && spaceLeft > tooltipWidth) {
      align = "left";
      left = cardRect.left - wrapperRect.left - tooltipWidth - 12;
    }

    const top = Math.max(0, cardRect.top - wrapperRect.top - 4);

    setTooltipState({ id: scenario.id, top, left, align });
  };

  const handleMouseLeave = () => {
    setTooltipState(null);
  };

  return (
    <div className="card scenario-selector" ref={wrapperRef}>
      <div className="scenario-selector__header">
        <span className="card-title">情景剧本</span>
        <span className="scenario-selector__hint">悬停查看详细说明</span>
      </div>
      <div className="scenario-grid">
        {scenarios.map((scenario) => {
          const isActive = scenario.id === selectedScenario;
          return (
            <button
              key={scenario.id}
              type="button"
              className={`scenario-card ${isActive ? "active" : ""}`}
              style={{ background: scenario.gradient }}
              onClick={() => onSelectScenario(scenario.id)}
              onMouseEnter={(event) => handleMouseEnter(scenario, event)}
              onMouseLeave={handleMouseLeave}
            >
              <span className="scenario-card__title">{scenario.title}</span>
              <span className="scenario-card__meta">{scenario.horizon}</span>
            </button>
          );
        })}
      </div>

      {hoveredScenario && tooltipState && (
        <div
          className={`scenario-tooltip ${tooltipState.align}`}
          style={{ top: tooltipState.top, left: tooltipState.left }}
        >
          <div className="scenario-tooltip__title">{hoveredScenario.title}</div>
          <div className="scenario-tooltip__tagline">{hoveredScenario.tagline}</div>
          <div className="scenario-tooltip__details">
            <span>节奏：{hoveredScenario.horizon}</span>
            <span>关注：{hoveredScenario.focus}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScenarioSelector;
