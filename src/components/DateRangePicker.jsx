export default function DateRangePicker({ startDate, endDate, onStartChange, onEndChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
      <div className="flex flex-col w-full sm:w-1/2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Start Date</label>
        <input 
          type="date" 
          value={startDate}
          onChange={(e) => onStartChange(e.target.value)}
          className="bg-slate-800/80 border border-slate-700 text-slate-200 rounded-lg py-2 px-3 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-colors w-full shadow-inner"
        />
      </div>
      
      <div className="hidden sm:block text-slate-500 mt-5">→</div>
      
      <div className="flex flex-col w-full sm:w-1/2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">End Date</label>
        <input 
          type="date" 
          value={endDate}
          onChange={(e) => onEndChange(e.target.value)}
          className="bg-slate-800/80 border border-slate-700 text-slate-200 rounded-lg py-2 px-3 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-colors w-full shadow-inner"
        />
      </div>
    </div>
  );
}
