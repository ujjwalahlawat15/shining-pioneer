import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

export default function PredictionChart({ actualData = [], predictedData = [] }) {
  // Combine data for charting
  // Expected structure of input: { date, price }
  
  // Create a map to merge dates
  const merged = {};
  
  actualData.forEach(d => {
    merged[d.date] = { date: d.date, actual: d.price };
  });
  
  predictedData.forEach(d => {
    if (merged[d.date]) {
      merged[d.date].predicted = d.price;
    } else {
      merged[d.date] = { date: d.date, predicted: d.price };
    }
  });
  
  // Sort by date string
  const chartData = Object.values(merged).sort((a, b) => new Date(a.date) - new Date(b.date));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-xl shadow-2xl backdrop-blur-md min-w-[150px]">
          <p className="text-slate-400 text-xs font-semibold mb-3 border-b border-slate-800 pb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={`item-${index}`} className="flex justify-between items-center gap-6 my-2">
              <span className="text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
                {entry.name}
              </span>
              <span className="font-mono text-sm font-bold text-slate-100">
                ${Number(entry.value).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!chartData || chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-80 bg-slate-800/20 rounded-xl border border-slate-800/50">
        <p className="text-slate-500 font-medium">Run prediction to view chart</p>
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] sm:h-[500px] border border-slate-800/80 rounded-2xl p-4 bg-slate-900/40 backdrop-blur-sm relative overflow-hidden chart-container-animate">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -z-10"></div>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 20, right: 20, left: 10, bottom: 0 }}>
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
          <Legend 
            verticalAlign="top" 
            height={40} 
            iconType="circle"
            wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }}
          />
          
          <Line 
            name="Actual Price"
            type="monotone" 
            dataKey="actual" 
            stroke="#3b82f6" 
            strokeWidth={3} 
            dot={false}
            activeDot={{ r: 6, fill: '#3b82f6', stroke: '#0f172a', strokeWidth: 2 }} 
            animationDuration={1500}
            connectNulls={true}
          />
          <Line 
            name="Predicted Price"
            type="monotone" 
            dataKey="predicted" 
            stroke="#f97316" 
            strokeWidth={3} 
            strokeDasharray="5 5"
            dot={{ r: 3, fill: '#f97316' }}
            activeDot={{ r: 6, fill: '#f97316', stroke: '#0f172a', strokeWidth: 2 }} 
            animationDuration={2000}
            connectNulls={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
