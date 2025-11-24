
export enum Sender {
  USER = 'USER',
  BOT = 'BOT',
}

export interface TranscriptEntry {
  sender: Sender;
  text: string;
  timestamp: string;
}

export enum ConnectionStatus {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  ERROR = 'ERROR',
}

export enum MissionStatus {
    ASSIGNED = 'ASSIGNED',
    PENDING_REVIEW = 'PENDING_REVIEW',
    COMPLETED = 'COMPLETED',
}

// Main categories for the clue matrix
export enum MissionCategory {
    KNOW = 'KNOW',
    ACTION = 'ACTION',
    SHARE = 'SHARE',
    ALTERNATIVE = 'ALTERNATIVE',
}

// Subcategories for the clue matrix
export enum MissionSubcategory {
    LOVE_HUMAN_RELATIONSHIPS = 'Love/Human Relationships',
    RACISM = 'Racism',
    SEXISM = 'Sexism',
    HOMO_TRANSphobia = 'Homo/Transphobia',
    THE_THREAT_OF_AI = 'The Threat of AI',
}

export interface Mission {
    id: string;
    description: string;
    points: number;
    status: MissionStatus;
    submissionText?: string;
    reviewComment?: string;
    category?: MissionCategory;
    subcategory?: MissionSubcategory;
}

export interface AgentProfile {
  id:string;
  name: string;
  peacePoints: number;
  password: string;
  missions: Mission[];
  phone?: string;
  email?: string;
}
