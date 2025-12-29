
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from './constants';
import Home from './pages/Home';
import TrainingZone from './pages/TrainingZone';
import ResourceCenter from './pages/ResourceCenter';
import Registration from './pages/Registration';
import GeminiQA from './pages/GeminiQA';
import Contact from './pages/Contact';
import { Menu, X, Monitor, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDemoBadge, setShowDemoBadge] = useState(true);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home setActiveTab={setActiveTab} />;
      case 'training': return <TrainingZone />;
      case 'resources': return <ResourceCenter />;
      case 'registration': return <Registration />;
      case 'qa': return <GeminiQA />;
      case 'contact': return <Contact />;
      default: return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-500/30">
      {/* Presentation Demo HUD (Optional, useful for presenters) */}
      {showDemoBadge && (
        <div className="fixed bottom-6 right-6 z-[60] glass p-2 rounded-2xl shadow-2xl flex items-center gap-3 border-blue-500/50 animate-in fade-in slide-in-from-right-10 duration-700">
           <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
             <Monitor size={20} />
           </div>
           <div className="pr-4">
             <p className="text-[10px] uppercase tracking-widest font-bold text-blue-400">Presentation Mode</p>
             <p className="text-xs font-medium text-white">AV TechShare Pro Demo</p>
           </div>
           <button 
             onClick={() => setShowDemoBadge(false)}
             className="p-1 hover:bg-slate-700 rounded-lg text-slate-500"
           >
             <X size={14} />
           </button>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800/50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl group-hover:rotate-6 transition-transform shadow-lg shadow-blue-600/20">
              AV
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight flex items-center gap-1">
                TechShare <span className="text-blue-500 uppercase text-xs px-1.5 py-0.5 border border-blue-500/30 rounded">Pro</span>
              </h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-none font-bold">Industry Intelligence</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => setActiveTab(item.href)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-300 ${
                  activeTab === item.href 
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span className="font-bold text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden md:block px-6 py-2.5 glass text-white font-bold rounded-xl text-sm hover:border-blue-500/50 transition-all">
              登入專區
            </button>
            <button 
              className="lg:hidden p-2 text-slate-400 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 absolute w-full left-0 p-4 flex flex-col gap-2 shadow-2xl animate-in slide-in-from-top-4 duration-300">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  setActiveTab(item.href);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center justify-between px-6 py-4 rounded-2xl transition-colors ${
                  activeTab === item.href 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-4">
                  {item.icon}
                  <span className="font-bold text-lg">{item.label}</span>
                </div>
                <ChevronRight size={20} className={activeTab === item.href ? 'text-white' : 'text-slate-600'} />
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">AV</div>
                <h2 className="text-2xl font-black tracking-tight">TechShare Pro</h2>
              </div>
              <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                全方位專業影音技術生態系統。我們不僅提供資料，更建立起原廠與技術端之間的智慧橋樑。
              </p>
            </div>
            <div>
              <h3 className="font-black mb-6 text-white text-sm uppercase tracking-widest">技術資源</h3>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><button onClick={() => setActiveTab('training')} className="hover:text-blue-500 transition-colors">培訓影片</button></li>
                <li><button onClick={() => setActiveTab('resources')} className="hover:text-blue-500 transition-colors">品牌手冊庫</button></li>
                <li><button onClick={() => setActiveTab('qa')} className="hover:text-blue-500 transition-colors">AI 支援中心</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-black mb-6 text-white text-sm uppercase tracking-widest">聯繫與支援</h3>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><button onClick={() => setActiveTab('contact')} className="hover:text-blue-500 transition-colors">技術洽詢</button></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">隱私與服務條款</a></li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span className="text-emerald-500/80">系統運行正常</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-900/50 flex flex-col md:row justify-between items-center gap-4 text-slate-500 text-xs font-medium uppercase tracking-widest">
            <div>© 2024 AV TechShare Pro Hub. All rights reserved.</div>
            <div className="flex gap-6">
              <span className="hover:text-white cursor-pointer transition-colors">Twitter</span>
              <span className="hover:text-white cursor-pointer transition-colors">LinkedIn</span>
              <span className="hover:text-white cursor-pointer transition-colors">Github</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
