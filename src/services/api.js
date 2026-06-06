const ALPHA_VANTAGE_KEY = 'demo';

export const apiService = {
  async fetchUSIndices() {
    try {
      const symbols = [
        { symbol: 'SPY', label: 'S&P 500' },
        { symbol: 'QQQ', label: 'NASDAQ' },
      ];
      const results = await Promise.all(symbols.map(async ({ symbol, label }) => {
        const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_KEY}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data?.['Global Quote']?.['05. price']) {
          return {
            symbol,
            label,
            price: parseFloat(data['Global Quote']['05. price']),
            changesPercentage: parseFloat(data['Global Quote']['10. change percent']) || null,
          };
        }
        return null;
      }));
      return results.filter(Boolean);
    } catch {
      return [];
    }
  },

  async fetchTopUSStocks() {
    try {
      const url = `https://www.alphavantage.co/query?function=TOP_GAINERS_LOSERS&apikey=${ALPHA_VANTAGE_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data?.top_gainers) {
        return data.top_gainers.slice(0, 3).map(s => ({
          symbol: s.ticker,
          name: s.ticker,
          price: parseFloat(s.price),
          changesPercentage: parseFloat(s.change_percentage),
        }));
      }
      return [];
    } catch {
      return [];
    }
  },

  async fetchTopCryptos() {
    try {
      const url = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=percent_change_24h&per_page=3&page=1';
      const res = await fetch(url);
      const data = await res.json();
      return Array.isArray(data) ? data.slice(0, 3) : [];
    } catch {
      return [];
    }
  },
};
