import React from 'react';
import { TokenDetail } from '../services/signalsAPI';

interface TokenDetailViewProps {
  token: TokenDetail;
  onBack: () => void;
  isInWatchlist: boolean;
  onWatchlistToggle: (symbol: string) => void;
  onTrackView: (symbol: string) => void;
}

export const TokenDetailView: React.FC<TokenDetailViewProps> = ({
  token,
  onBack,
  isInWatchlist,
  onWatchlistToggle,
  onTrackView
}) => {
  React.useEffect(() => {
    onTrackView(token.symbol);
  }, [token.symbol]); // Removed onTrackView from dependencies to prevent infinite loop

  const isNumber = (v: unknown): v is number => typeof v === 'number' && !Number.isNaN(v);

  const formatNumber = (num?: number): string => {
    if (!isNumber(num)) return '-';
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toFixed(2);
  };

  const formatPrice = (price?: number): string => {
    if (!isNumber(price)) return '-';
    if (price < 0.01) return price.toFixed(8);
    if (price < 1) return price.toFixed(4);
    return price.toFixed(2);
  };

  const getSignalColor = (value?: number): string => {
    if (!isNumber(value)) return 'text-gray-400';
    if (value > 0) return 'text-green-400';
    if (value < 0) return 'text-red-400';
    return 'text-gray-400';
  };

  const getSignalBgColor = (value?: number): string => {
    if (!isNumber(value)) return 'bg-gray-500/20';
    if (value > 0) return 'bg-green-500/20';
    if (value < 0) return 'bg-red-500/20';
    return 'bg-gray-500/20';
  };

  const getSignalStrength = (value: number): string => {
    const absValue = Math.abs(value);
    if (absValue > 5) return 'Very Strong';
    if (absValue > 3) return 'Strong';
    if (absValue > 1) return 'Moderate';
    return 'Weak';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-cyan-900 text-white p-2 text-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={onBack}
          className="p-1.5 rounded-md bg-slate-800/50 hover:bg-slate-700/50 transition-colors text-xs"
        >
          ← Back
        </button>
        <button
          onClick={() => onWatchlistToggle(token.symbol)}
          className={`p-1.5 rounded-md transition-colors text-xs ${isInWatchlist
            ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
            : 'bg-slate-700/50 text-slate-400 hover:bg-slate-600/50'
            }`}
        >
          {isInWatchlist ? '★ Watchlist' : '☆ Add'}
        </button>
      </div>

      {/* Token Header */}
      <div className="bg-slate-800/80 rounded-lg p-3 mb-3 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-sm">
            {token.symbol}
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">{token.symbol}</h1>
            <span className={`text-xs px-2 py-0.5 rounded-full ${token.type === 'memecoin' ? 'bg-purple-500/20 text-purple-300' : 'bg-blue-500/20 text-blue-300'
              }`}>
              {token.type}
            </span>
          </div>
        </div>

        <p className="text-slate-300 text-xs">{token.description}</p>
      </div>

      {/* Main Signal */}
      <div className="bg-slate-800/80 rounded-lg p-3 mb-3 border border-slate-700/50">
        <h2 className="text-sm font-bold text-white mb-2">6h Momentum Signal</h2>
        <div className="text-center">
          <div className={`text-2xl font-bold ${getSignalColor(token.hx_mom6)} mb-1`}>
            {token.hx_mom6 > 0 ? '+' : ''}{token.hx_mom6.toFixed(2)}%
          </div>
          <div className="text-slate-400 text-xs">
            {getSignalStrength(token.hx_mom6)} Signal
          </div>
        </div>
      </div>

      {/* Signal Drivers Grid - Only available metrics */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className={`p-2 rounded-lg ${getSignalBgColor(token.hx_buzz6)}`}>
          <h3 className="text-xs font-semibold text-slate-400 mb-1">Social Volume</h3>
          <div className={`text-lg font-bold ${getSignalColor(token.hx_buzz6)}`}>
            {isNumber(token.hx_buzz6) ? `${token.hx_buzz6 > 0 ? '+' : ''}${token.hx_buzz6.toFixed(1)}%` : '-'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Social volume change
          </div>
        </div>

        <div className={`p-2 rounded-lg ${getSignalBgColor(token.hx_liq6)}`}>
          <h3 className="text-xs font-semibold text-slate-400 mb-1">Market Volume</h3>
          <div className={`text-lg font-bold ${getSignalColor(token.hx_liq6)}`}>
            {isNumber(token.hx_liq6) ? `${token.hx_liq6 > 0 ? '+' : ''}${token.hx_liq6.toFixed(1)}%` : '-'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Market volume change
          </div>
        </div>

        <div className={`p-2 rounded-lg ${getSignalBgColor(token.hx_rankimp6)}`}>
          <h3 className="text-xs font-semibold text-slate-400 mb-1">AltRank Change</h3>
          <div className={`text-lg font-bold ${getSignalColor(token.hx_rankimp6)}`}>
            {isNumber(token.hx_rankimp6) ? `${token.hx_rankimp6 > 0 ? '+' : ''}${token.hx_rankimp6.toFixed(1)}` : '-'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            AltRank change (negated)
          </div>
        </div>

        <div className={`p-2 rounded-lg ${getSignalBgColor(token.hx_sent6)}`}>
          <h3 className="text-xs font-semibold text-slate-400 mb-1">Sentiment Change</h3>
          <div className={`text-lg font-bold ${getSignalColor(token.hx_sent6)}`}>
            {isNumber(token.hx_sent6) ? `${token.hx_sent6 > 0 ? '+' : ''}${token.hx_sent6.toFixed(1)}%` : '-'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Sentiment change
          </div>
        </div>
      </div>

      {/* Market Data - Not available from database */}

      {/* Social Metrics */}
      <div className="bg-slate-800/80 rounded-lg p-3 mb-3 border border-slate-700/50">
        <h2 className="text-sm font-bold text-white mb-2">Social Metrics</h2>
        <div className="grid grid-cols-1 gap-2">
          <div>
            <div className="text-xs text-slate-400">Contributors Change</div>
            <div className="text-sm font-bold text-white">{isNumber(token.contributors_active) ? `${token.contributors_active > 0 ? '+' : ''}${token.contributors_active.toFixed(1)}%` : '-'}</div>
          </div>
        </div>
      </div>

      {/* Social Links */}
      {token.social_links && (
        <div className="bg-slate-800/80 rounded-lg p-3 border border-slate-700/50">
          <h2 className="text-sm font-bold text-white mb-2">Social Links</h2>
          <div className="flex gap-2 flex-wrap">
            {token.social_links.twitter && (
              <a
                href={token.social_links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 bg-blue-600 hover:bg-blue-700 rounded-md text-white font-medium transition-colors text-xs"
              >
                Twitter
              </a>
            )}
            {token.social_links.telegram && (
              <a
                href={token.social_links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 bg-blue-500 hover:bg-blue-600 rounded-md text-white font-medium transition-colors text-xs"
              >
                Telegram
              </a>
            )}
            {token.social_links.discord && (
              <a
                href={token.social_links.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-medium transition-colors text-xs"
              >
                Discord
              </a>
            )}
            {token.website && (
              <a
                href={token.website}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 bg-slate-600 hover:bg-slate-700 rounded-md text-white font-medium transition-colors text-xs"
              >
                Website
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
