import { GraduationCap, Users, BookOpen, Layers, GitBranch, Terminal } from 'lucide-react';

export default function About() {
  const models = [
    {
      name: 'Linear Regression',
      desc: 'Statistical approach used to model the relationship between a dependent variable and observed prices.',
      icon: GitBranch,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20'
    },
    {
      name: 'Decision Tree',
      desc: 'Tree-based model that maps observations about a stock to conclusions about its target value.',
      icon: Layers,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20'
    },
    {
      name: 'Random Forest',
      desc: 'Ensemble learning method that operates by constructing multiple decision trees to improve accuracy over a single tree.',
      icon: Terminal,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20'
    },
    {
      name: 'LSTM (Long Short-Term Memory)',
      desc: 'Advanced recurrent neural network architecture designed to model temporal sequences and long-range dependencies in historical data.',
      icon: BookOpen,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-bottom-4 duration-700 pb-16">
      
      {/* Header Section */}
      <div className="text-center space-y-4 py-8 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="inline-flex items-center justify-center p-4 bg-slate-800/50 rounded-2xl mb-2 backdrop-blur-md border border-slate-700/50 shadow-xl">
          <GraduationCap className="w-10 h-10 text-emerald-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 tracking-tight pb-2">
          Stock Price Prediction Model
        </h1>
        <p className="text-xl text-slate-400 font-medium">A Machine Learning Research Project</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Project Team Card */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl p-8 hover:border-emerald-500/30 transition-colors shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -z-10"></div>
          
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 border-b border-slate-800/50 pb-4">
            <Users className="w-6 h-6 text-indigo-400" />
            Project Team
          </h2>
          
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Developed By</p>
              <ul className="space-y-3">
                <li className="text-lg font-semibold text-slate-200 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Shiwesh Kumar Mishra
                </li>
                <li className="text-lg font-semibold text-slate-200 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Vansh Chaudhary
                </li>
              </ul>
            </div>
            
            <div className="pt-4 border-t border-slate-800/50">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Supervised By</p>
              <p className="text-lg font-semibold text-slate-300 flex items-center gap-3">
                 <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                 Asst. Prof. Vivek Aggarwal
              </p>
            </div>
            
            <div className="pt-4 border-t border-slate-800/50">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Institution</p>
              <p className="text-md font-medium text-slate-400 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 leading-relaxed">
                Galgotias College of Engineering & Technology
              </p>
            </div>
          </div>
        </div>

        {/* Methodology Card */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl p-8 hover:border-blue-500/30 transition-colors shadow-2xl relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
          
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 border-b border-slate-800/50 pb-4">
            <BookOpen className="w-6 h-6 text-blue-400" />
            Methodology
          </h2>
          
          <div className="prose prose-invert prose-indigo max-w-none">
            <p className="text-slate-300 leading-relaxed text-lg">
              This project aims to forecast future stock prices by utilizing historical market data, including daily open, close, high, low prices, and trading volume.
            </p>
            <p className="text-slate-400 leading-relaxed mt-4">
              Our methodology involves extensive data preprocessing, sequence generation, and feature engineering to structure financial time-series data for optimal machine learning ingestion.
            </p>
            <p className="text-slate-400 leading-relaxed mt-4">
              We evaluate multiple modeling approaches ranging from statistical baselines to advanced deep learning architectures, comparing their predictive accuracy and overall error metrics (MAE, RMSE) to select the most reliable forecasting model.
            </p>
          </div>
        </div>
      </div>

      {/* Models Section */}
      <div className="mt-16 bg-slate-900/30 backdrop-blur-sm border border-slate-800/80 rounded-3xl p-8 lg:p-10 shadow-xl relative">
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-3">Architectures Evaluated</h2>
          <p className="text-slate-400">Comparing traditional ML algorithms against modern Deep Learning techniques.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {models.map((m, idx) => (
            <div key={idx} className={`p-6 rounded-2xl border ${m.bg} flex items-start gap-4 hover:scale-105 transition-transform duration-300 shadow-lg`}>
              <div className={`p-3 rounded-xl bg-slate-900 shadow-inner ${m.color}`}>
                <m.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100 mb-2">{m.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
