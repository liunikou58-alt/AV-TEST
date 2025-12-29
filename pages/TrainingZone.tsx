
import React, { useState } from 'react';
import { MOCK_VIDEOS, BRANDS } from '../constants';
import { Upload, Play, Clock, Tag, Search, Filter } from 'lucide-react';
import { TrainingVideo } from '../types';

const TrainingZone: React.FC = () => {
  const [videos, setVideos] = useState<TrainingVideo[]>(MOCK_VIDEOS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [isUploading, setIsUploading] = useState(false);

  // Simplified simulated upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setTimeout(() => {
        const newVideo: TrainingVideo = {
          id: Math.random().toString(),
          title: file.name.replace(/\.[^/.]+$/, ""),
          brand: 'Community',
          duration: '0:00',
          thumbnail: 'https://picsum.photos/seed/new/800/450',
          description: '用戶上傳的技術分享。',
          category: 'Video',
          uploadDate: new Date().toISOString().split('T')[0]
        };
        setVideos([newVideo, ...videos]);
        setIsUploading(false);
      }, 2000);
    }
  };

  const filteredVideos = videos.filter(v => 
    (selectedBrand === 'All' || v.brand === selectedBrand) &&
    (v.title.toLowerCase().includes(searchQuery.toLowerCase()) || v.brand.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="container mx-auto px-4 py-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2">培訓專區</h2>
          <p className="text-slate-400">觀看並學習最新的 AV 技術課程</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <label className="flex-grow md:flex-initial cursor-pointer flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/40">
            <Upload size={20} />
            <span>{isUploading ? '上傳中...' : '分享影片'}</span>
            <input type="file" className="hidden" accept="video/*" onChange={handleFileUpload} disabled={isUploading} />
          </label>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text"
            placeholder="搜尋影片、品牌、關鍵字..."
            className="w-full bg-slate-800 border-none rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 bg-slate-800 rounded-xl px-4 py-2 border border-slate-700">
          <Filter size={18} className="text-slate-500" />
          <select 
            className="bg-transparent text-white outline-none cursor-pointer"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
          >
            <option value="All">所有品牌</option>
            {BRANDS.map(brand => <option key={brand} value={brand}>{brand}</option>)}
          </select>
        </div>
      </div>

      {/* Video Grid */}
      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <div key={video.id} className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500/50 transition-all hover:-translate-y-1">
              <div className="relative aspect-video">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl">
                    <Play size={32} fill="white" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-mono text-white">
                  {video.duration}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded border border-blue-500/30">
                    {video.brand}
                  </span>
                  <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded">
                    {video.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 line-clamp-2 text-slate-100 group-hover:text-blue-400 transition-colors">
                  {video.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {video.description}
                </p>
                <div className="flex justify-between items-center text-xs text-slate-500 pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {video.uploadDate}
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag size={14} />
                    技術教學
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-slate-900 rounded-3xl border border-dashed border-slate-700">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-600">
            <Search size={40} />
          </div>
          <h3 className="text-2xl font-bold text-slate-300">查無相關影片</h3>
          <p className="text-slate-500 mt-2">嘗試更換關鍵字或品牌</p>
        </div>
      )}
    </div>
  );
};

export default TrainingZone;
