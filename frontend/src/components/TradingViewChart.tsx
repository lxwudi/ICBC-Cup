import React, { useEffect, useRef } from "react";
import { KLineData } from "../types";

interface TradingViewChartProps {
  data: KLineData[];
  symbol: string;
  height?: number;
  scenarioAccent?: string;
}

const TradingViewChart: React.FC<TradingViewChartProps> = ({
  data,
  symbol,
  height = 420,
  scenarioAccent = "var(--accent-primary)",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || data.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = container.clientWidth;
    const chartHeight = container.clientHeight;

    canvas.width = width * dpr;
    canvas.height = chartHeight * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${chartHeight}px`;
    ctx.resetTransform?.();
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, chartHeight);

    const gradient = ctx.createLinearGradient(0, 0, 0, chartHeight);
    gradient.addColorStop(0, "rgba(18, 26, 52, 0.92)");
    gradient.addColorStop(1, "rgba(8, 14, 30, 0.92)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, chartHeight);

    const prices = data.flatMap((d) => [d.high, d.low, d.open, d.close]);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = Math.max(maxPrice - minPrice, 1e-6);

    const margin = { top: 20, right: 40, bottom: 30, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = chartHeight - margin.top - margin.bottom;

    ctx.strokeStyle = "rgba(86, 105, 185, 0.32)";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 5; i++) {
      const y = margin.top + (innerHeight * i) / 5;
      ctx.beginPath();
      ctx.moveTo(margin.left, y);
      ctx.lineTo(width - margin.right, y);
      ctx.stroke();

      const price = maxPrice - (priceRange * i) / 5;
      ctx.fillStyle = "rgba(154, 168, 201, 0.9)";
      ctx.font = "12px Inter, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(price.toFixed(2), margin.left - 10, y + 4);
    }

    const visibleBars = Math.min(data.length, 40);
    const barWidth = (innerWidth / visibleBars) * 0.6;
    const startIndex = Math.max(0, data.length - visibleBars);

    for (let i = startIndex; i < data.length; i++) {
      const bar = data[i];
      const x =
        margin.left + ((i - startIndex) * innerWidth) / (visibleBars - 1 || 1);

      const yOpen =
        margin.top + innerHeight * (1 - (bar.open - minPrice) / priceRange);
      const yClose =
        margin.top + innerHeight * (1 - (bar.close - minPrice) / priceRange);
      const yHigh =
        margin.top + innerHeight * (1 - (bar.high - minPrice) / priceRange);
      const yLow =
        margin.top + innerHeight * (1 - (bar.low - minPrice) / priceRange);

      const isUp = bar.close >= bar.open;
      const bullishColor = "#2bd6a9";
      const bearishColor = "#f87171";

      ctx.strokeStyle = isUp ? bullishColor : bearishColor;
      ctx.fillStyle = isUp ? bullishColor : bearishColor;

      ctx.beginPath();
      ctx.moveTo(x, yHigh);
      ctx.lineTo(x, yLow);
      ctx.stroke();

      const bodyTop = Math.min(yOpen, yClose);
      const bodyHeight = Math.max(Math.abs(yOpen - yClose), 1);
      const rectX = x - barWidth / 2;

      ctx.fillRect(rectX, bodyTop, barWidth, bodyHeight);
    }

    const latest = data[data.length - 1];
    ctx.fillStyle = scenarioAccent;
    ctx.font = "13px Inter, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(
      `最新价 ${latest.close.toFixed(2)}`,
      width - margin.right,
      margin.top - 6
    );
  }, [data, height, scenarioAccent]);

  return (
    <div className="chart-wrapper" style={{ height }}>
      <div
        className="card-header"
        style={{
          padding: "22px 22px 0",
          alignItems: "flex-end",
        }}
      >
        <div>
          <span className="card-title">{symbol} · 模拟 K 线推演</span>
          <div className="card-subtitle">TradingView 风格可视化 · 高频重绘</div>
        </div>
        <span className="summary-pill" style={{ background: "rgba(82,104,200,0.28)" }}>
          数据源：模拟行情
        </span>
      </div>
      <div
        ref={containerRef}
        style={{
          position: "relative",
          height: `calc(${height}px - 96px)`,
          margin: "12px 22px 22px",
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid rgba(76, 96, 178, 0.35)",
          boxShadow: "inset 0 0 30px rgba(18, 26, 52, 0.45)",
        }}
      >
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};

export default TradingViewChart;