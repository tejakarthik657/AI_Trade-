// src/components/stock-card.tsx
'use client';
import { Stock } from "@/data/stocks";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit } from "lucide-react";

interface StockCardProps {
  stock: Stock;
  onTrade: (stock: Stock) => void;
}

export function StockCard({ stock, onTrade }: StockCardProps) {
  const isPositive = stock.change24h >= 0;

  const getTrendIcon = () => {
    switch (stock.aiPrediction.trend) {
      case 'UP': return <ArrowUpRight className="h-5 w-5 text-green-400" />;
      case 'DOWN': return <ArrowDownRight className="h-5 w-5 text-red-400" />;
      default: return <ArrowRight className="h-5 w-5 text-yellow-400" />;
    }
  };

  return (
    <div className="rounded-xl border border-gray-700 bg-gray-800 p-5 transition-all hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={stock.logoUrl} alt={`${stock.name} logo`} className="h-10 w-10" />
          <div>
            <h3 className="text-xl font-bold text-white">{stock.symbol}</h3>
            <p className="text-sm text-gray-400">{stock.name}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold text-white">${stock.price.toFixed(2)}</p>
          <p className={`text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}{stock.change24h.toFixed(2)}%
          </p>
        </div>
      </div>
      <div className="mt-4 rounded-lg border border-dashed border-gray-600 bg-gray-900/50 p-3">
        <div className="flex items-center gap-2">
            {getTrendIcon()}
            <p className="text-sm font-semibold text-cyan-300">
                Gemini AI Prediction: {stock.aiPrediction.trend} ({ (stock.aiPrediction.confidence * 100).toFixed(0) }%)
            </p>
        </div>
        <p className="mt-1 text-xs text-gray-400">{stock.aiPrediction.rationale}</p>
      </div>
      <button 
        onClick={() => onTrade(stock)}
        className="mt-4 w-full rounded-md bg-cyan-500 py-2 text-sm font-semibold text-white transition-all hover:bg-cyan-600 active:scale-95">
        Trade
      </button>
    </div>
  );
}