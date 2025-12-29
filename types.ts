
export interface TrainingVideo {
  id: string;
  title: string;
  brand: string;
  duration: string;
  thumbnail: string;
  description: string;
  category: 'Control' | 'Audio' | 'Video' | 'Network';
  uploadDate: string;
}

export interface BrandResource {
  id: string;
  brand: string;
  resourceName: string;
  type: 'Manual' | 'Firmware' | 'Whitepaper' | 'API Guide';
  downloadUrl: string;
  version: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  brand: string;
  date: string;
  location: string;
  slots: number;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
