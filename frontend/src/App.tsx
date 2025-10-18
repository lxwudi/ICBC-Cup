import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import StockList from "./components/StockList";
import AgentManager from "./components/AgentManager";
import ScenarioSelector from "./components/ScenarioSelector";
import TickerBar from "./components/TickerBar";
import TradingViewChart from "./components/TradingViewChart";
import ActionPanel from "./components/ActionPanel";
import InsightDock from "./components/InsightDock";
import { CopyStatus } from "./components/DemoController";
import {
  StockData,
  KLineData,
  Agent,
  Order,
  FinalDecision,
  ScenarioId,
} from "./types";
import {
  mockStocks,
  generateKLineData,
  mockAgents,
  simulateAgentDecisions,
  scenarioConfigs,
} from "./services/mockData";

const SCENARIO_SEQUENCE = scenarioConfigs.map((config) => config.id);

const App: React.FC = () => {
  const [stocks] = useState<StockData[]>(mockStocks);
  const [selectedStock, setSelectedStock] = useState<StockData>(mockStocks[0]);
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>("intraday");
  const [klineData, setKlineData] = useState<KLineData[]>(() =>
    generateKLineData(mockStocks[0].symbol)
  );
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [finalDecision, setFinalDecision] = useState<FinalDecision | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scenario = useMemo(
    () =>
      scenarioConfigs.find((config) => config.id === selectedScenario) ??
      scenarioConfigs[0],
    [selectedScenario]
  );

  useEffect(() => {
    setKlineData(generateKLineData(selectedStock.symbol));
  }, [selectedStock]);

  useEffect(() => {
    setFinalDecision(null);
    setAgents((prev) =>
      prev.map((agent) => ({
        ...agent,
        status: "ready",
        analysis: undefined,
        recommendation: undefined,
        confidence: undefined,
      }))
    );
  }, [selectedStock, selectedScenario]);

  const handleSelectStock = useCallback((stock: StockData) => {
    setSelectedStock(stock);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!selectedStock) return;

    setIsAnalyzing(true);
    setAgents((prev) => prev.map((agent) => ({ ...agent, status: "analyzing" })));

    try {
      const result = await simulateAgentDecisions(
        selectedStock.symbol,
        selectedScenario
      );
      setFinalDecision(result);

      setAgents((prev) =>
        prev.map((agent) => {
          const decision = result.agentDecisions.find(
            (item) => item.agentId === agent.id
          );
          return {
            ...agent,
            status: "ready" as const,
            analysis: decision?.analysis,
            recommendation: decision?.recommendation,
            confidence: decision?.confidence,
          };
        })
      );
    } catch (error) {
      console.error("分析失败:", error);
      setAgents((prev) => prev.map((agent) => ({ ...agent, status: "error" })));
    } finally {
      setIsAnalyzing(false);
    }
  }, [selectedScenario, selectedStock]);

  const handlePlaceOrder = (
    orderData: Omit<Order, "id" | "timestamp" | "status">
  ) => {
    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      timestamp: Date.now(),
      status: "pending",
    };

    setOrders((prev) => [newOrder, ...prev]);

    setTimeout(() => {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === newOrder.id
            ? { ...order, status: "filled" as const }
            : order
        )
      );
    }, 1800);
  };

  const handleToggleAutoPlay = useCallback(() => {
    setIsAutoPlay((prev) => !prev);
  }, []);

  const handleCopySummary = useCallback(async () => {
    if (!finalDecision || !scenario) {
      setCopyStatus("error");
      return;
    }

    const summaryText = [
      `【策略情景】${scenario.title}｜${scenario.tagline}`,
      `【标的】${selectedStock.name}（${selectedStock.symbol}）`,
      `【综合建议】${finalDecision.overallRecommendation.toUpperCase()}｜置信度 ${(finalDecision.confidence * 100).toFixed(
        1
      )}%`,
      `【目标收益】${finalDecision.expectedReturn.toFixed(1)}%｜风险评分 ${finalDecision.riskScore}｜波动率 ${finalDecision.volatility}%`,
      `【关键信号】${finalDecision.keySignals.join(" / ")}`,
      `【高光事件】${finalDecision.highlights
        .map((item) => item.title)
        .join(" / ")}`,
      `【时间轴】${finalDecision.timeline
        .map((item) => `${item.time} ${item.title}`)
        .join(" | ")}`,
      `【总结】${finalDecision.finalReasoning}`,
    ].join("\n");

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
      } else if (typeof document !== "undefined") {
        const textarea = document.createElement("textarea");
        textarea.value = summaryText;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } else {
        throw new Error("Clipboard API unavailable");
      }
      setCopyStatus("success");
    } catch (error) {
      console.error("复制策略摘要失败:", error);
      setCopyStatus("error");
    }
  }, [finalDecision, scenario, selectedStock]);

  useEffect(() => {
    if (!isAutoPlay) {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
      return;
    }

    if (SCENARIO_SEQUENCE.length === 0) {
      return undefined;
    }

    autoPlayRef.current = setInterval(() => {
      setSelectedScenario((prev) => {
        const currentIndex = SCENARIO_SEQUENCE.indexOf(prev);
        const nextIndex =
          currentIndex === -1
            ? 0
            : (currentIndex + 1) % SCENARIO_SEQUENCE.length;
        return SCENARIO_SEQUENCE[nextIndex] ?? prev;
      });
    }, 12000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
    };
  }, [isAutoPlay]);

  useEffect(() => {
    if (!isAutoPlay) return;
    void handleAnalyze();
  }, [isAutoPlay, selectedScenario, handleAnalyze]);

  useEffect(() => {
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (copyStatus === "idle" || typeof window === "undefined") return;
    const timeout = window.setTimeout(() => setCopyStatus("idle"), 2400);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="app-header">
          <div className="brand-block">
            <span className="badge">TradingAgents · 多智能体协同</span>
            <h1 className="brand-title">多智能体量化交易平台</h1>
            <p className="brand-tagline">
              基于多智能体协同决策的量化交易系统，融合基本面、技术面、情绪面与风控分析，
              为金融投资提供智能化、专业化的决策支持。
            </p>
          </div>
          <div className="header-actions">
            <span className="badge">全链路演示模式</span>
            <button
              className="primary-cta"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? "智能体协商中…" : "一键触发多智能体决策"}
            </button>
          </div>
        </header>

        <TickerBar items={stocks} />

        <div className="top-grid">
          <div className="card quick-picks">
            <div className="quick-picks__header">
              <span className="card-title">标的精选</span>
              <span className="quick-picks__hint">横向滑动快速切换演示标的</span>
            </div>
            <div className="stock-chip-group">
              {stocks.map((stock) => (
                <button
                  key={stock.symbol}
                  type="button"
                  className={`stock-chip ${
                    selectedStock.symbol === stock.symbol ? "active" : ""
                  }`}
                  onClick={() => handleSelectStock(stock)}
                >
                  {stock.name} · {stock.symbol}
                </button>
              ))}
            </div>
          </div>

          <ScenarioSelector
            scenarios={scenarioConfigs}
            selectedScenario={selectedScenario}
            onSelectScenario={setSelectedScenario}
          />

          <ActionPanel
            scenario={scenario}
            isAnalyzing={isAnalyzing}
            finalDecision={finalDecision}
            selectedStock={selectedStock}
            isAutoPlay={isAutoPlay}
            copyStatus={copyStatus}
            onAnalyze={handleAnalyze}
            onToggleAutoPlay={handleToggleAutoPlay}
            onCopySummary={handleCopySummary}
          />
        </div>

        <div className="grid-layout">
          <div className="card">
            <div className="card-header">
              <div>
                <span className="card-title">实时行情列表</span>
                <div className="card-subtitle">
                  一键切换演示标的，呈现多维度行情节奏
                </div>
              </div>
            </div>
            <StockList
              stocks={stocks}
              selectedSymbol={selectedStock.symbol}
              onSelectStock={handleSelectStock}
            />
          </div>

          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <TradingViewChart
              data={klineData}
              symbol={selectedStock.symbol}
              height={320}
              scenarioAccent={scenario.accent}
            />
            <div style={{ padding: "18px 20px" }}>
              <AgentManager
                agents={agents}
                isAnalyzing={isAnalyzing}
                decisions={finalDecision?.agentDecisions ?? []}
                activeSymbol={selectedStock.symbol}
                onAnalyze={handleAnalyze}
                selectedScenario={scenario}
              />
            </div>
          </div>

          <InsightDock
            decision={finalDecision}
            scenario={scenario}
            isAnalyzing={isAnalyzing}
            selectedStock={selectedStock}
            orders={orders}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>
      </div>
    </div>
  );
};

export default App;