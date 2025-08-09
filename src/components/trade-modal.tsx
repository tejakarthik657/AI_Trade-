// src/components/trade-modal.tsx
'use client';
import { Stock } from "@/data/stocks";
import useFakeWallet from "@/hooks/use-fake-wallet";
import { X } from "lucide-react";
import { useState } from "react";

interface TradeModalProps {
  stock: Stock | null;
  onClose: () => void;
}

export function TradeModal({ stock, onClose }: TradeModalProps) {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');
  const { usdcBalance, holdings, buyStock, sellStock } = useFakeWallet();
  const userStockHolding = holdings[stock?.symbol || ''] || 0;

  if (!stock) return null;

  const handleTrade = () => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) return;

    if (activeTab === 'buy') {
        const success = buyStock(stock.symbol, numericAmount);
        if(success) onClose();
        else alert("Insufficient funds or invalid amount!");
    } else {
        sellStock(stock.symbol, numericAmount);
        onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border border-gray-700 bg-gray-800 p-6 text-white">
        <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Trade {stock.symbol}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><X /></button>
        </div>
        
        <div className="mt-4 flex rounded-lg bg-gray-700 p-1">
            <button onClick={() => setActiveTab('buy')} className={`w-1/2 rounded-md p-2 text-sm font-semibold ${activeTab === 'buy' ? 'bg-cyan-500' : ''}`}>Buy</button>
            <button onClick={() => setActiveTab('sell')} className={`w-1/2 rounded-md p-2 text-sm font-semibold ${activeTab === 'sell' ? 'bg-cyan-500' : ''}`}>Sell</button>
        </div>

        <div className="mt-4">
            <label className="text-sm text-gray-400">
                {activeTab === 'buy' ? `Amount in USDC to spend` : `Amount of ${stock.symbol} to sell`}
            </label>
            <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="mt-1 w-full rounded-md border border-gray-600 bg-gray-900 p-3 text-lg font-mono"
            />
            <p className="mt-1 text-right text-xs text-gray-400">
                {activeTab === 'buy' ? `Balance: $${usdcBalance.toFixed(2)}` : `Holding: ${userStockHolding.toFixed(4)} ${stock.symbol}`}
            </p>
        </div>

        <button onClick={handleTrade} className="mt-6 w-full rounded-md bg-cyan-500 py-3 font-semibold uppercase tracking-wider transition hover:bg-cyan-600 active:scale-95">
          {activeTab} {stock.symbol}
        </button>
      </div>
    </div>
  );
}