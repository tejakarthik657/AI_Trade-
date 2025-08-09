// src/app/page.tsx
'use client';
import { useState } from 'react';
import { Header } from '@/components/header';
import { StockCard } from '@/components/stock-card';
import { TradeModal } from '@/components/trade-modal';
import { stockData, Stock } from '@/data/stocks';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

  const handleOpenTradeModal = (stock: Stock) => {
    setSelectedStock(stock);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStock(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold tracking-tight">Available Markets</h2>
        <p className="mt-2 text-gray-400">Trade tokenized stocks with predictions from Gemini AI.</p>
        
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stockData.map((stock) => (
            <StockCard 
              key={stock.symbol} 
              stock={stock} 
              onTrade={handleOpenTradeModal} 
            />
          ))}
        </div>
      </main>
      
      <TradeModal stock={selectedStock} onClose={handleCloseModal} />
    </div>
  );
}