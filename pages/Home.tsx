
import React from 'react';
import { ArrowRight, Play, BookOpen, MessageSquare, ShieldCheck, Users, Cpu } from 'lucide-react';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  return (
    <div className="animate-in fade-in slide-in-from-top-4 duration-1000">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden hero-gradient">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass border-blue-500/30 text-blue-400 text-sm font-bold tracking-wide animate-pulse">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            簡報專用展示版 v2.0
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-500">
            AV TechShare <span className="text-blue-500">PRO</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            整合全球頂尖 AV 品牌資源，透過 <span className="text-white font-semibold">AI 驅動</span> 的技術分享平台。<br className="hidden md:block" /> 
            專為系統集成商、工程師與原廠設計。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setActiveTab('training')}
              className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 transform hover:scale-105 active:scale-95"
            >
              進入培訓中心 <ArrowRight size={24} />
            </button>
            <button 
              onClick={() => setActiveTab('qa')}
              className="px-10 py-5 glass hover:bg-slate-800 text-white rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-3"
            >
              <MessageSquare size={24} className="text-blue-400" /> AI 技術問答
            </button>
          </div>
        </div>

        {/* Decorative elements for presentation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* Trust & Brands Section */}
      <section className="py-12 border-y border-slate-800 bg-slate-900/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-8">支援的原廠品牌夥伴</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Crestron', 'Extron', 'Shure', 'Q-SYS', 'Dante', 'Biamp'].map(brand => (
              <span key={brand} className="text-2xl font-black text-slate-300 tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Play size={32} className="text-blue-500" />}
              title="技術培訓專區"
              desc="高品質原廠教學影片，涵蓋從基礎佈線到複雜系統的 Logic 編程教學。"
              color="blue"
            />
            <FeatureCard 
              icon={<BookOpen size={32} className="text-emerald-500" />}
              title="品牌資源庫"
              desc="即時檢索數千份原廠手冊、韌體更新紀錄與技術白皮書，支援離線預覽。"
              color="emerald"
            />
            <FeatureCard 
              icon={<Cpu size={32} className="text-purple-500" />}
              title="AI 原廠 Q&A"
              desc="透過 Gemini AI 模型深度學習品牌文檔，提供毫秒級的故障排除建議。"
              color="purple"
            />
          </div>
        </div>
      </section>
      
      {/* Bottom CTA */}
      <section className="py-24 container mx-auto px-4">
        <div className="glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shimmer">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">準備好提升您的工程團隊了嗎？</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              加入 5,000+ 位專業 AV 工程師的行列，獲取最新的行業動態與技術支援。
            </p>
            <button 
              onClick={() => setActiveTab('registration')}
              className="px-12 py-5 bg-white text-slate-900 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-xl"
            >
              立即報名近期課程
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) => (
  <div className="group p-8 rounded-3xl glass hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2">
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-${color}-500/10 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

export default Home;
