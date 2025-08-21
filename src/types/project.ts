// types/project.ts - Version mise à jour
export interface Project {
  id: string;
  name: string;
  description: string;
  date: string;
  coverImage: string;
  members: Member[];
  tasks: Task[];
  info: ProjectInfo;
  createdAt: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  assignedTo?: string;
  completed: boolean;
  createdAt: string;
  completedAt?: string;
  completedBy?: string; // Nouveau champ pour le système de statuts
}

export interface ProjectInfo {
  documents: Document[];
  links: Link[];
  addresses: Address[];
}

export interface Document {
  id: string;
  name: string;
  url: string;
  type: string;
}

export interface Link {
  id: string;
  title: string;
  url: string;
}

export interface Address {
  id: string;
  label: string;
  address: string;
}

// types/status.ts - Nouveaux types pour le système de statuts
export interface UserStatus {
  type: 'king' | 'queen' | 'player' | 'ghost' | 'hero';
  emoji: string;
  title: string;
  description: string;
  color: string;
  gradient: string;
}

export interface UserStats {
  userId: string;
  assignedTasks: number;
  completedTasks: number;
  helpedOthers: number; // Tasks completed that weren't assigned to them
  completionRate: number;
  status: UserStatus;
}