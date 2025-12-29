
import React from 'react';
import { Play, Book, ClipboardList, MessageSquare, Phone, Globe, ShieldCheck, Cpu } from 'lucide-react';
import { TrainingVideo, BrandResource, TrainingCourse } from './types';

export const BRANDS = [
  'Crestron', 'Extron', 'Shure', 'Q-SYS', 'Biamp', 'AMX', 'Logitech', 'Sennheiser', 'Dante'
];

export const NAV_ITEMS = [
  { label: '首頁', icon: <Globe className="w-5 h-5" />, href: 'home' },
  { label: '培訓影片', icon: <Play className="w-5 h-5" />, href: 'training' },
  { label: '原廠資料庫', icon: <Book className="w-5 h-5" />, href: 'resources' },
  { label: '課程報名', icon: <ClipboardList className="w-5 h-5" />, href: 'registration' },
  { label: 'AI 技術問答', icon: <MessageSquare className="w-5 h-5" />, href: 'qa' },
  { label: '聯繫我們', icon: <Phone className="w-5 h-5" />, href: 'contact' },
];

export const MOCK_VIDEOS: TrainingVideo[] = [
  {
    id: '1',
    title: 'Crestron NVX 網路影音系統架構',
    brand: 'Crestron',
    duration: '45:20',
    thumbnail: 'https://picsum.photos/seed/nvx/800/450',
    description: '深入了解 NVX 350 系列的配置與網路架構要求。',
    category: 'Video',
    uploadDate: '2024-03-15'
  },
  {
    id: '2',
    title: 'Shure MXA920 陣列麥克風進階設定',
    brand: 'Shure',
    duration: '28:15',
    thumbnail: 'https://picsum.photos/seed/shure/800/450',
    description: '如何優化大型會議室的語音覆蓋範圍與波束追蹤。',
    category: 'Audio',
    uploadDate: '2024-03-10'
  },
  {
    id: '3',
    title: 'Q-SYS Designer 9.x 邏輯編程入門',
    brand: 'Q-SYS',
    duration: '52:10',
    thumbnail: 'https://picsum.photos/seed/qsys/800/450',
    description: '從零開始構建您的第一個 Q-SYS 專案。',
    category: 'Control',
    uploadDate: '2024-02-28'
  }
];

export const MOCK_RESOURCES: BrandResource[] = [
  { id: 'r1', brand: 'Extron', resourceName: 'NAV 系列設計指南 v2.1', type: 'Whitepaper', downloadUrl: '#', version: '2.1' },
  { id: 'r2', brand: 'Crestron', resourceName: 'VC-4 軟體控制伺服器安裝手冊', type: 'Manual', downloadUrl: '#', version: '1.4' },
  { id: 'r3', brand: 'Shure', resourceName: 'Designer 6.0 韌體更新檔', type: 'Firmware', downloadUrl: '#', version: '6.0.2' },
  { id: 'r4', brand: 'Dante', resourceName: 'Dante Controller 使用說明', type: 'Manual', downloadUrl: '#', version: '4.10' },
];

export const MOCK_COURSES: TrainingCourse[] = [
  { id: 'c1', title: 'Extron Control Professional 認證課程', brand: 'Extron', date: '2024-05-20', location: '台北培訓中心', slots: 12, description: '為期三天的深度控制系統編寫課程。' },
  { id: 'c2', title: 'Biamp Tesira FORTE 技術專題', brand: 'Biamp', date: '2024-06-05', location: '線上 Webex', slots: 50, description: '針對 VoIP 與 AEC 消回音技術的進階研討。' },
];
