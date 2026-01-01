
import React from 'react';
import PiFinder from './components/PiFinder';
import { Icons } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* 响应式头部 */}
      <header className="px-6 md:px-10 py-8 md:py-12 flex flex-col sm:flex-row justify-between items-center max-w-[90rem] mx-auto w-full gap-6">
        <div className="flex items-center gap-4 md:gap-5 group cursor-default">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl md:rounded-3xl flex items-center justify-center text-slate-950 shadow-[0_0_40px_rgba(255,255,255,0.2)] group-hover:rotate-[360deg] transition-transform duration-1000">
            <Icons.Pi />
          </div>
          <div>
            <h1 className="text-xl md:text-3xl font-black text-white tracking-tighter">π-OMEGA</h1>
            <p className="text-[8px] md:text-[10px] text-indigo-500 font-black uppercase tracking-[0.3em] md:tracking-[0.5em]">HUNDRED-BILLION-TRILLION Scale</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden sm:block h-8 md:h-12 w-[1px] bg-slate-800"></div>
          <span className="flex items-center gap-2 md:gap-3 text-slate-500 font-black text-[10px] md:text-xs tracking-widest">
            <Icons.Globe />
            Z-SCALE INDEXING ACTIVE
          </span>
        </div>
      </header>

      {/* 主体 */}
      <main className="flex-grow p-4 md:p-12">
        <PiFinder />
      </main>

      {/* 响应式页脚 */}
      <footer className="py-12 md:py-20 px-6 md:px-10 border-t border-slate-900 bg-black">
        <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row justify-between items-center gap-8 md:gap-12 text-center lg:text-left">
          <div className="flex flex-col gap-2">
            <p className="text-white font-black text-lg md:text-xl tracking-tighter">百亿兆 π 搜索引擎</p>
            <p className="text-slate-600 text-xs md:text-sm font-bold tracking-tight">探索无限不循环数字中的终极物理规律</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-slate-500 font-black text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase">
            <a href="#" className="hover:text-rose-500 transition-colors">浪漫常数</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">引力校准</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">关于</a>
          </div>
          
          <div className="lg:text-right space-y-1">
            <p className="text-slate-700 text-[8px] md:text-[10px] font-black tracking-widest uppercase">Version: 11.0-Maximus</p>
            <p className="text-slate-800 text-[8px] md:text-[10px] font-black uppercase">© 2024 DEEP-PI RESEARCH LAB</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
