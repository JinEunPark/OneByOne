export type UserRole = 'guest' | 'designer' | 'company';

export interface User {
  id: string;
  role: UserRole;
  email: string;
  name: string;
  avatar?: string;
}

export interface Designer extends User {
  role: 'designer';
  school?: string;
  bio?: string;
  availabilityStatus: boolean;
  capabilities: string[];
  preferredTypes: string[];
  leadTime?: string;
}

export interface Company extends User {
  role: 'company';
  companyName: string;
  industry?: string;
  contactName: string;
  bio?: string;
}

export interface Design {
  id: string;
  designerId: string;
  title: string;
  category: 'Outer' | 'Tops' | 'Bottoms' | 'Dress' | 'Set-up' | 'Other';
  tags: string[];
  styleTags: string[];
  outputPurpose: string[];
  year: number;
  images: string[];
  concept?: string;
  materials?: string;
  construction?: string;
  silhouette?: string;
  isPublic: boolean;
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  content: string;
  timestamp: Date;
}

export interface Thread {
  id: string;
  designerId: string;
  companyId: string;
  designId?: string;
  lastMessage?: string;
  lastMessageTime: Date;
  unread: boolean;
}

export interface Brief {
  id: string;
  companyId: string;
  designerId: string;
  designId: string;
  deliverableType: string;
  timeline?: Date | 'undecided';
  referenceLink: string;
  description?: string;
  companyOneLiner?: string;
  contactEmail: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: Date;
}

export interface DesignFilters {
  search?: string;
  category?: string;
  styleTag?: string;
  outputPurpose?: string;
  openOnly?: boolean;
}
