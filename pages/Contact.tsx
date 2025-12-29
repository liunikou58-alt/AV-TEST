
import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Github, Linkedin, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-20 animate-in fade-in duration-700">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">與我們聯繫</h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              無論您是想分享技術資料、尋求品牌培訓合作，還是有任何使用上的建議，歡迎透過以下方式與我們交流。
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-blue-600/10 text-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">電子郵件</h4>
                  <p className="text-slate-400">support@avtechshare.pro</p>
                  <p className="text-slate-500 text-sm">技術支援與品牌諮詢</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-emerald-600/10 text-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">線上即時通訊</h4>
                  <p className="text-slate-400">LINE ID: @av_techpro</p>
                  <p className="text-slate-500 text-sm">服務時間：週一至週五 09:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-purple-600/10 text-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">辦公室</h4>
                  <p className="text-slate-400">台北市信義區技術大道 101 號 25 樓</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="font-bold mb-4 uppercase tracking-widest text-slate-500 text-xs">關注我們的社交媒體</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all"><Linkedin size={20} /></a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-700 hover:text-white transition-all"><Github size={20} /></a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-400 hover:text-white transition-all"><Twitter size={20} /></a>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 shadow-2xl self-start">
            <h3 className="text-2xl font-bold mb-8">快速留言</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">姓名</label>
                  <input type="text" className="w-full bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="王小明" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">電話</label>
                  <input type="tel" className="w-full bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="09xx-xxx-xxx" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">電子郵件</label>
                <input type="email" className="w-full bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="email@example.com" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">訊息內容</label>
                <textarea rows={4} className="w-full bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="請描述您的需求..."></textarea>
              </div>
              <button type="button" className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-900/40 transition-all">
                發送訊息
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
