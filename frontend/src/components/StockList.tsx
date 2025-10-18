import React from "react";
import { StockData } from "../types";

interface StockListProps {
  stocks: StockData[];
  selectedSymbol?: string;
  onSelectStock: (stock: StockData) => void;
}

const StockList: React.FC<StockListProps> = ({
  stocks,
  selectedSymbol,
  onSelectStock,
}) => {
  return (
    <div className="stock-list">
      {stocks.map((stock) => {
        const isActive = stock.symbol === selectedSymbol;
        const changeClass = stock.change >= 0 ? "positive" : "negative";
        const changeText = `${stock.change >= 0 ? "+" : ""}${stock.change.toFixed(
          2
        )}`;
        const changePercentText = `${stock.change >= 0 ? "+" : ""}${stock.changePercent.toFixed(
          2
        )}%`;
        const marketCapText =
          stock.marketCap && stock.marketCap > 0
            ? `¥${(stock.marketCap / 1e8).toFixed(1)}亿`
            : "—";

        return (
          <button
            key={stock.symbol}
            type="button"
            className={`stock-item ${isActive ? "active" : ""}`}
            onClick={() => onSelectStock(stock)}
          >
            <div className="stock-name">
              <span>{stock.name}</span>
              <span className={`stock-change ${changeClass}`}>
                {changeText} ({changePercentText})
              </span>
            </div>
            <div className="stock-price">
              <span>¥{stock.price.toFixed(2)}</span>
              <span className="stock-symbol">{stock.symbol}</span>
            </div>
            <div className="stock-meta">
              <span>成交量 {stock.volume.toLocaleString()}</span>
              <span>市值 {marketCapText}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default StockList;