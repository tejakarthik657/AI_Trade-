// src/components/header.tsx
'use client';
import { Coins } from 'lucide-react';
import useFakeWallet from '@/hooks/use-fake-wallet';

export function Header() {
  const { usdcBalance, holdings } = useFakeWallet();
  const portfolioValue = Object.entries(holdings).reduce((acc, [symbol, amount]) => {
      // In a real app, you'd fetch the latest price here
      const stockPrice = 150; // Using a dummy price for calculation
      return acc + (amount * stockPrice);
  }, 0);

  return (
    <header className="sticky top-0 z-50 border-b bg-gray-900/50 backdrop-blur-md text-white">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Coins className="h-8 w-8 text-cyan-400" />
          <h1 className="text-2xl font-bold tracking-tighter">
            <span className="text-cyan-400">AI</span>DecentralizedStocks
          </h1>
        </div>
        <div className="flex items-center gap-6 rounded-lg bg-gray-800 p-3">
            <div className='text-center'>
                <div className='text-sm text-gray-400'>USDC Balance</div>
                <div className='font-mono text-lg font-semibold'>${usdcBalance.toFixed(2)}</div>
            </div>
             <div className='h-10 w-px bg-gray-700'></div>
            <div className='text-center'>
                <div className='text-sm text-gray-400'>Portfolio Value</div>
                <div className='font-mono text-lg font-semibold'>${portfolioValue.toFixed(2)}</div>
            </div>
        </div>
      </div>
    </header>
  );
}