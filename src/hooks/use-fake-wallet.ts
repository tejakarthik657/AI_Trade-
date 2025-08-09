// src/hooks/use-fake-wallet.ts
import { create } from 'zustand';
import { stockData } from '@/data/stocks';

interface Holdings {
  [symbol: string]: number; // e.g., { 'APPL': 10, 'TSLA': 5 }
}

interface WalletState {
  usdcBalance: number;
  holdings: Holdings;
  buyStock: (symbol: string, usdAmount: number) => boolean;
  sellStock: (symbol: string, stockAmount: number) => void;
}

const useFakeWallet = create<WalletState>((set, get) => ({
  usdcBalance: 10000, // Start with $10,000 USDC
  holdings: {},

  buyStock: (symbol: string, usdAmount: number) => {
    const { usdcBalance, holdings } = get();
    const stock = stockData.find((s) => s.symbol === symbol);

    if (!stock || usdAmount > usdcBalance || usdAmount <= 0) {
      return false; // Transaction failed
    }

    const stockAmount = usdAmount / stock.price;
    const newHoldings = { ...holdings };
    newHoldings[symbol] = (newHoldings[symbol] || 0) + stockAmount;

    set({
      usdcBalance: usdcBalance - usdAmount,
      holdings: newHoldings,
    });
    return true; // Transaction successful
  },

  sellStock: (symbol: string, stockAmount: number) => {
    const { holdings } = get();
    const stock = stockData.find((s) => s.symbol === symbol);

    if (!stock || stockAmount <= 0 || stockAmount > (holdings[symbol] || 0)) {
      return; // Can't sell what you don't have
    }

    const usdAmount = stockAmount * stock.price;
    const newHoldings = { ...holdings };
    newHoldings[symbol] -= stockAmount;

    if (newHoldings[symbol] < 0.00001) {
      delete newHoldings[symbol]; // Clean up if balance is near zero
    }
    
    set((state) => ({
      usdcBalance: state.usdcBalance + usdAmount,
      holdings: newHoldings,
    }));
  },
}));

export default useFakeWallet;