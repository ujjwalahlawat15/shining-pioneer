import { Link } from 'react-router-dom';
import { Activity, TrendingUp, Cpu, BarChart3 } from 'lucide-react';

export default function Home() {
  const features = [
    {
      title: 'Real-time Data',
      description: 'Access historical stock prices and market trends using reliable data sources.',
      icon: TrendingUp,
    },
    {
      title: 'Machine Learning Models',
      description: 'Choose between Linear Regression, Random Forest, and LSTM architectures.',
      icon: Cpu,
    },
    {
      title: 'Advanced Analytics',
      description: 'Visualize past trends and future predictions with interactive, beautiful charts.',
      icon: BarChart3,
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-theme(spacing.16))] py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>

      <div className="text-center space-y-8 animate-[fadeIn_1s_ease-in-out]">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-500/10 rounded-2xl mb-4 group hover:bg-emerald-500/20 transition-all duration-300 transform hover:scale-110">
          <Activity className="w-12 h-12 text-emerald-400" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 drop-shadow-sm pb-2">
          StockSight
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-300">
          ML Stock Price Predictor
        </h2>
        
        <p className="max-w-2xl mx-auto text-lg text-slate-400 leading-relaxed md:text-xl">
          Harness the power of AI to forecast the stock market. Deep learning algorithms and powerful data visualization, all in one intuitive platform.
        </p>
        
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/predict" 
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:-translate-y-1 w-full sm:w-auto text-center text-lg"
          >
            Start Predicting
          </Link>
          <Link 
            to="/dashboard" 
            className="px-8 py-4 bg-slate-800 text-white font-semibold rounded-full border border-slate-700 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto text-center text-lg"
          >
            View Market Data
          </Link>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {features.map((feature, idx) => (
          <div 
            key={idx} 
            className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/30 transition-all duration-300 hover:transform hover:-translate-y-2 group"
          >
            <feature.icon className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed font-medium">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
