// src/types/status.ts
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
  helpedOthers: number;
  completionRate: number;
  status: UserStatus;
}