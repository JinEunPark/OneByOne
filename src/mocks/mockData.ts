import type { Brief, Company, Design, Designer, Message, Thread } from '@/types/models';

export const seedDesigners: Designer[] = [
  {
    id: 'd1',
    role: 'designer',
    email: 'yuna.kim@example.com',
    name: 'Yuna Kim',
    avatar: 'https://images.unsplash.com/photo-1595550422119-eb1785a44daa?w=100&h=100&fit=crop',
    school: 'Seoul National University',
    bio: 'Exploring sustainable fashion through minimal design language',
    availabilityStatus: true,
    capabilities: ['Design concept / sketches', 'Pattern / tech pack', 'Sample making'],
    preferredTypes: ['Uniform', 'Lookbook'],
    leadTime: '3주 이상 권장'
  },
  {
    id: 'd2',
    role: 'designer',
    email: 'jihoon.park@example.com',
    name: 'Jihoon Park',
    avatar: 'https://images.unsplash.com/photo-1595550422119-eb1785a44daa?w=100&h=100&fit=crop',
    school: 'Hongik University',
    bio: 'Street-inspired designs with functional details',
    availabilityStatus: true,
    capabilities: ['Design concept / sketches', 'Pattern / tech pack'],
    preferredTypes: ['Collaboration capsule', 'Lookbook'],
    leadTime: '협의 가능'
  },
  {
    id: 'd3',
    role: 'designer',
    email: 'mina.choi@example.com',
    name: 'Mina Choi',
    avatar: 'https://images.unsplash.com/photo-1595550422119-eb1785a44daa?w=100&h=100&fit=crop',
    school: 'Central Saint Martins',
    bio: 'Genderless fashion with architectural silhouettes',
    availabilityStatus: false,
    capabilities: ['Design concept / sketches'],
    preferredTypes: ['Lookbook'],
    leadTime: '4주 이상'
  },
  {
    id: 'd4',
    role: 'designer',
    email: 'alex.jung@example.com',
    name: 'Alex Jung',
    avatar: 'https://images.unsplash.com/photo-1595550422119-eb1785a44daa?w=100&h=100&fit=crop',
    school: 'Parsons School of Design',
    bio: 'Contemporary workwear reimagined for modern professionals',
    availabilityStatus: true,
    capabilities: ['Design concept / sketches', 'Pattern / tech pack', 'Sample making'],
    preferredTypes: ['Uniform', 'Goods'],
    leadTime: '협의 가능'
  }
];

export const seedCompanies: Company[] = [
  {
    id: 'c1',
    role: 'company',
    email: 'contact@brandstudio.com',
    name: 'Brand Studio Inc.',
    companyName: 'Brand Studio Inc.',
    contactName: 'Sarah Lee',
    industry: 'Creative Agency',
    bio: 'We help brands tell their stories through design'
  },
  {
    id: 'c2',
    role: 'company',
    email: 'hello@urbanuniform.com',
    name: 'Urban Uniform Co.',
    companyName: 'Urban Uniform Co.',
    contactName: 'Michael Chen',
    industry: 'Corporate Fashion',
    bio: 'Creating modern uniforms for forward-thinking companies'
  }
];

export const seedDesigns: Design[] = [
  {
    id: 'design1',
    designerId: 'd1',
    title: 'Deconstructed Trench Coat',
    category: 'Outer',
    tags: ['Sustainable', 'Minimal'],
    styleTags: ['Minimal', 'Workwear'],
    outputPurpose: ['Lookbook', 'Collaboration capsule'],
    year: 2026,
    images: ['https://images.unsplash.com/photo-1764698192457-c7cb840ecfa2?w=800'],
    concept: 'A contemporary interpretation of the classic trench coat, featuring deconstructed elements and sustainable materials. The design explores the balance between structure and fluidity.',
    materials: 'Organic cotton canvas, recycled polyester lining',
    construction: 'Traditional tailoring with modern deconstructed panels',
    silhouette: 'Oversized, asymmetric hemline',
    isPublic: true
  },
  {
    id: 'design2',
    designerId: 'd2',
    title: 'Urban Tech Vest',
    category: 'Outer',
    tags: ['Functional', 'Street'],
    styleTags: ['Street', 'Workwear'],
    outputPurpose: ['Uniform', 'Sample'],
    year: 2026,
    images: ['https://images.unsplash.com/photo-1768489038395-9ee146fb2b2b?w=800'],
    concept: 'Multi-pocket vest designed for urban commuters. Combines utility with clean aesthetics.',
    materials: 'Water-resistant nylon, mesh lining',
    construction: 'Laser-cut details, reinforced stitching',
    silhouette: 'Relaxed fit with adjustable straps',
    isPublic: true
  },
  {
    id: 'design3',
    designerId: 'd1',
    title: 'Minimalist Shift Dress',
    category: 'Dress',
    tags: ['Timeless', 'Elegant'],
    styleTags: ['Minimal', 'Formal'],
    outputPurpose: ['Lookbook', 'Capsule'],
    year: 2025,
    images: ['https://images.unsplash.com/photo-1763625639306-4b565cb9777d?w=800'],
    concept: 'A sculptural shift dress that emphasizes form through negative space and precise cuts.',
    materials: 'Linen blend, invisible zipper',
    construction: 'French seams, hand-finished edges',
    silhouette: 'A-line, midi length',
    isPublic: true
  },
  {
    id: 'design4',
    designerId: 'd3',
    title: 'Genderless Blazer Set',
    category: 'Set-up',
    tags: ['Androgynous', 'Modern'],
    styleTags: ['Genderless', 'Formal'],
    outputPurpose: ['Uniform', 'Lookbook'],
    year: 2026,
    images: ['https://images.unsplash.com/photo-1760320483337-0a7265a4848d?w=800'],
    concept: 'Breaking traditional gendered fashion boundaries with a universal blazer and trouser set.',
    materials: 'Wool blend suiting fabric',
    construction: 'Unstructured shoulder, wide-leg trousers',
    silhouette: 'Boxy blazer, high-waisted pants',
    isPublic: true
  },
  {
    id: 'design5',
    designerId: 'd4',
    title: 'Modular Work Shirt',
    category: 'Tops',
    tags: ['Versatile', 'Professional'],
    styleTags: ['Workwear', 'Minimal'],
    outputPurpose: ['Uniform', 'Sample'],
    year: 2026,
    images: ['https://images.unsplash.com/photo-1544441893-675973e31985?w=800'],
    concept: 'A shirt system designed for modern professionals with detachable collar and cuffs.',
    materials: 'Technical cotton, snap buttons',
    construction: 'Modular construction, reinforced seams',
    silhouette: 'Tailored fit, extended back hem',
    isPublic: true
  },
  {
    id: 'design6',
    designerId: 'd2',
    title: 'Cargo Lounge Pants',
    category: 'Bottoms',
    tags: ['Comfort', 'Street'],
    styleTags: ['Street', 'Minimal'],
    outputPurpose: ['Capsule', 'Lookbook'],
    year: 2026,
    images: ['https://images.unsplash.com/photo-1586447795212-b8ea5253ac2c?w=800'],
    concept: 'Elevated loungewear meets functional cargo design for all-day comfort.',
    materials: 'Organic cotton jersey, elastic waistband',
    construction: 'Flat-felled seams, reinforced pockets',
    silhouette: 'Tapered leg, mid-rise',
    isPublic: true
  },
  {
    id: 'design7',
    designerId: 'd3',
    title: 'Asymmetric Wrap Top',
    category: 'Tops',
    tags: ['Architectural', 'Unique'],
    styleTags: ['Minimal', 'Genderless'],
    outputPurpose: ['Lookbook'],
    year: 2025,
    images: ['https://images.unsplash.com/photo-1643286131725-5e0ad3b3ca02?w=800'],
    concept: 'An exploration of draping and asymmetry in a versatile wrap silhouette.',
    materials: 'Tencel twill, hidden ties',
    construction: 'Bias-cut panels, clean edge finish',
    silhouette: 'Asymmetric wrap, adjustable',
    isPublic: true
  },
  {
    id: 'design8',
    designerId: 'd4',
    title: 'Sustainable Workwear Jacket',
    category: 'Outer',
    tags: ['Eco-friendly', 'Durable'],
    styleTags: ['Workwear', 'Street'],
    outputPurpose: ['Uniform', 'Sample'],
    year: 2026,
    images: ['https://images.unsplash.com/photo-1643286131725-5e0ad3b3ca02?w=800'],
    concept: 'A durable work jacket made entirely from recycled and organic materials.',
    materials: 'Recycled denim, organic cotton trim',
    construction: 'Triple-stitched seams, riveted stress points',
    silhouette: 'Classic fit, utility pockets',
    isPublic: true
  }
];

export const seedThreads: Thread[] = [
  {
    id: 't1',
    designerId: 'd1',
    companyId: 'c1',
    designId: 'design1',
    lastMessage: "Thank you for your interest! I'd love to discuss this collaboration.",
    lastMessageTime: new Date('2026-02-16T14:30:00'),
    unread: true
  },
  {
    id: 't2',
    designerId: 'd2',
    companyId: 'c2',
    designId: 'design2',
    lastMessage: 'I can provide samples within 4 weeks. Let me know if that works!',
    lastMessageTime: new Date('2026-02-15T10:15:00'),
    unread: false
  }
];

export const seedMessages: Message[] = [
  {
    id: 'm1',
    threadId: 't1',
    senderId: 'c1',
    content: "Hi Yuna! We love your Deconstructed Trench Coat design. We're interested in collaborating for our spring lookbook.",
    timestamp: new Date('2026-02-16T13:00:00')
  },
  {
    id: 'm2',
    threadId: 't1',
    senderId: 'd1',
    content: "Thank you for your interest! I'd love to discuss this collaboration.",
    timestamp: new Date('2026-02-16T14:30:00')
  },
  {
    id: 'm3',
    threadId: 't2',
    senderId: 'c2',
    content: "We need uniform vests for our tech startup. What's your lead time for samples?",
    timestamp: new Date('2026-02-15T09:00:00')
  },
  {
    id: 'm4',
    threadId: 't2',
    senderId: 'd2',
    content: 'I can provide samples within 4 weeks. Let me know if that works!',
    timestamp: new Date('2026-02-15T10:15:00')
  }
];

export const seedBriefs: Brief[] = [];

export const mockDesigners = seedDesigners;
export const mockCompanies = seedCompanies;
export const mockDesigns = seedDesigns;
export const mockThreads = seedThreads;
export const mockMessages = seedMessages;

export function getUserById(id: string): Designer | Company | undefined {
  return [...mockDesigners, ...mockCompanies].find((u) => u.id === id);
}

export function getDesignerById(id: string): Designer | undefined {
  return mockDesigners.find((d) => d.id === id);
}

export function getDesignsByDesigner(designerId: string): Design[] {
  return mockDesigns.filter((d) => d.designerId === designerId && d.isPublic);
}

export function getDesigns(filters?: {
  category?: string;
  styleTag?: string;
  outputPurpose?: string;
  search?: string;
  designerId?: string;
  openOnly?: boolean;
}): Design[] {
  let designs = mockDesigns.filter((d) => d.isPublic);

  if (filters?.designerId) designs = designs.filter((d) => d.designerId === filters.designerId);
  if (filters?.category && filters.category !== 'all') designs = designs.filter((d) => d.category === filters.category);
  if (filters?.styleTag && filters.styleTag !== 'all') {
    const styleTag = filters.styleTag;
    designs = designs.filter((d) => d.styleTags.includes(styleTag));
  }
  if (filters?.outputPurpose && filters.outputPurpose !== 'all') {
    const outputPurpose = filters.outputPurpose;
    designs = designs.filter((d) => d.outputPurpose.includes(outputPurpose));
  }
  if (filters?.search) {
    const search = filters.search.toLowerCase();
    designs = designs.filter((d) => d.title.toLowerCase().includes(search));
  }
  if (filters?.openOnly) {
    const openDesignerIds = mockDesigners.filter((d) => d.availabilityStatus).map((d) => d.id);
    designs = designs.filter((d) => openDesignerIds.includes(d.designerId));
  }
  return designs;
}

export function getDesignById(id: string): Design | undefined {
  return mockDesigns.find((d) => d.id === id);
}

export function getThreads(userId?: string): Thread[] {
  if (!userId) return mockThreads;
  return mockThreads.filter((t) => t.designerId === userId || t.companyId === userId);
}

export function getMessagesByThread(threadId: string): Message[] {
  return mockMessages
    .filter((m) => m.threadId === threadId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}
