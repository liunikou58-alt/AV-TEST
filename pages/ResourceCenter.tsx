
import React, { useState } from 'react';
import { MOCK_RESOURCES, BRANDS } from '../constants';
import { Search, FileText, Download, Filter, ChevronRight, HardDrive, Terminal } from 'lucide-react';

const ResourceCenter: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeBrand, setActiveBrand] = useState('All');

  const filtered = MOCK_RESOURCES.filter(r => 
    (activeBrand === 'All' || r.brand === activeBrand) &&
    (r.resourceName.toLowerCase().includes(query.toLowerCase()) || r.brand.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="container mx-auto px-4 py-12 animate-in fade-in duration-500">
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-2">原廠資料庫</h2>
        <p className="text-slate-400">快速訪問所有合作品牌的最新技術手冊與韌體資源</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Filter size={18} className="text-blue-500" />
              品牌分類
            </h3>
            <div className="flex flex-col gap-1">
              <button 
                onClick={() => setActiveBrand('All')}
                className={`text-left px-4 py-2 rounded-lg transition-all ${activeBrand === 'All' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
              >
                全部品牌
              </button>
              {BRANDS.map(brand => (
                <button 
                  key={brand}
                  onClick={() => setActiveBrand(brand)}
                  className={`text-left px-4 py-2 rounded-lg transition-all ${activeBrand === brand ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 border border-indigo-700/50">
            <h3 className="font-bold mb-2">找不到資料？</h3>
            <p className="text-sm text-indigo-100/70 mb-4">如果您需要特定的舊款型號資料，請聯繫我們的技術支援團隊。</p>
            <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white font-semibold transition-all">
              提交資料申請
            </button>
          </div>
        </div>

        {/* Resource List */}
        <div className="lg:col-span-3">
          <div className="mb-6 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
              type="text"
              placeholder="搜尋手冊名稱、韌體版本..."
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            {filtered.map(res => (
              <div key={res.id} className="group bg-slate-900/50 hover:bg-slate-800 border border-slate-800 rounded-2xl p-4 flex items-center justify-between transition-all">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${
                    res.type === 'Firmware' ? 'bg-orange-500/20 text-orange-500' : 
                    res.type === 'Manual' ? 'bg-blue-500/20 text-blue-500' : 'bg-emerald-500/20 text-emerald-500'
                  }`}>
                    {res.type === 'Firmware' ? <HardDrive size={24} /> : 
                     res.type === 'API Guide' ? <Terminal size={24} /> : <FileText size={24} />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-bold px-1.5 py-0.5 bg-slate-700 rounded text-slate-300">{res.brand}</span>
                      <span className="text-xs text-slate-500">v{res.version}</span>
                    </div>
                    <h4 className="font-semibold text-slate-100 group-hover:text-blue-400 transition-colors">{res.resourceName}</h4>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden md:inline text-xs text-slate-500 font-mono">
                    {res.type}
                  </span>
                  <a 
                    href={res.downloadUrl}
                    className="p-3 bg-slate-800 hover:bg-blue-600 rounded-xl text-slate-300 hover:text-white transition-all border border-slate-700"
                  >
                    <Download size={18} />
                  </a>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="text-center py-20 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800">
                <p className="text-slate-500 italic">在 {activeBrand} 類別中找不到與 "{query}" 相關的資料</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceCenter;
