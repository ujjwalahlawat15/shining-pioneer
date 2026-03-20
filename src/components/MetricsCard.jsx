

export default function MetricsCard({ title, value, icon: Icon, trend, trendValue }) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 backdrop-blur-sm rounded-xl p-5 hover:border-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-slate-400 font-medium text-sm tracking-wide uppercase">{title}</h3>
        {Icon && <Icon className="w-5 h-5 text-emerald-400 opacity-80" />}
      </div>
      
      <div className="flex items-end gap-3 mt-4">
        <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        {trend && (
          <div className={`text-sm font-medium mb-1 ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {trend === 'up' ? '+' : '-'}{trendValue}%
          </div>
        )}
      </div>
      
      {/* Decorative gradient blur */}
      <div className="absolute -z-10 bg-emerald-500/10 blur-2xl w-24 h-24 rounded-full top-0 right-0 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
}
