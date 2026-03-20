import { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

export default function StockChart({ data }) {
  const [activeSeries, setActiveSeries] = useState({
    close: true,
    open: false,
    high: false,
    low: false
  });

  const toggleSeries = (key) => {
    setActiveSeries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-slate-400 text-xs font-semibold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={`item-${index}`} className="flex justify-between gap-6 items-center my-1 select-none">
              <span className="text-sm" style={{ color: entry.color }}>
                {entry.name.charAt(0).toUpperCase() + entry.name.slice(1)}
              </span>
              <span className="font-mono text-sm font-medium text-slate-100">
                {entry.name === 'volume' 
                  ? new Intl.NumberFormat('en-US', { notation: 'compact' }).format(entry.value)
                  : `$${Number(entry.value).toFixed(2)}`}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-slate-800/20 rounded-xl border border-slate-800/50">
        <p className="text-slate-500 font-medium">No data available for the selected range</p>
      </div>
    );
  }

  // Calculate volume colors: green for up, red for down
  const chartData = data.map((d, i, arr) => {
    const isUp = i === 0 ? true : d.close >= arr[i - 1].close;
    return {
      ...d,
      volumeColor: isUp ? '#34d399' : '#fb7185', // emerald-400 vs rose-400
    };
  });

  const buttons = [
    { key: 'close', label: 'Close', color: '#10b981' },
    { key: 'open', label: 'Open', color: '#3b82f6' },
    { key: 'high', label: 'High', color: '#f59e0b' },
    { key: 'low', label: 'Low', color: '#8b5cf6' }
  ];

  return (
    <div className="w-full flex w-full flex-col gap-6 chart-container-animate">
      <div className="flex flex-wrap gap-2 mb-2">
        {buttons.map(btn => (
          <button
            key={btn.key}
            onClick={() => toggleSeries(btn.key)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 border ${
              activeSeries[btn.key]
                ? 'bg-slate-800 text-white border-transparent shadow-sm'
                : 'bg-transparent text-slate-500 border-slate-800 hover:border-slate-600'
            }`}
            style={{ 
              borderColor: activeSeries[btn.key] ? btn.color : undefined,
              boxShadow: activeSeries[btn.key] ? `0 0 10px ${btn.color}30` : 'none'
            }}
          >
            <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: btn.color }}></span>
            {btn.label}
          </button>
        ))}
      </div>

      <div className="w-full h-[400px] sm:h-[500px] lg:h-[600px] border border-slate-800/80 rounded-2xl p-4 bg-slate-900/40 backdrop-blur-sm relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
        
        <ResponsiveContainer width="100%" height="70%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="#64748b" 
              fontSize={12} 
              tickMargin={10} 
              axisLine={false} 
              tickLine={false} 
              minTickGap={30}
            />
            <YAxis 
              domain={['auto', 'auto']} 
              stroke="#64748b" 
              fontSize={12} 
              axisLine={false} 
              tickLine={false}
              tickFormatter={(val) => `$${val}`}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '4 4' }} />
            
            {activeSeries.open && <Line type="monotone" dataKey="open" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#3b82f6' }} animationDuration={1000} />}
            {activeSeries.high && <Line type="monotone" dataKey="high" stroke="#f59e0b" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#f59e0b' }} animationDuration={1000} />}
            {activeSeries.low && <Line type="monotone" dataKey="low" stroke="#8b5cf6" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#8b5cf6' }} animationDuration={1000} />}
            {activeSeries.close && <Line type="monotone" dataKey="close" stroke="#10b981" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: '#10b981', stroke: '#020617', strokeWidth: 3 }} animationDuration={1200} />}
          </ComposedChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height="30%">
          <ComposedChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
            <XAxis dataKey="date" hide />
            <YAxis 
              domain={[0, 'auto']} 
              stroke="#475569" 
              fontSize={10} 
              axisLine={false} 
              tickLine={false} 
              tickFormatter={(val) => new Intl.NumberFormat('en-US', { notation: 'compact' }).format(val)}
              width={60}
            />
            <Tooltip cursor={{ fill: '#334155', opacity: 0.2 }} content={<CustomTooltip />} />
            <Bar dataKey="volume" radius={[2, 2, 0, 0]} animationDuration={1000}>
              {chartData.map((entry, index) => (
                <cell key={`cell-${index}`} fill={entry.volumeColor} opacity={0.8} />
              ))}
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
