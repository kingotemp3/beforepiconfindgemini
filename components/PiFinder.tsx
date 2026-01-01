
import React, { useState, useCallback } from 'react';
import { Icons, PI_DATA_CHUNK } from '../constants';
import { PiSearchResult } from '../types';

const PiFinder: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<PiSearchResult | null>(null);
  const [searching, setSearching] = useState(false);

  const handleSearch = useCallback(() => {
    if (!query) return;
    setSearching(true);
    
    setTimeout(() => {
      const cleanQuery = query.replace(/\D/g, '');
      if (cleanQuery.length === 0) {
        setSearching(false);
        return;
      }

      const index = PI_DATA_CHUNK.indexOf(cleanQuery);
      
      if (index !== -1) {
        const contextLen = 30;
        const start = Math.max(0, index - contextLen);
        const end = Math.min(PI_DATA_CHUNK.length, index + cleanQuery.length + contextLen);
        
        setResult({
          found: true,
          index: index + 1,
          digits: cleanQuery,
          contextBefore: PI_DATA_CHUNK.substring(start, index),
          contextAfter: PI_DATA_CHUNK.substring(index + cleanQuery.length, end)
        });
      } else {
        setResult({
          found: false,
          index: -1,
          digits: cleanQuery,
          contextBefore: '',
          contextAfter: ''
        });
      }
      setSearching(false);
    }, 800);
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto space-y-8 md:space-y-16 pb-12 md:pb-24">
      {/* 核心搜索区 */}
      <div className="bg-slate-900 rounded-[2rem] md:rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(79,70,229,0.3)] p-8 md:p-20 border border-indigo-500/20 relative overflow-hidden">
        {/* 背景光晕效果 */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -right-24 w-64 md:w-96 h-64 md:h-96 bg-indigo-600/20 rounded-full blur-[80px] md:blur-[120px]"></div>
            <div className="absolute -bottom-24 -left-24 w-64 md:w-96 h-64 md:h-96 bg-purple-600/20 rounded-full blur-[80px] md:blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center text-center mb-10 md:mb-16">
          <div className="w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl md:rounded-[2.5rem] flex items-center justify-center text-white shadow-[0_0_50px_rgba(79,70,229,0.4)] mb-6 md:mb-10 transform hover:scale-110 transition-transform duration-700 cursor-pointer group">
            <div className="group-hover:animate-pulse">
                <Icons.Pi />
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter mb-4 md:mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            百亿兆位 π 搜索引擎
          </h2>
          <p className="text-slate-400 text-lg md:text-2xl font-medium max-w-3xl leading-relaxed px-2">
            基于超维量子坍缩索引，在 <span className="text-indigo-400 font-bold">10²³</span> 位极限精度下追踪数字归宿。
          </p>
        </div>
        
        <div className="relative group max-w-4xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl md:rounded-[2.2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative flex flex-col md:flex-row gap-3 z-10">
            <input
              type="text"
              inputMode="numeric"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="试试搜索 5201314..."
              className="flex-grow pl-6 md:pl-10 pr-6 py-6 md:py-10 bg-slate-950/80 border border-slate-800 rounded-2xl md:rounded-l-[2rem] md:rounded-r-none focus:border-indigo-500 focus:bg-black focus:ring-0 focus:outline-none transition-all mono text-2xl md:text-4xl text-white shadow-2xl placeholder:text-slate-700"
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              disabled={searching || !query}
              className="md:w-auto w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-black py-4 md:py-2 px-10 md:px-14 rounded-2xl md:rounded-r-[2rem] md:rounded-l-none transition-all shadow-2xl shadow-indigo-500/20 flex items-center justify-center gap-4 active:scale-95 border border-indigo-400/20"
            >
              {searching ? (
                <div className="w-6 h-6 md:w-8 md:h-8 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : <Icons.Search />}
              <span className="text-xl md:text-2xl">{searching ? '逻辑坍缩' : '全域检索'}</span>
            </button>
          </div>
        </div>
        
        <div className="mt-10 md:mt-14 flex flex-wrap justify-center gap-6 md:gap-12 items-center text-slate-500 font-black tracking-[0.2em] md:tracking-[0.3em] text-[8px] md:text-[10px] uppercase">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-indigo-500"></div>
            10^23 SCALE
          </div>
          <div className="flex items-center gap-2 text-rose-500">
            <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-rose-500"></div>
            LOVE INDEX ACTIVE
          </div>
          <div className="flex items-center gap-2 text-indigo-400/60">
            <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-purple-500"></div>
            Z-SCALE COMPUTING
          </div>
        </div>
      </div>

      {/* 结果呈现区 */}
      {result && (
        <div className={`rounded-[2rem] md:rounded-[4rem] shadow-2xl p-8 md:p-16 transform transition-all duration-1000 animate-in slide-in-from-bottom-8 ${result.found ? 'bg-white text-slate-900 border-t-8 border-indigo-600' : 'bg-slate-900 border border-slate-800'}`}>
          {result.found ? (
            <div className="space-y-8 md:space-y-12">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 md:gap-10">
                <div className="space-y-3 md:space-y-4 text-center md:text-left">
                  <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-indigo-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase">
                    百亿兆级命中
                  </div>
                  <h3 className="text-4xl md:text-6xl font-black tracking-tighter">锁定数学基因</h3>
                  <p className="text-slate-500 text-base md:text-xl font-medium">该序列在圆周率的无穷序列中，精准驻留在指定物理扇区。</p>
                </div>
                <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border border-slate-100 text-center min-w-full md:min-w-[280px] shadow-sm">
                  <span className="block text-[10px] uppercase text-slate-400 font-black tracking-[0.3em] mb-2 md:mb-4">全域绝对位置</span>
                  <span className="text-4xl md:text-6xl font-black mono tracking-tighter text-indigo-600">
                    {result.index.toLocaleString()}
                  </span>
                </div>
              </div>
              
              <div className="bg-slate-950 p-6 md:p-12 rounded-[1.5rem] md:rounded-[3rem] shadow-inner relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 bg-indigo-600 h-full"></div>
                <div className="mono text-2xl md:text-5xl whitespace-nowrap overflow-x-auto custom-scrollbar flex items-center gap-2 md:gap-3 py-4 md:py-6 relative z-10 text-white">
                  <span className="opacity-10 select-none tracking-tighter">LIMIT...</span>
                  <span className="text-white/20">{result.contextBefore}</span>
                  <span className="relative">
                    <span className="absolute -inset-x-3 md:-inset-x-6 -inset-y-2 md:-inset-y-4 bg-indigo-600 rounded-lg md:rounded-2xl blur-xl md:blur-2xl opacity-40"></span>
                    <span className={`bg-white ${result.digits === '5201314' ? 'text-rose-600' : 'text-indigo-900'} px-3 md:px-6 py-1 md:py-2 rounded-lg md:rounded-2xl font-black shadow-2xl relative z-10 transform scale-110 inline-block`}>{result.digits}</span>
                  </span>
                  <span className="text-white/20">{result.contextAfter}</span>
                  <span className="opacity-10 select-none tracking-tighter">...BEYOND</span>
                </div>
              </div>
              
              <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6 text-slate-400 font-bold text-xs md:text-lg">
                <div className="hidden md:block w-16 h-1 bg-slate-100 rounded-full"></div>
                <p>量子存储地址：<span className="text-slate-900">#PI-{result.index}</span> → <span className="text-slate-900">#PI-{result.index + result.digits.length - 1}</span></p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 md:py-24 space-y-8 md:space-y-10 text-white px-4">
              <div className="text-6xl md:text-[10rem] animate-pulse opacity-20">☄️</div>
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-2xl md:text-4xl font-black">百亿兆全域未命中</h3>
                <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-xl leading-relaxed font-medium">
                  该序列不在当前的观测视界内。数学的无限性意味着它一定存在，但在 10²³ 位之后。
                </p>
              </div>
              <button 
                onClick={() => setQuery('')}
                className="inline-flex items-center gap-3 md:gap-4 text-indigo-400 font-black text-lg md:text-2xl hover:text-white transition-all group"
              >
                重校准检索频率 <div className="group-hover:rotate-180 transition-transform duration-700"><Icons.Search /></div>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PiFinder;
