import { useState } from 'react';
import { Target, Zap, AlertTriangle, ShieldCheck, Box } from 'lucide-react';
import PredictionChart from '../components/PredictionChart';
import MetricsCard from '../components/MetricsCard';
import ModelSelector from '../components/ModelSelector';
import LoadingSpinner from '../components/LoadingSpinner';
import { predictStock } from '../services/api';

const MODELS = [
  { id: 'LSTM', name: 'Long Short-Term Memory (LSTM)' },
  { id: 'RandomForest', name: 'Random Forest Regressor' },
  { id: 'LinearRegression', name: 'Linear Regression' }
];

export default function Predict() {
  const [symbol, setSymbol] = useState('AAPL');
  const [days, setDays] = useState(7);
  const [model, setModel] = useState('LSTM');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults(null);
    
    try {
      const data = await predictStock(symbol, days, model);
      setResults(data);
    } catch (err) {
      console.error(err);
      setError('Prediction API failed. Using simulated model data for testing.');
      
      // Simulate API response for testing
      setTimeout(() => {
        const mockActual = [];
        const mockPredicted = [];
        
        let currentPrice = 175.5;
        const now = new Date();
        
        // Generate past 30 days
        for (let i = 30; i >= 0; i--) {
          const d = new Date(now);
          d.setDate(d.getDate() - i);
          const dateStr = d.toISOString().split('T')[0];
          
          mockActual.push({ date: dateStr, price: currentPrice });
          
          if (i <= 10) {
            // Predict past 10 days to show overlap
            mockPredicted.push({ date: dateStr, price: currentPrice + (Math.random() * 4 - 2) });
          }
          currentPrice += (Math.random() * 3 - 1.5);
        }
        
        // Generate future days
        let lastPredicted = mockPredicted[mockPredicted.length - 1].price;
        for (let i = 1; i <= days; i++) {
          const d = new Date(now);
          d.setDate(d.getDate() + i);
          const dateStr = d.toISOString().split('T')[0];
          
          lastPredicted += (Math.random() * 4 - 1.5); // Slight upward bias
          mockPredicted.push({ 
            date: dateStr, 
            price: Number(lastPredicted.toFixed(2)),
            confidence: Math.round(85 - (i * 1.5)) + '%' // Decreasing confidence over time
          });
        }
        
        setResults({
          actual_prices: mockActual,
          predicted_prices: mockPredicted.slice(-days), // Only future days in table
          chart_predicted: mockPredicted, // All predicted for chart
          metrics: { MAE: 2.34, MSE: 8.12, RMSE: 2.85, R2: 0.94 }
        });
        setLoading(false);
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Run Prediction Model</h1>
        <p className="text-slate-400 mt-2 max-w-2xl">
          Configure the machine learning parameters to forecast future stock prices. Higher confidence is achieved with LSTM on larger datasets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Configuration Panel */}
        <div className="lg:col-span-1 space-y-6">
          <form onSubmit={handlePredict} className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl -z-10 group-hover:bg-emerald-500/10 transition-colors duration-500"></div>
            
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-slate-800/50 pb-4">
              <Box className="w-5 h-5 text-emerald-400" />
              Model Parameters
            </h3>

            <div className="space-y-5">
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-semibold text-slate-300">Ticker Symbol</label>
                <input
                  type="text"
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                  placeholder="e.g. AAPL"
                  required
                  className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all shadow-inner font-mono font-medium tracking-wide uppercase"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-sm font-semibold text-slate-300">Forecast Horizon (Days)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 7, 14, 30].map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDays(d)}
                      className={`py-2 rounded-lg text-sm font-medium transition-all ${
                        days === d 
                          ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' 
                          : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700/50'
                      }`}
                    >
                      {d}d
                    </button>
                  ))}
                </div>
              </div>

              <ModelSelector models={MODELS} selectedModel={model} onSelect={setModel} />
              
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 mt-6 rounded-xl font-bold text-lg tracking-wide transition-all shadow-lg flex justify-center items-center gap-2 ${
                  loading 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border-slate-700' 
                    : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 hover:-translate-y-1 hover:shadow-emerald-500/25 border-none'
                }`}
              >
                {loading ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Run Prediction
                  </>
                )}
              </button>
            </div>
          </form>
          
          {error && !loading && (
             <div className="bg-orange-500/10 border border-orange-500/30 text-orange-400 p-4 rounded-xl flex items-start gap-3 shadow-lg">
               <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
               <p className="text-sm font-medium leading-relaxed">{error}</p>
             </div>
          )}
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-3 space-y-8">
          {loading ? (
            <div className="h-full min-h-[500px] flex items-center justify-center bg-slate-900/20 rounded-2xl border border-slate-800/50">
              <LoadingSpinner />
            </div>
          ) : results ? (
            <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700">
              
              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 text-xs font-bold tracking-wider uppercase">MAE</span>
                  <span className="text-2xl font-mono text-white">{results.metrics.MAE}</span>
                </div>
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 text-xs font-bold tracking-wider uppercase">MSE</span>
                  <span className="text-2xl font-mono text-white">{results.metrics.MSE}</span>
                </div>
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-slate-700 transition-colors">
                  <span className="text-slate-400 text-xs font-bold tracking-wider uppercase">RMSE</span>
                  <span className="text-2xl font-mono text-white">{results.metrics.RMSE}</span>
                </div>
                <div className="bg-slate-900/60 backdrop-blur-md border border-emerald-500/30 rounded-xl p-4 flex flex-col items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                  <span className="text-emerald-400 text-xs font-bold tracking-wider uppercase">R² Score</span>
                  <span className="text-2xl font-mono text-white font-bold">{results.metrics.R2}</span>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-slate-900/40 rounded-2xl p-2 border border-slate-800 shadow-xl">
                 <PredictionChart 
                   actualData={results.actual_prices} 
                   predictedData={results.chart_predicted || results.predicted_prices} 
                 />
              </div>
              
              {/* Table */}
              <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/80 flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-white tracking-wide">Forecast Results ({days} Days)</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-900 text-slate-400 border-b border-slate-800 uppercase text-xs tracking-wider">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Date</th>
                        <th className="px-6 py-4 font-semibold text-right">Predicted Price</th>
                        <th className="px-6 py-4 font-semibold text-center">Model Confidence</th>
                        <th className="px-6 py-4 font-semibold text-right">Trend</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {results.predicted_prices.map((item, idx) => {
                        const previousPrice = idx === 0 
                          ? results.actual_prices[results.actual_prices.length - 1].price 
                          : results.predicted_prices[idx - 1].price;
                        
                        const isUp = item.price >= previousPrice;
                        
                        return (
                          <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-300 font-mono tracking-tight">{item.date}</td>
                            <td className="px-6 py-4 text-right font-mono font-bold text-emerald-400">
                              ${Number(item.price).toFixed(2)}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <div className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-medium text-xs">
                                <ShieldCheck className="w-3 h-3 mr-1.5 text-blue-400" />
                                {item.confidence || '92%'}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                               <span className={`inline-flex px-2 py-1 rounded text-xs font-bold ${isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                 {isUp ? 'Bullish' : 'Bearish'}
                               </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-900/30 rounded-2xl border border-slate-800 border-dashed text-slate-500 hover:border-slate-700 transition-colors p-8 text-center gap-4">
              <div className="p-4 bg-slate-800/50 rounded-full">
                 <Box className="w-10 h-10 text-slate-400 opacity-50" />
              </div>
              <div>
                <p className="font-semibold text-lg text-slate-400">Ready to Forecast</p>
                <p className="text-sm mt-1 max-w-sm">Enter a stock symbol and parameters to generate AI predictions using our ML infrastructure.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
