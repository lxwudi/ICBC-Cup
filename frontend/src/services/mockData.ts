import {
  StockData,
  KLineData,
  Agent,
  AgentDecision,
  FinalDecision,
  ScenarioId,
  ScenarioConfig,
  DecisionMetric,
  DecisionTimelineItem,
  DecisionHighlight,
} from "../types";

// 模拟股票数据
export const mockStocks: StockData[] = [
  {
    symbol: "000001",
    name: "平安银行",
    price: 12.45,
    change: 0.23,
    changePercent: 1.88,
    volume: 45678900,
    marketCap: 240000000000,
  },
  {
    symbol: "600036",
    name: "招商银行",
    price: 32.18,
    change: -0.42,
    changePercent: -1.29,
    volume: 23456700,
    marketCap: 810000000000,
  },
  {
    symbol: "601318",
    name: "中国平安",
    price: 45.67,
    change: 0.89,
    changePercent: 1.99,
    volume: 12345600,
    marketCap: 830000000000,
  },
  {
    symbol: "600519",
    name: "贵州茅台",
    price: 1680.5,
    change: 25.8,
    changePercent: 1.56,
    volume: 5678900,
    marketCap: 2100000000000,
  },
];

// 生成模拟K线数据
export const generateKLineData = (
  symbol: string,
  days: number = 30
): KLineData[] => {
  const basePrice = mockStocks.find((s) => s.symbol === symbol)?.price || 100;
  const data: KLineData[] = [];

  let currentPrice = basePrice;
  const startTime = Date.now() - days * 24 * 60 * 60 * 1000;

  for (let i = 0; i < days; i++) {
    const time = startTime + i * 24 * 60 * 60 * 1000;
    const open = currentPrice;
    const change = (Math.random() - 0.5) * basePrice * 0.05; // ±5% 波动
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * basePrice * 0.02;
    const low = Math.min(open, close) - Math.random() * basePrice * 0.02;
    const volume = Math.floor(Math.random() * 10000000) + 1000000;

    data.push({
      time,
      open,
      high,
      low,
      close,
      volume,
    });

    currentPrice = close;
  }

  return data;
};

// 模拟智能体数据
export const mockAgents: Agent[] = [
  {
    id: "agent-1",
    name: "基本面分析师",
    role: "fundamental",
    status: "ready",
  },
  {
    id: "agent-2",
    name: "技术分析师",
    role: "technical",
    status: "ready",
  },
  {
    id: "agent-3",
    name: "情绪分析师",
    role: "sentiment",
    status: "ready",
  },
  {
    id: "agent-4",
    name: "研究员",
    role: "researcher",
    status: "ready",
  },
  {
    id: "agent-5",
    name: "交易员",
    role: "trader",
    status: "ready",
  },
  {
    id: "agent-6",
    name: "风险管理员",
    role: "risk",
    status: "ready",
  },
];

export const scenarioConfigs: ScenarioConfig[] = [
  {
    id: "intraday",
    title: "日内 Alpha 猎手",
    tagline: "捕捉流动性错配与高频资金共振",
    horizon: "持有 1-3 天",
    focus: "量化资金流 / 高频盘口",
    gradient:
      "linear-gradient(140deg, rgba(91,140,255,0.4), rgba(20,26,55,0.9))",
    accent: "#5b8cff",
  },
  {
    id: "swing",
    title: "波段增强策略",
    tagline: "顺势抬升，叠加政策与估值修复",
    horizon: "持有 1-2 周",
    focus: "行业轮动 / 因子共振",
    gradient:
      "linear-gradient(140deg, rgba(143,95,255,0.35), rgba(24,30,64,0.95))",
    accent: "#8f5fff",
  },
  {
    id: "event",
    title: "事件驱动护航",
    tagline: "公告催化在即，稳健防守反击",
    horizon: "持有 3-5 天",
    focus: "催化跟踪 / 风险对冲",
    gradient:
      "linear-gradient(140deg, rgba(69,230,195,0.3), rgba(16,32,52,0.95))",
    accent: "#45e6c3",
  },
];

interface ScenarioBlueprint {
  summary: string;
  expectedReturn: number;
  riskScore: number;
  volatility: number;
  alphaScore: number;
  confidence: number;
  keySignals: string[];
  metrics: DecisionMetric[];
  highlights: DecisionHighlight[];
  timeline: DecisionTimelineItem[];
  agentDecisions: Omit<AgentDecision, "timestamp">[];
  overallRecommendation: "buy" | "sell" | "hold";
}

const scenarioBlueprints: Record<ScenarioId, ScenarioBlueprint> = {
  intraday: {
    summary:
      "高速成交数据与北向资金共振，短期内有望冲击上方压力带，建议分批建仓博取日内价差。",
    expectedReturn: 2.8,
    riskScore: 42,
    volatility: 38,
    alphaScore: 87,
    confidence: 0.86,
    overallRecommendation: "buy",
    keySignals: [
      "北向净流入 +3.2 亿，创 7 日新高",
      "盘口虚实比 1:1.8，高频买单主导",
      "行业热力值 78/100，量化因子共振",
    ],
    metrics: [
      {
        label: "Alpha Score",
        value: "87",
        delta: "+12",
        sentiment: "positive",
        progress: 0.87,
      },
      {
        label: "资金动能",
        value: "高",
        delta: "+9",
        sentiment: "positive",
        progress: 0.82,
      },
      {
        label: "回撤控制",
        value: "-2.1%",
        sentiment: "neutral",
        progress: 0.65,
      },
      {
        label: "成交效率",
        value: "92ms",
        sentiment: "positive",
        progress: 0.74,
      },
    ],
    highlights: [
      {
        title: "量化席位大单持续净买入",
        description:
          "机构席位在 15 分钟内净买入 1.1 亿，AI 预估仍有 8000 万资金等待入场。",
        impact: "flow",
      },
      {
        title: "突破即将确认",
        description: "5 日均线上穿 20 日均线，价量齐升，短线结构具备加速条件。",
        impact: "alpha",
      },
      {
        title: "即时风控可控",
        description:
          "波动率回落至近 20 日低位，最大回撤预计 2.4%，风险在安全阈值以内。",
        impact: "risk",
      },
    ],
    timeline: [
      {
        time: "09:35",
        title: "资金脉冲",
        impact: "北向高频资金净买入 1.2 亿",
        status: "completed",
      },
      {
        time: "10:15",
        title: "阻力测试",
        impact: "放量冲击 30 日均线，量价达成 1.8",
        status: "active",
      },
      {
        time: "13:30",
        title: "多空拉锯",
        impact: "盘口出现 3 次快速回踩测试支撑",
        status: "pending",
      },
      {
        time: "14:40",
        title: "策略执行",
        impact: "量化交易窗口开启，目标收益 2.5%-3%",
        status: "pending",
      },
    ],
    agentDecisions: [
      {
        agentId: "agent-1",
        agentName: "基本面分析师",
        analysis:
          "ROE 连续 4 个季度上修，利润率优于行业 2.3pct，短期内不存在基本面利空。",
        recommendation: "buy",
        confidence: 0.84,
        reasoning: "营收增速重新加速，资产质量稳定，当前估值折价 12%。",
      },
      {
        agentId: "agent-2",
        agentName: "技术分析师",
        analysis:
          "5 分钟级别均线形成多头排列，MACD 顶背离解除，存在日内加速机会。",
        recommendation: "buy",
        confidence: 0.81,
        reasoning: "突破 30 日均线且量能同步放大，目标位 3.2%。",
      },
      {
        agentId: "agent-3",
        agentName: "情绪分析师",
        analysis: "社媒热度指数 89，机构路演纪要曝光后情绪转正，日内情绪偏多。",
        recommendation: "buy",
        confidence: 0.78,
        reasoning: "情绪 J 因子回升至 0.73，散户净流入与机构同步。",
      },
      {
        agentId: "agent-4",
        agentName: "研究员",
        analysis: "政策面利好兑现在即，板块轮动窗口开启，建议日内增强配置。",
        recommendation: "buy",
        confidence: 0.72,
        reasoning: "银行板块 PB 倍数重返 0.9x，处于修复通道。",
      },
      {
        agentId: "agent-5",
        agentName: "交易员",
        analysis:
          "盘口上 30 秒内连扫 3 个价位，流动性极佳，建议从弱单开始逐步放量。",
        recommendation: "buy",
        confidence: 0.83,
        reasoning: "买一 > 卖一 1.9 倍，VWAP 下方 0.6%，适合建仓。",
      },
      {
        agentId: "agent-6",
        agentName: "风险管理员",
        analysis: "波动率维持在 21%，回撤预估 2.4%，设置 2.8% 止损即可覆盖。",
        recommendation: "buy",
        confidence: 0.75,
        reasoning: "VAR 模型显示 95% 置信区间下仍可保持正收益。",
      },
    ],
  },
  swing: {
    summary:
      "行业基本面共振改善，中期波段具备向上空间，建议顺势持有等待二次放量。",
    expectedReturn: 6.5,
    riskScore: 55,
    volatility: 48,
    alphaScore: 79,
    confidence: 0.78,
    overallRecommendation: "buy",
    keySignals: [
      "行业景气度指数 72，环比提升 8",
      "公募加仓排名跃升至前 10%，持仓集中度提升",
      "估值回归合理区间，PB 仍低于中枢 0.15",
    ],
    metrics: [
      {
        label: "中期胜率",
        value: "64%",
        delta: "+6",
        sentiment: "positive",
        progress: 0.64,
      },
      {
        label: "估值回归",
        value: "0.93x",
        sentiment: "neutral",
        progress: 0.58,
      },
      {
        label: "政策支持",
        value: "强化",
        delta: "+3",
        sentiment: "positive",
        progress: 0.7,
      },
      {
        label: "资金耐心",
        value: "14 天",
        sentiment: "positive",
        progress: 0.6,
      },
    ],
    highlights: [
      {
        title: "政策窗口亮起",
        description: "城商行改革方案落地，行业估值修复具备基本面支撑。",
        impact: "alpha",
      },
      {
        title: "机构持续加仓",
        description: "公募最新仓位周度提升 1.6pct，北向资金三周连续净买。",
        impact: "flow",
      },
      {
        title: "风险敞口可控",
        description: "久期匹配后 VAR 值维持在 4.8%，仍低于策略阈值。",
        impact: "risk",
      },
    ],
    timeline: [
      {
        time: "本周",
        title: "估值修复",
        impact: "PB 回升至 0.93x，接近行业中枢",
        status: "completed",
      },
      {
        time: "+5 天",
        title: "政策催化",
        impact: "金融委会议议题落地，预计板块二次提振",
        status: "active",
      },
      {
        time: "+9 天",
        title: "业绩披露",
        impact: "中报验证资产质量改善",
        status: "pending",
      },
      {
        time: "+14 天",
        title: "波段兑现",
        impact: "目标价位 7.2%，建议分批止盈",
        status: "pending",
      },
    ],
    agentDecisions: [
      {
        agentId: "agent-1",
        agentName: "基本面分析师",
        analysis: "息差修复与拨备释放共振，中报盈利预测上修 5.4%。",
        recommendation: "buy",
        confidence: 0.8,
        reasoning: "不良生成率下降 18bp，资产质量边际改善。",
      },
      {
        agentId: "agent-2",
        agentName: "技术分析师",
        analysis: "周线均线粘合向上，成交量温和放大，具备二浪抬升结构。",
        recommendation: "buy",
        confidence: 0.75,
        reasoning: "站稳 120 日均线，MACD 周线金叉初生。",
      },
      {
        agentId: "agent-3",
        agentName: "情绪分析师",
        analysis: "金融板块情绪边际改善，资金偏好从成长转向稳健收益。",
        recommendation: "hold",
        confidence: 0.68,
        reasoning: "情绪指数 62，处于偏多但需催化确认区间。",
      },
      {
        agentId: "agent-4",
        agentName: "研究员",
        analysis: "政策释放空间仍在，房地产链条风险可控，建议维持中性偏多。",
        recommendation: "buy",
        confidence: 0.74,
        reasoning: "行业 ROE 有望在三季度见底回升。",
      },
      {
        agentId: "agent-5",
        agentName: "交易员",
        analysis: "交投活跃度稳步上升，建议采用分批建仓 + 移动止盈策略。",
        recommendation: "buy",
        confidence: 0.72,
        reasoning: "五日均量 1.3 倍，换手率回升至 1.8%。",
      },
      {
        agentId: "agent-6",
        agentName: "风险管理员",
        analysis: "波动率 26%，仍在阈值内，建议设置 5.5% 防守线。",
        recommendation: "hold",
        confidence: 0.7,
        reasoning: "期限错配风险可控，关注宏观黑天鹅。",
      },
    ],
  },
  event: {
    summary:
      "公告催化尚需验证，建议控制仓位等待事件落地后再行放大杠杆，短期以守为攻。",
    expectedReturn: 3.1,
    riskScore: 62,
    volatility: 54,
    alphaScore: 68,
    confidence: 0.63,
    overallRecommendation: "hold",
    keySignals: [
      "今晚公告披露密度高，潜在催化待确认",
      "期权隐含波动率升至 27%，套保需求上升",
      "量化资金转向防守，仓位降低 6 pct",
    ],
    metrics: [
      {
        label: "事件概率",
        value: "72%",
        sentiment: "neutral",
        progress: 0.72,
      },
      {
        label: "风险对冲",
        value: "58",
        sentiment: "negative",
        progress: 0.58,
      },
      {
        label: "情绪温度",
        value: "48",
        sentiment: "negative",
        progress: 0.48,
      },
      {
        label: "波动警戒",
        value: "高",
        delta: "+5",
        sentiment: "negative",
        progress: 0.69,
      },
    ],
    highlights: [
      {
        title: "公告窗口即将开启",
        description: "核心事件集中在 48 小时内，建议等待确认后再加仓。",
        impact: "alpha",
      },
      {
        title: "隐含波动走高",
        description: "期权市场对冲成本抬升，风险预算需重新分配。",
        impact: "risk",
      },
      {
        title: "资金偏防御",
        description: "量化仓位降至 58%，对冲基金转向多空中性策略。",
        impact: "flow",
      },
    ],
    timeline: [
      {
        time: "D-1",
        title: "资金撤离",
        impact: "量化仓位降低 6 个百分点",
        status: "completed",
      },
      {
        time: "D Day",
        title: "公告发布",
        impact: "关注不良率指标与管理层指引",
        status: "active",
      },
      {
        time: "D+1",
        title: "市场反馈",
        impact: "判断市场定价是否充分消化",
        status: "pending",
      },
      {
        time: "D+3",
        title: "策略决策",
        impact: "视催化效果决定放大仓位与否",
        status: "pending",
      },
    ],
    agentDecisions: [
      {
        agentId: "agent-1",
        agentName: "基本面分析师",
        analysis: "公告前夕业绩指引尚未更新，需观测管理层最新口径。",
        recommendation: "hold",
        confidence: 0.62,
        reasoning: "缺乏核心数据验证，暂不扩大仓位。",
      },
      {
        agentId: "agent-2",
        agentName: "技术分析师",
        analysis: "价格处在箱体上沿，放量向上但缺乏确认，建议等待突破。",
        recommendation: "hold",
        confidence: 0.6,
        reasoning: "若放量跌破支撑需快速止损。",
      },
      {
        agentId: "agent-3",
        agentName: "情绪分析师",
        analysis: "市场分歧加剧，社交媒体情绪指数跌至 45。",
        recommendation: "sell",
        confidence: 0.55,
        reasoning: "短线情绪偏弱，利空预期升温。",
      },
      {
        agentId: "agent-4",
        agentName: "研究员",
        analysis: "事件落地前不宜过度押注，建议维持基准仓位。",
        recommendation: "hold",
        confidence: 0.66,
        reasoning: "公告的不确定性仍然较高。",
      },
      {
        agentId: "agent-5",
        agentName: "交易员",
        analysis: "盘口出现防守盘，量能不足以支持突破，适合观望。",
        recommendation: "hold",
        confidence: 0.58,
        reasoning: "维持轻仓，等待事件确认再行动。",
      },
      {
        agentId: "agent-6",
        agentName: "风险管理员",
        analysis: "隐含波动上行，建议增配保护性期权，控制回撤在 3%。",
        recommendation: "sell",
        confidence: 0.6,
        reasoning: "事件窗口风险较高，需留出防守空间。",
      },
    ],
  },
};

// 模拟智能体决策过程
export const simulateAgentDecisions = async (
  symbol: string,
  scenario: ScenarioId
): Promise<FinalDecision> => {
  // 模拟分析延迟
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const blueprint = scenarioBlueprints[scenario];

  const agentDecisions: AgentDecision[] = blueprint.agentDecisions.map(
    (decision, index) => ({
      ...decision,
      timestamp: Date.now() + index * 180,
    })
  );

  const confidence =
    agentDecisions.reduce((sum, d) => sum + d.confidence, 0) /
    agentDecisions.length;

  return {
    symbol,
    scenario,
    overallRecommendation: blueprint.overallRecommendation,
    confidence: confidence,
    expectedReturn: blueprint.expectedReturn,
    riskScore: blueprint.riskScore,
    volatility: blueprint.volatility,
    alphaScore: blueprint.alphaScore,
    agentDecisions,
    finalReasoning: `综合 ${agentDecisions.length} 位智能体观点，形成${
      blueprint.overallRecommendation
    }信号（置信度 ${(confidence * 100).toFixed(1)}%）。`,
    summary: blueprint.summary.replace("公司", symbol),
    keySignals: blueprint.keySignals,
    metrics: blueprint.metrics,
    highlights: blueprint.highlights,
    timeline: blueprint.timeline,
    timestamp: Date.now(),
  };
};

// 模拟实时价格更新
export const simulatePriceUpdate = (symbol: string): number => {
  const stock = mockStocks.find((s) => s.symbol === symbol);
  if (!stock) return 0;

  const change = (Math.random() - 0.5) * stock.price * 0.02; // ±2% 波动
  return stock.price + change;
};
