
import React, { useState } from 'react';
import { MOCK_COURSES } from '../constants';
import { Calendar, MapPin, Users, CheckCircle2 } from 'lucide-react';

const Registration: React.FC = () => {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', company: '', email: '', phone: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId) return;
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const selectedCourse = MOCK_COURSES.find(c => c.id === selectedCourseId);

  return (
    <div className="container mx-auto px-4 py-12 animate-in fade-in duration-500">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-2">品牌培訓報名</h2>
          <p className="text-slate-400">獲取原廠技術認證，提升團隊專業競爭力</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Course List */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-500">
              <Calendar size={22} /> 近期課程
            </h3>
            {MOCK_COURSES.map(course => (
              <div 
                key={course.id}
                onClick={() => setSelectedCourseId(course.id)}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                  selectedCourseId === course.id ? 'bg-blue-600/10 border-blue-500' : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="px-2 py-0.5 bg-slate-800 text-slate-300 text-xs font-bold rounded uppercase tracking-wider border border-slate-700">
                    {course.brand}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-blue-400 font-bold">
                    <Users size={14} /> 剩餘 {course.slots} 名額
                  </div>
                </div>
                <h4 className="text-lg font-bold mb-3">{course.title}</h4>
                <div className="space-y-2 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} /> {course.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} /> {course.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Registration Form */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl h-fit">
            {isSubmitted ? (
              <div className="text-center py-12 animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-2xl font-bold mb-2">報名提交成功！</h3>
                <p className="text-slate-400">我們將在 24 小時內發送確認郵件至您的信箱。</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-blue-500 font-bold hover:underline"
                >
                  再次報名其他課程
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-6">報名資訊</h3>
                {!selectedCourseId ? (
                  <div className="bg-slate-800/50 rounded-xl p-8 text-center text-slate-500 border border-slate-700 border-dashed">
                    請先從左側選擇感興趣的課程
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="mb-4">
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">您選擇的課程</p>
                      <p className="text-blue-400 font-bold">{selectedCourse?.title}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">姓名</label>
                      <input 
                        required
                        type="text" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="請輸入全名"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">公司名稱</label>
                      <input 
                        required
                        type="text" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        placeholder="公司/單位名稱"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">電子郵件</label>
                      <input 
                        required
                        type="email" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="example@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">聯繫電話</label>
                      <input 
                        required
                        type="tel" 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="09xx-xxx-xxx"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold text-lg mt-6 shadow-lg shadow-blue-900/40 transition-all active:scale-[0.98]"
                    >
                      確認提交報名
                    </button>
                    <p className="text-[10px] text-slate-500 text-center mt-4 uppercase">
                      * 報名成功不代表獲取名額，後續將有專人聯繫
                    </p>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
