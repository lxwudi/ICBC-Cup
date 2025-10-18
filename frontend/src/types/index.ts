// 股票数据类型
export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
}

// K线数据类型
export interface KLineData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// 智能体类型
export interface Agent {
  id: string;
  name: string;
  role:
    | "fundamental"
    | "technical"
    | "sentiment"
    | "researcher"
    | "trader"
    | "risk";
  status: "analyzing" | "ready" | "error";
  analysis?: string;
  recommendation?: "buy" | "sell" | "hold";
  confidence?: number;
}

export type ScenarioId = "intraday" | "swing" | "event";

export interface ScenarioConfig {
  id: ScenarioId;
  title: string;
  tagline: string;
  horizon: string;
  focus: string;
  gradient: string;
  accent: string;
}

export interface DecisionMetric {
  label: string;
  value: string;
  delta?: string;
  sentiment: "positive" | "neutral" | "negative";
  progress?: number;
}

export interface DecisionTimelineItem {
  time: string;
  title: string;
  impact: string;
  status: "pending" | "active" | "completed";
}

export interface DecisionHighlight {
  title: string;
  description: string;
  impact: "alpha" | "risk" | "flow";
}

// 交易订单类型
export interface Order {
  id: string;
  symbol: string;
  side: "buy" | "sell";
  price: number;
  quantity: number;
  status: "pending" | "filled" | "cancelled";
  timestamp: number;
}

// 智能体决策结果
export interface AgentDecision {
  agentId: string;
  agentName: string;
  analysis: string;
  recommendation: "buy" | "sell" | "hold";
  confidence: number;
  reasoning: string;
  timestamp: number;
}

// 综合决策结果
export interface FinalDecision {
  symbol: string;
  scenario: ScenarioId;
  overallRecommendation: "buy" | "sell" | "hold";
  confidence: number;
  expectedReturn: number;
  riskScore: number;
  volatility: number;
  alphaScore: number;
  agentDecisions: AgentDecision[];
  finalReasoning: string;
  summary: string;
  keySignals: string[];
  metrics: DecisionMetric[];
  highlights: DecisionHighlight[];
  timeline: DecisionTimelineItem[];
  timestamp: number;
}
