export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-800 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute top-2 left-2 w-12 h-12 border-4 border-slate-800/50 rounded-full"></div>
        <div className="absolute top-2 left-2 w-12 h-12 border-4 border-blue-500/80 rounded-full border-b-transparent animate-spin-reverse delay-150"></div>
      </div>
      <p className="text-emerald-400 font-medium animate-pulse tracking-wide font-mono text-sm">PRODUCING PREDICTION...</p>
    </div>
  );
}
