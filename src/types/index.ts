export interface User {
  userId: string;
  email: string;
  paymentHistory: PaymentRecord[];
}

export interface PaymentRecord {
  id: string;
  amount: number;
  timestamp: Date;
  type: 'single' | 'pack';
}

export interface Project {
  projectId: string;
  userId: string;
  projectName: string;
  citations: Citation[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Citation {
  citationId: string;
  projectId: string;
  sourceDetails: SourceDetails;
  citationStyle: CitationStyle;
  formattedCitation: string;
  timestamp: Date;
}

export interface SourceDetails {
  type: 'book' | 'journal' | 'website' | 'newspaper' | 'other';
  author?: string;
  title: string;
  publication?: string;
  year?: string;
  url?: string;
  pages?: string;
  volume?: string;
  issue?: string;
  doi?: string;
  accessDate?: string;
}

export type CitationStyle = 'APA' | 'MLA' | 'Chicago';

export interface AppState {
  currentProject: Project | null;
  projects: Project[];
  user: User | null;
  citationCount: number;
  isGenerating: boolean;
}