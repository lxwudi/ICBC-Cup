import React from "react";
import { StockData } from "../types";

interface TickerBarProps {
  items: StockData[];
}

const TickerBar: React.FC<TickerBarProps> = ({ items }) => {
  const tickerItems = [...items, ...items];

  return (
    <div className="ticker-bar">
      <div className="ticker-track">
        {tickerItems.map((stock, index) => {
          const changeClass = stock.change >= 0 ? "positive" : "negative";
          const changeText = `${stock.change >= 0 ? "+" : ""}${stock.changePercent.toFixed(
            2
          )}%`;

          return (
            <div className="ticker-item" key={`${stock.symbol}-${index}`}>
              <span className="ticker-symbol">{stock.symbol}</span>
              <span>{stock.name}</span>
              <span className={`ticker-change ${changeClass}`}>{changeText}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TickerBar;
