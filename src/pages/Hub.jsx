import { useState, useEffect } from 'react';
import { Loader2, TrendingUp, TrendingDown } from 'lucide-react';
import { apiService } from '../services/api';

function MarketCard({ title, data, loading, error }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <p className="text-sm font-semibold text-gray-500 mb-3">{title}</p>
      {loading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={24} className="animate-spin text-primary" />
        </div>
      ) : error ? (
        <p className="text-red-500 text-sm text-center py-4">{error}</p>
      ) : data ? (
        <div>
          <p className="text-2xl font-bold text-gray-900">{typeof data.price === 'number' ? data.price.toLocaleString() : 'N/A'}</p>
          {data.changesPercentage !== undefined && data.changesPercentage !== null && (
            <div className={`flex items-center gap-1 mt-1 ${data.changesPercentage >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
              {data.changesPercentage >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span className="text-sm font-semibold">{data.changesPercentage.toFixed(2)}%</span>
            </div>
          )}
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Data unavailable</p>
      )}
    </div>
  );
}

function StockRow({ symbol, name, price, changesPercentage }) {
  const isPositive = changesPercentage >= 0;
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div>
        <p className="font-semibold text-gray-900">{symbol}</p>
        <p className="text-xs text-gray-500">{name}</p>
      </div>
      <div className="text-right">
        <p className="font-semibold text-gray-900">${typeof price === 'number' ? price.toLocaleString() : '--'}</p>
        {changesPercentage !== undefined && (
          <p className={`text-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
            {isPositive ? '+' : ''}{changesPercentage.toFixed(2)}%
          </p>
        )}
      </div>
    </div>
  );
}

export default function Hub() {
  const [indices, setIndices] = useState(null);
  const [topStocks, setTopStocks] = useState([]);
  const [topCryptos, setTopCryptos] = useState([]);
  const [loadingStocks, setLoadingStocks] = useState(true);
  const [loadingCryptos, setLoadingCryptos] = useState(true);
  const [errorStocks, setErrorStocks] = useState(null);
  const [errorCryptos, setErrorCryptos] = useState(null);

  useEffect(() => {
    async function fetchStocks() {
      setLoadingStocks(true);
      try {
        const [idx, stocks] = await Promise.all([
          apiService.fetchUSIndices(),
          apiService.fetchTopUSStocks(),
        ]);
        const stats = {};
        idx.forEach(i => {
          if (i.symbol === 'QQQ' || i.label === 'NASDAQ') stats.nasdaq = i;
          if (i.symbol === 'SPY' || i.label === 'S&P 500') stats.sp500 = i;
        });
        setIndices(stats);
        setTopStocks(stocks);
      } catch {
        setErrorStocks('Failed to load stock data');
      } finally {
        setLoadingStocks(false);
      }
    }

    async function fetchCryptos() {
      setLoadingCryptos(true);
      try {
        const cryptos = await apiService.fetchTopCryptos();
        setTopCryptos(cryptos);
      } catch {
        setErrorCryptos('Failed to load crypto data');
      } finally {
        setLoadingCryptos(false);
      }
    }

    fetchStocks();
    fetchCryptos();
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Market Hub</h1>

      {/* US Market Overview */}
      <p className="text-lg font-semibold text-gray-800 mb-3">US Stock Market Overview</p>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <MarketCard
          title="NASDAQ (QQQ)"
          data={indices?.nasdaq}
          loading={loadingStocks}
          error={errorStocks}
        />
        <MarketCard
          title="S&P 500 (SPY)"
          data={indices?.sp500}
          loading={loadingStocks}
          error={errorStocks}
        />
      </div>

      {/* Top Stocks */}
      <p className="text-lg font-semibold text-gray-800 mb-3">Top 3 Performing US Stocks</p>
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-8">
        {loadingStocks ? (
          <div className="flex justify-center py-6">
            <Loader2 size={24} className="animate-spin text-primary" />
          </div>
        ) : errorStocks ? (
          <p className="text-red-500 text-sm text-center py-4">{errorStocks}</p>
        ) : topStocks.length > 0 ? (
          topStocks.map(s => (
            <StockRow key={s.symbol} {...s} />
          ))
        ) : (
          <p className="text-gray-400 text-sm text-center py-6">Stock data is currently unavailable. Please try again later.</p>
        )}
      </div>

      {/* Top Cryptos */}
      <p className="text-lg font-semibold text-gray-800 mb-3">Top 3 Performing Crypto</p>
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        {loadingCryptos ? (
          <div className="flex justify-center py-6">
            <Loader2 size={24} className="animate-spin text-primary" />
          </div>
        ) : errorCryptos ? (
          <p className="text-red-500 text-sm text-center py-4">{errorCryptos}</p>
        ) : topCryptos.length > 0 ? (
          topCryptos.map(c => (
            <StockRow
              key={c.id}
              symbol={c.symbol?.toUpperCase()}
              name={c.name}
              price={c.current_price}
              changesPercentage={c.price_change_percentage_24h}
            />
          ))
        ) : (
          <p className="text-gray-400 text-sm text-center py-6">Crypto data is currently unavailable. Please try again later.</p>
        )}
      </div>
    </div>
  );
}
