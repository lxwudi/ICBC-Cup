import React, { useState } from "react";
import { StockData, Order, FinalDecision } from "../types";

interface TradingPanelProps {
  selectedStock?: StockData;
  onPlaceOrder: (order: Omit<Order, "id" | "timestamp" | "status">) => void;
  orders: Order[];
  finalDecision?: FinalDecision | null;
}

const TradingPanel: React.FC<TradingPanelProps> = ({
  selectedStock,
  onPlaceOrder,
  orders,
  finalDecision,
}) => {
  const [quantity, setQuantity] = useState(100);
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [limitPrice, setLimitPrice] = useState("");

  const handlePlaceOrder = (side: "buy" | "sell") => {
    if (!selectedStock) return;

    const price =
      orderType === "market"
        ? selectedStock.price
        : parseFloat(limitPrice || `${selectedStock.price}`);

    onPlaceOrder({
      symbol: selectedStock.symbol,
      side,
      price,
      quantity,
    });

    setQuantity(100);
    setLimitPrice("");
  };

  const recommendationLabel = finalDecision
    ? {
        buy: "买入信号",
        sell: "卖出信号",
        hold: "观望信号",
      }[finalDecision.overallRecommendation]
    : null;

  const recommendationClass = finalDecision
    ? finalDecision.overallRecommendation
    : undefined;

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div className="card-header" style={{ marginBottom: 0 }}>
        <div>
          <span className="card-title">交易执行面板</span>
          <div className="card-subtitle">
            {selectedStock
              ? `${selectedStock.name} · ${selectedStock.symbol}`
              : "请选择一个标的以生成订单"}
          </div>
        </div>
        {finalDecision && (
          <span className={`debate-recommendation ${recommendationClass}`}>
            {recommendationLabel}
          </span>
        )}
      </div>

      {selectedStock ? (
        <div className="order-form">
          <div className="signal-board">
            <div className="signal-item">
              <strong>最新价</strong>
              <div style={{ fontSize: "20px", marginTop: "6px" }}>
                ¥{selectedStock.price.toFixed(2)}
              </div>
            </div>
            <div className="signal-item">
              <strong>日变动</strong>
              <div
                style={{
                  fontSize: "20px",
                  marginTop: "6px",
                  color:
                    selectedStock.change >= 0
                      ? "var(--positive)"
                      : "var(--negative)",
                }}
              >
                {selectedStock.change >= 0 ? "+" : ""}
                {selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
              </div>
            </div>
            {finalDecision && (
              <div className="signal-item">
                <strong>目标收益</strong>
                <div style={{ fontSize: "20px", marginTop: "6px" }}>
                  {finalDecision.expectedReturn.toFixed(1)}%
                </div>
              </div>
            )}
          </div>

          <div className="input-row">
            <label className="input-label">订单类型</label>
            <select
              className="select-control"
              value={orderType}
              onChange={(e) => setOrderType(e.target.value as "market" | "limit")}
            >
              <option value="market">市价单</option>
              <option value="limit">限价单</option>
            </select>
          </div>

          {orderType === "limit" && (
            <div className="input-row">
              <label className="input-label">限价</label>
              <input
                className="input-control"
                type="number"
                value={limitPrice}
                placeholder={selectedStock.price.toFixed(2)}
                onChange={(e) => setLimitPrice(e.target.value)}
              />
            </div>
          )}

          <div className="input-row">
            <label className="input-label">数量</label>
            <input
              className="input-control"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 0)}
            />
          </div>

          <div className="trade-actions">
            <button
              type="button"
              className="trade-button buy"
              onClick={() => handlePlaceOrder("buy")}
            >
              买入
            </button>
            <button
              type="button"
              className="trade-button sell"
              onClick={() => handlePlaceOrder("sell")}
            >
              卖出
            </button>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          请选择左侧的股票或场景完成行情加载后再尝试下单。
        </div>
      )}

      <div>
        <div className="card-subtitle" style={{ marginBottom: "10px" }}>
          订单记录
        </div>
        {orders.length > 0 ? (
          <div className="order-list">
            {orders.map((order) => (
              <div key={order.id} className="order-item">
                <div>
                  <div style={{ fontWeight: 600 }}>{order.symbol}</div>
                  <div className={`order-side ${order.side}`}>
                    {order.side === "buy" ? "买入" : "卖出"} {order.quantity} 股
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 600 }}>¥{order.price.toFixed(2)}</div>
                  <span className={`order-status ${order.status}`}>
                    {order.status === "pending"
                      ? "待成交"
                      : order.status === "filled"
                      ? "已成交"
                      : "已取消"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">暂无订单记录</div>
        )}
      </div>
    </section>
  );
};

export default TradingPanel;