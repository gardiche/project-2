// src/utils/statusCalculator.ts
import { Project, Member } from "@/types/project";
import { UserStatus, UserStats } from "@/types/status";

export const STATUS_DEFINITIONS: Record<string, UserStatus> = {
  king: {
    type: 'king',
    emoji: '👑',
    title: 'Roi',
    description: 'A terminé toutes ses tâches !',
    color: 'text-yellow-700',
    gradient: 'from-yellow-400 to-amber-500'
  },
  queen: {
    type: 'queen',
    emoji: '👸',
    title: 'Reine',
    description: 'A terminé toutes ses tâches !',
    color: 'text-pink-700',
    gradient: 'from-pink-400 to-rose-500'
  },
  hero: {
    type: 'hero',
    emoji: '🦸',
    title: 'Héros',
    description: 'Aide les autres en plus de ses tâches !',
    color: 'text-blue-700',
    gradient: 'from-blue-400 to-indigo-500'
  },
  player: {
    type: 'player',
    emoji: '🎯',
    title: 'Joueur',
    description: 'En bonne voie, continue !',
    color: 'text-green-700',
    gradient: 'from-green-400 to-emerald-500'
  },
  ghost: {
    type: 'ghost',
    emoji: '👻',
    title: 'Fantôme',
    description: 'Encore endormi, il est temps de se réveiller !',
    color: 'text-gray-700',
    gradient: 'from-gray-400 to-slate-500'
  }
};

export const calculateUserStatus = (
  member: Member, 
  project: Project
): UserStats => {
  const assignedTasks = project.tasks.filter(task => task.assignedTo === member.id);
  const completedAssignedTasks = assignedTasks.filter(task => task.completed);
  const helpedTasks = project.tasks.filter(
    task => task.completed && 
    task.completedBy === member.id && 
    task.assignedTo !== member.id
  );

  const assignedCount = assignedTasks.length;
  const completedCount = completedAssignedTasks.length;
  const helpedCount = helpedTasks.length;
  const completionRate = assignedCount > 0 ? (completedCount / assignedCount) * 100 : 0;

  // Determine status based on rules
  let statusType: string;
  
  if (helpedCount > 0 && completionRate >= 100) {
    statusType = 'hero';
  } else if (completionRate >= 100) {
    // Randomly assign King or Queen for completed users
    statusType = Math.random() > 0.5 ? 'king' : 'queen';
  } else if (completionRate >= 50) {
    statusType = 'player';
  } else {
    statusType = 'ghost';
  }

  return {
    userId: member.id,
    assignedTasks: assignedCount,
    completedTasks: completedCount,
    helpedOthers: helpedCount,
    completionRate: Math.round(completionRate),
    status: STATUS_DEFINITIONS[statusType]
  };
};

export const getProjectLeaderboard = (project: Project): UserStats[] => {
  return project.members
    .map(member => calculateUserStatus(member, project))
    .sort((a, b) => {
      // Sort by status priority, then by completion rate
      const statusPriority = { hero: 4, king: 3, queen: 3, player: 2, ghost: 1 };
      const aPriority = statusPriority[a.status.type as keyof typeof statusPriority];
      const bPriority = statusPriority[b.status.type as keyof typeof statusPriority];
      
      if (aPriority !== bPriority) return bPriority - aPriority;
      return b.completionRate - a.completionRate;
    });
};