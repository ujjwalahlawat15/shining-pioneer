import { useState, useEffect } from 'react';
import { RefreshCw, TrendingUp, DollarSign, Activity, BarChart2 } from 'lucide-react';
import StockChart from '../components/StockChart';
import MetricsCard from '../components/MetricsCard';
import DateRangePicker from '../components/DateRangePicker';
import LoadingSpinner from '../components/LoadingSpinner';
import { getHistoricalData } from '../services/api';

const STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'GOOG', name: 'Alphabet Inc.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'RELIANCE', name: 'Reliance Industries' },
  { symbol: 'TCS', name: 'Tata Consultancy Services' }
];

export default function Dashboard() {
  const [symbol, setSymbol] = useState('AAPL');
  const [startDate, setStartDate] = useState('2023-01-01');
  const [endDate, setEndDate] = useState('2023-12-31');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [chartData, setChartData] = useState([]);
  const [metrics, setMetrics] = useState({
    currentPrice: 0,
    weekHigh: 0,
    weekLow: 0,
    avgVolume: 0,
    trend: 'neutral',
    trendValue: 0
  });

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getHistoricalData(symbol, startDate, endDate);
      
      // Transform data for chart if not structured perfectly
      const formatted = [];
      const len = data.dates?.length || 0;
      for (let i = 0; i < len; i++) {
        formatted.push({
          date: data.dates[i],
          open: data.open[i],
          high: data.high[i],
          low: data.low[i],
          close: data.close[i],
          volume: data.volume[i]
        });
      }
      
      setChartData(formatted);
      
      if (formatted.length > 0) {
        // Calculate mock metrics from the returned data
        const latest = formatted[formatted.length - 1];
        const previous = formatted.length > 1 ? formatted[formatted.length - 2] : latest;
        const last7Days = formatted.slice(-7);
        
        const weekHigh = Math.max(...last7Days.map(d => d.high));
        const weekLow = Math.min(...last7Days.map(d => d.low));
        const avgVolume = Math.round(last7Days.reduce((sum, d) => sum + d.volume, 0) / last7Days.length);
        
        const trendValue = (((latest.close - previous.close) / previous.close) * 100).toFixed(2);
        const trend = parseFloat(trendValue) >= 0 ? 'up' : 'down';
        
        setMetrics({
          currentPrice: latest.close,
          weekHigh,
          weekLow,
          avgVolume,
          trend,
          trendValue: Math.abs(trendValue)
        });
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch historical data. Ensure backend is running.');
      // Mock Data to satisfy the UI if API is completely unavailable
      const mockFormattedData = [];
      let currentStockPrice = 150;
      for (let i = 1; i <= 365; i++) {
        const d = new Date(startDate);
        d.setDate(d.getDate() + i);
        const isUp = Math.random() > 0.48;
        const change = Math.random() * 5 * (isUp ? 1 : -1);
        const open = currentStockPrice;
        const close = currentStockPrice + change;
        const high = Math.max(open, close) + Math.random() * 2;
        const low = Math.min(open, close) - Math.random() * 2;
        const volume = Math.floor(Math.random() * 5000000) + 1000000;
        
        mockFormattedData.push({
          date: d.toISOString().split('T')[0],
          open: Number(open.toFixed(2)),
          high: Number(high.toFixed(2)),
          low: Number(low.toFixed(2)),
          close: Number(close.toFixed(2)),
          volume
        });
        currentStockPrice = close;
      }
      setChartData(mockFormattedData);
      
      const last = mockFormattedData[mockFormattedData.length - 1];
      const prev = mockFormattedData[mockFormattedData.length - 2];
      setMetrics({
        currentPrice: last.close,
        weekHigh: last.high + 5,
        weekLow: last.low - 5,
        avgVolume: 3500000,
        trend: last.close > prev.close ? 'up' : 'down',
        trendValue: Math.abs(((last.close - prev.close) / prev.close) * 100).toFixed(2)
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [symbol, startDate, endDate]); // Trigger auto-fetch on changes

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Market Dashboard</h1>
          <p className="text-slate-400 mt-1">Analyze historical performance and trends.</p>
        </div>
        
        <button 
          onClick={fetchDashboardData}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700 font-medium text-sm disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
          {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>
      
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-4 lg:col-span-3 space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Select Asset</label>
            <div className="relative">
              <select
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                className="w-full bg-slate-800/80 border border-slate-700 text-white rounded-xl py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-semibold shadow-inner"
              >
                {STOCKS.map((stock) => (
                  <option key={stock.symbol} value={stock.symbol}>
                    {stock.symbol} - {stock.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-emerald-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-8 lg:col-span-9">
            <DateRangePicker 
              startDate={startDate} 
              endDate={endDate} 
              onStartChange={setStartDate} 
              onEndChange={setEndDate} 
            />
          </div>
        </div>
      </div>

      {error && !loading && (
        <div className="bg-rose-500/10 border border-rose-500/50 text-rose-400 p-4 rounded-xl flex items-center gap-3">
          <Activity className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{error} Displaying mock data instead.</p>
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricsCard 
              title="Current Price" 
              value={`$${metrics.currentPrice.toFixed(2)}`} 
              icon={DollarSign}
              trend={metrics.trend}
              trendValue={metrics.trendValue}
            />
            <MetricsCard 
              title="7-Day High" 
              value={`$${metrics.weekHigh.toFixed(2)}`} 
              icon={TrendingUp}
            />
            <MetricsCard 
              title="7-Day Low" 
              value={`$${metrics.weekLow.toFixed(2)}`} 
              icon={TrendingUp}
              trend="down"
              trendValue={null}
            />
            <MetricsCard 
              title="Avg Volume (7D)" 
              value={new Intl.NumberFormat('en-US', { notation: 'compact' }).format(metrics.avgVolume)} 
              icon={BarChart2}
            />
          </div>
          
          <div className="pt-4">
             <StockChart data={chartData} />
          </div>
        </>
      )}
    </div>
  );
}
