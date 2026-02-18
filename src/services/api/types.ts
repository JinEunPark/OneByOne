import type { Brief, Company, Design, DesignFilters, Designer, Message, Thread, User } from '@/types/models';

export interface LoginInput {
  role: 'designer' | 'company';
  email?: string;
  password?: string;
}

export interface SignupInput {
  role: 'designer' | 'company';
  email: string;
  password: string;
}

export interface SendBriefInput {
  designId: string;
  designerId: string;
  deliverableType: string;
  timeline?: string;
  timelineUndecided?: boolean;
  referenceLink: string;
  description?: string;
  companyOneLiner?: string;
  contactEmail: string;
}

export interface ApiClient {
  getCurrentUser(): Promise<User | null>;
  login(input: LoginInput): Promise<User>;
  signup(input: SignupInput): Promise<User>;
  logout(): Promise<void>;

  getDesigns(filters?: DesignFilters): Promise<Design[]>;
  getDesignById(id: string): Promise<Design | null>;
  getDesignerById(id: string): Promise<Designer | null>;
  getDesignsByDesigner(designerId: string, includePrivate?: boolean): Promise<Design[]>;

  getThreadsForCurrentUser(): Promise<Thread[]>;
  getThreadById(id: string): Promise<Thread | null>;
  getMessagesByThread(threadId: string): Promise<Message[]>;
  sendMessage(threadId: string, content: string): Promise<Message>;
  sendBrief(input: SendBriefInput): Promise<{ brief: Brief; threadId: string }>;

  updateDesignerProfile(id: string, updates: Partial<Designer>): Promise<Designer>;
  updateCompanyProfile(id: string, updates: Partial<Company>): Promise<Company>;
  updateDesign(id: string, updates: Partial<Design>): Promise<Design>;

  getUserById(id: string): Promise<User | null>;
}
