import { seedBriefs, seedCompanies, seedDesigners, seedDesigns, seedMessages, seedThreads } from '@/mocks/mockData';
import type { ApiClient, LoginInput, SendBriefInput, SignupInput } from './types';
import type { Brief, Company, Design, DesignFilters, Designer, Message, Thread, User } from '@/types/models';

const latency = 120;

const state: {
  currentUserId: string | null;
  designers: Designer[];
  companies: Company[];
  designs: Design[];
  threads: Thread[];
  messages: Message[];
  briefs: Brief[];
} = {
  currentUserId: null,
  designers: structuredClone(seedDesigners),
  companies: structuredClone(seedCompanies),
  designs: structuredClone(seedDesigns),
  threads: structuredClone(seedThreads),
  messages: structuredClone(seedMessages),
  briefs: structuredClone(seedBriefs)
};

const wait = () => new Promise((resolve) => setTimeout(resolve, latency));

function getUserById(id: string): User | null {
  return [...state.designers, ...state.companies].find((u) => u.id === id) ?? null;
}

function requireCurrentUser(): User {
  const user = state.currentUserId ? getUserById(state.currentUserId) : null;
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

function applyFilters(designs: Design[], filters?: DesignFilters): Design[] {
  if (!filters) {
    return designs;
  }

  return designs.filter((design) => {
    if (filters.search && !design.title.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.category && filters.category !== 'all' && design.category !== filters.category) {
      return false;
    }
    if (filters.styleTag && filters.styleTag !== 'all' && !design.styleTags.includes(filters.styleTag)) {
      return false;
    }
    if (
      filters.outputPurpose &&
      filters.outputPurpose !== 'all' &&
      !design.outputPurpose.includes(filters.outputPurpose)
    ) {
      return false;
    }
    if (filters.openOnly) {
      const designer = state.designers.find((d) => d.id === design.designerId);
      if (!designer?.availabilityStatus) {
        return false;
      }
    }
    return true;
  });
}

export const mockApiClient: ApiClient = {
  async getCurrentUser() {
    await wait();
    return state.currentUserId ? getUserById(state.currentUserId) : null;
  },

  async login(input: LoginInput) {
    await wait();
    const user = input.role === 'designer' ? state.designers[0] : state.companies[0];
    state.currentUserId = user.id;
    return user;
  },

  async signup(input: SignupInput) {
    await wait();
    const user = input.role === 'designer' ? state.designers[0] : state.companies[0];
    state.currentUserId = user.id;
    return user;
  },

  async logout() {
    await wait();
    state.currentUserId = null;
  },

  async getDesigns(filters?: DesignFilters) {
    await wait();
    return applyFilters(state.designs.filter((d) => d.isPublic), filters);
  },

  async getDesignById(id: string) {
    await wait();
    return state.designs.find((d) => d.id === id) ?? null;
  },

  async getDesignerById(id: string) {
    await wait();
    return state.designers.find((d) => d.id === id) ?? null;
  },

  async getDesignsByDesigner(designerId: string, includePrivate = false) {
    await wait();
    return state.designs.filter((d) => d.designerId === designerId && (includePrivate || d.isPublic));
  },

  async getThreadsForCurrentUser() {
    await wait();
    const currentUser = requireCurrentUser();
    return state.threads
      .filter((t) => t.designerId === currentUser.id || t.companyId === currentUser.id)
      .sort((a, b) => b.lastMessageTime.getTime() - a.lastMessageTime.getTime());
  },

  async getThreadById(id: string) {
    await wait();
    return state.threads.find((t) => t.id === id) ?? null;
  },

  async getMessagesByThread(threadId: string) {
    await wait();
    return state.messages.filter((m) => m.threadId === threadId);
  },

  async sendMessage(threadId: string, content: string) {
    await wait();
    const currentUser = requireCurrentUser();
    const thread = state.threads.find((t) => t.id === threadId);
    if (!thread) {
      throw new Error('Thread not found');
    }

    const message: Message = {
      id: `m${Date.now()}`,
      threadId,
      senderId: currentUser.id,
      content,
      timestamp: new Date()
    };

    state.messages.push(message);
    thread.lastMessage = content;
    thread.lastMessageTime = message.timestamp;
    thread.unread = false;

    return message;
  },

  async sendBrief(input: SendBriefInput) {
    await wait();
    const currentUser = requireCurrentUser();
    if (currentUser.role !== 'company') {
      throw new Error('Only companies can send briefs');
    }

    const brief: Brief = {
      id: `b${Date.now()}`,
      companyId: currentUser.id,
      designerId: input.designerId,
      designId: input.designId,
      deliverableType: input.deliverableType,
      timeline: input.timelineUndecided ? 'undecided' : input.timeline ? new Date(input.timeline) : undefined,
      referenceLink: input.referenceLink,
      description: input.description,
      companyOneLiner: input.companyOneLiner,
      contactEmail: input.contactEmail,
      status: 'pending',
      createdAt: new Date()
    };

    let thread = state.threads.find(
      (t) => t.companyId === currentUser.id && t.designerId === input.designerId && t.designId === input.designId
    );

    if (!thread) {
      thread = {
        id: `t${Date.now()}`,
        companyId: currentUser.id,
        designerId: input.designerId,
        designId: input.designId,
        lastMessage: '',
        lastMessageTime: new Date(),
        unread: true
      };
      state.threads.unshift(thread);
    }

    const introMessage = `Brief sent: ${input.deliverableType} (${input.referenceLink})`;
    state.messages.push({
      id: `m${Date.now() + 1}`,
      threadId: thread.id,
      senderId: currentUser.id,
      content: introMessage,
      timestamp: new Date()
    });

    thread.lastMessage = introMessage;
    thread.lastMessageTime = new Date();
    thread.unread = true;

    state.briefs.push(brief);
    return { brief, threadId: thread.id };
  },

  async updateDesignerProfile(id: string, updates: Partial<Designer>) {
    await wait();
    const index = state.designers.findIndex((d) => d.id === id);
    if (index === -1) {
      throw new Error('Designer not found');
    }
    state.designers[index] = { ...state.designers[index], ...updates, role: 'designer' };
    return state.designers[index];
  },

  async updateCompanyProfile(id: string, updates: Partial<Company>) {
    await wait();
    const index = state.companies.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error('Company not found');
    }
    state.companies[index] = { ...state.companies[index], ...updates, role: 'company' };
    return state.companies[index];
  },

  async updateDesign(id: string, updates: Partial<Design>) {
    await wait();
    const index = state.designs.findIndex((d) => d.id === id);
    if (index === -1) {
      throw new Error('Design not found');
    }
    state.designs[index] = { ...state.designs[index], ...updates };
    return state.designs[index];
  },

  async getUserById(id: string) {
    await wait();
    return getUserById(id);
  }
};
