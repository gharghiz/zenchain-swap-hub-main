import React, { useState } from 'react';
import { ArrowUpDown, Settings, ChevronDown } from 'lucide-react';
import TokenModal from './TokenModal';

interface Token {
  symbol: string;
  name: string;
  icon: string;
  address: string;
  decimals: number;
  balance?: string;
}

interface SwapCardProps {
  tokens: Token[];
  onSwap: (fromToken: Token, toToken: Token, fromAmount: string) => void;
  onApprove: (token: Token, amount: string) => void;
  isSwapping: boolean;
  exchangeRate?: string;
  slippage: number;
  setSlippage: (value: number) => void;
}

const SwapCard: React.FC<SwapCardProps> = ({
  tokens,
  onSwap,
  onApprove,
  isSwapping,
  exchangeRate,
  slippage,
  setSlippage
}) => {
  const [fromToken, setFromToken] = useState<Token | null>(tokens[0] || null);
  const [toToken, setToToken] = useState<Token | null>(null);
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  const [selectingFor, setSelectingFor] = useState<'from' | 'to'>('from');
  const [showSettings, setShowSettings] = useState(false);

  const handleTokenSelect = (token: Token) => {
    if (selectingFor === 'from') {
      setFromToken(token);
    } else {
      setToToken(token);
    }
  };

  const handleSwapDirection = () => {
    const tempToken = fromToken;
    const tempAmount = fromAmount;
    setFromToken(toToken);
    setToToken(tempToken);
    setFromAmount(toAmount);
    setToAmount(tempAmount);
  };

  const handleMaxClick = () => {
    if (fromToken?.balance) {
      setFromAmount(fromToken.balance);
    }
  };

  const canSwap = fromToken && toToken && fromAmount && !isSwapping;

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="card-elevated rounded-2xl p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Swap</h2>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-surface rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Slippage Tolerance</span>
              <div className="flex items-center gap-2">
                {[0.1, 0.5, 1.0].map((value) => (
                  <button
                    key={value}
                    onClick={() => setSlippage(value)}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                      slippage === value 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-secondary hover:bg-secondary-hover'
                    }`}
                  >
                    {value}%
                  </button>
                ))}
                <input
                  type="number"
                  value={slippage}
                  onChange={(e) => setSlippage(parseFloat(e.target.value) || 0)}
                  className="w-16 px-2 py-1 bg-input border border-input-border rounded-lg text-sm text-center"
                  step="0.1"
                  min="0"
                  max="50"
                />
              </div>
            </div>
          </div>
        )}

        {/* From Token */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-muted">
            <span>From</span>
            {fromToken?.balance && (
              <span>Balance: {fromToken.balance} {fromToken.symbol}</span>
            )}
          </div>
          <div className="bg-surface rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <input
                type="number"
                placeholder="0.0"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="bg-transparent text-2xl font-medium outline-none flex-1 w-0"
              />
              <div className="flex items-center gap-2">
                {fromToken?.balance && (
                  <button
                    onClick={handleMaxClick}
                    className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors"
                  >
                    MAX
                  </button>
                )}
                <button
                  onClick={() => {
                    setSelectingFor('from');
                    setIsTokenModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-3 py-2 bg-secondary hover:bg-secondary-hover rounded-lg transition-colors"
                >
                  {fromToken ? (
                    <>
                      <img src={fromToken.icon} alt={fromToken.symbol} className="w-6 h-6 rounded-full" />
                      <span className="font-medium">{fromToken.symbol}</span>
                    </>
                  ) : (
                    <span className="text-muted">Select token</span>
                  )}
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Swap Direction Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSwapDirection}
            className="p-2 bg-surface border border-card-border rounded-lg hover:bg-surface-elevated transition-colors"
          >
            <ArrowUpDown className="w-5 h-5" />
          </button>
        </div>

        {/* To Token */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-muted">
            <span>To</span>
            {toToken?.balance && (
              <span>Balance: {toToken.balance} {toToken.symbol}</span>
            )}
          </div>
          <div className="bg-surface rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <input
                type="number"
                placeholder="0.0"
                value={toAmount}
                onChange={(e) => setToAmount(e.target.value)}
                className="bg-transparent text-2xl font-medium outline-none flex-1 w-0"
                readOnly
              />
              <button
                onClick={() => {
                  setSelectingFor('to');
                  setIsTokenModalOpen(true);
                }}
                className="flex items-center gap-2 px-3 py-2 bg-secondary hover:bg-secondary-hover rounded-lg transition-colors"
              >
                {toToken ? (
                  <>
                    <img src={toToken.icon} alt={toToken.symbol} className="w-6 h-6 rounded-full" />
                    <span className="font-medium">{toToken.symbol}</span>
                  </>
                ) : (
                  <span className="text-muted">Select token</span>
                )}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Exchange Rate */}
        {exchangeRate && fromToken && toToken && (
          <div className="text-sm text-muted text-center">
            1 {fromToken.symbol} = {exchangeRate} {toToken.symbol}
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={() => {
            if (canSwap) {
              onSwap(fromToken!, toToken!, fromAmount);
            }
          }}
          disabled={!canSwap}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
            canSwap
              ? 'bg-gradient-primary text-primary-foreground hover:opacity-90 glow'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          {isSwapping ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-primary-foreground/20 border-t-primary-foreground rounded-full animate-spin" />
              Swapping...
            </div>
          ) : !fromToken ? (
            'Select a token'
          ) : !toToken ? (
            'Select a token'
          ) : !fromAmount ? (
            'Enter an amount'
          ) : (
            'Swap'
          )}
        </button>
      </div>

      <TokenModal
        isOpen={isTokenModalOpen}
        onClose={() => setIsTokenModalOpen(false)}
        onSelectToken={handleTokenSelect}
        tokens={tokens}
      />
    </div>
  );
};

export default SwapCard;