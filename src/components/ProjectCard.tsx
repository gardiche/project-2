import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Users, CheckCircle2, Clock, Zap, Crown } from "lucide-react";
import { Project } from "@/types/project";
import { getProjectLeaderboard } from "@/utils/statusCalculator";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  className?: string;
}

export const ProjectCard = ({ project, onClick, className }: ProjectCardProps) => {
  const completedTasks = project.tasks.filter(task => task.completed).length;
  const totalTasks = project.tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  
  const daysUntilEvent = Math.ceil(
    (new Date(project.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const getTimeStatus = () => {
    if (daysUntilEvent < 0) return null;
    if (daysUntilEvent === 0) return { 
      text: "Aujourd'hui !", 
      variant: "destructive" as const, 
      icon: Zap,
      color: "bg-red-500/10 text-red-700 border-red-200"
    };
    if (daysUntilEvent <= 7) return { 
      text: `${daysUntilEvent}j restants`, 
      variant: "destructive" as const, 
      icon: Clock,
      color: "bg-orange-500/10 text-orange-700 border-orange-200"
    };
    if (daysUntilEvent <= 30) return { 
      text: `${daysUntilEvent}j restants`, 
      variant: "default" as const, 
      icon: Calendar,
      color: "bg-blue-500/10 text-blue-700 border-blue-200"
    };
    return { 
      text: `${daysUntilEvent}j restants`, 
      variant: "secondary" as const, 
      icon: Calendar,
      color: "bg-gray-500/10 text-gray-700 border-gray-200"
    };
  };

  const timeStatus = getTimeStatus();
  const StatusIcon = timeStatus?.icon;

  // Get leaderboard to show top performer
  const leaderboard = getProjectLeaderboard(project);
  const topPerformer = leaderboard[0];
  const topMember = project.members.find(m => m.id === topPerformer?.userId);

  const getLastActivity = () => {
    const completedTasks = project.tasks
      .filter(task => task.completedAt)
      .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());
    
    if (completedTasks.length === 0) return null;
    
    const lastCompleted = completedTasks[0];
    const assignedMember = project.members.find(m => m.id === lastCompleted.assignedTo);
    const timeAgo = getTimeAgo(new Date(lastCompleted.completedAt!));
    
    return {
      memberName: assignedMember?.name || "Quelqu'un",
      taskTitle: lastCompleted.title,
      timeAgo
    };
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "À l'instant";
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return "Hier";
    if (diffInDays < 7) return `Il y a ${diffInDays}j`;
    
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  const lastActivity = getLastActivity();

  return (
    <Card 
      className={cn(
        "mobile-card cursor-pointer group overflow-hidden transition-all duration-300",
        "hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1",
        "active:scale-[0.98] active:transition-transform active:duration-100",
        className
      )}
      onClick={onClick}
    >
      {/* Cover Image */}
      <div className="relative h-40 overflow-hidden">
        <img 
          src={project.coverImage} 
          alt={project.name}
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Time Status Badge */}
        {timeStatus && (
          <div className="absolute top-3 right-3">
            <Badge className={cn(
              "border-0 shadow-lg backdrop-blur-md font-medium transition-all duration-300",
              timeStatus.color,
              "group-hover:scale-105"
            )}>
              <StatusIcon className="w-3 h-3 mr-1.5" />
              {timeStatus.text}
            </Badge>
          </div>
        )}

        {/* Top Performer Badge */}
        {topPerformer && topMember && topPerformer.status.type !== 'ghost' && (
          <div className="absolute top-3 left-3">
            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md rounded-full px-3 py-1.5">
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-xs font-bold bg-primary/20 text-white">
                  {topMember.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <StatusBadge 
                status={topPerformer.status} 
                size="sm" 
                showTitle={false}
                className="scale-90"
              />
            </div>
          </div>
        )}

        {/* Progress Bar */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-sm font-semibold drop-shadow-sm">
              {completedTasks}/{totalTasks} tâches
            </span>
            <span className="text-white text-sm font-semibold drop-shadow-sm">
              {Math.round(progressPercentage)}%
            </span>
          </div>
          <div className="w-full h-2.5 bg-white/25 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-white to-white/90 transition-all duration-700 ease-out shadow-sm"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Title */}
        <div>
          <h3 className="font-bold text-xl text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {project.name}
          </h3>
        </div>

        {/* Stats Row */}
        <div className="flex items-center justify-between py-2 px-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-muted-foreground">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-medium">
                {completedTasks}/{totalTasks} tâches
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">
              {new Date(project.date).toLocaleDateString('fr-FR', { 
                day: 'numeric', 
                month: 'short',
                year: new Date(project.date).getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
              })}
            </span>
          </div>
        </div>

        {/* Members with Status Preview */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">
              {project.members.length} participant{project.members.length > 1 ? 's' : ''}
            </span>
          </div>
          
          {/* Status Count Summary */}
          <div className="grid grid-cols-2 gap-2">
            {(() => {
              const statusCounts = leaderboard.reduce((acc, stats) => {
                const type = stats.status.type;
                if (type === 'king' || type === 'queen') {
                  acc.royalty = (acc.royalty || 0) + 1;
                } else if (type === 'hero') {
                  acc.hero = (acc.hero || 0) + 1;
                } else if (type === 'player') {
                  acc.player = (acc.player || 0) + 1;
                } else {
                  acc.ghost = (acc.ghost || 0) + 1;
                }
                return acc;
              }, {} as Record<string, number>);

              const statusDisplay = [];
              
              if (statusCounts.royalty) {
                statusDisplay.push(
                  <div key="royalty" className="flex items-center gap-1 text-xs">
                    <span>👑</span>
                    <span className="text-muted-foreground font-medium">{statusCounts.royalty}</span>
                  </div>
                );
              }
              
              if (statusCounts.hero) {
                statusDisplay.push(
                  <div key="hero" className="flex items-center gap-1 text-xs">
                    <span>🦸</span>
                    <span className="text-muted-foreground font-medium">{statusCounts.hero}</span>
                  </div>
                );
              }
              
              if (statusCounts.player) {
                statusDisplay.push(
                  <div key="player" className="flex items-center gap-1 text-xs">
                    <span>🎯</span>
                    <span className="text-muted-foreground font-medium">{statusCounts.player}</span>
                  </div>
                );
              }
              
              if (statusCounts.ghost) {
                statusDisplay.push(
                  <div key="ghost" className="flex items-center gap-1 text-xs">
                    <span>👻</span>
                    <span className="text-muted-foreground font-medium">{statusCounts.ghost}</span>
                  </div>
                );
              }

              return statusDisplay.slice(0, 4);
            })()}
          </div>
        </div>

        {/* Recent Activity */}
        {lastActivity && (
          <div className="pt-3 border-t border-border/50">
            <div className="flex items-start gap-2 text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm leading-relaxed">
                  <span className="font-medium text-foreground">{lastActivity.memberName}</span>
                  {' '}a terminé{' '}
                  <span className="font-medium">"{lastActivity.taskTitle}"</span>
                </p>
                <p className="text-xs text-muted-foreground/80 mt-0.5">
                  {lastActivity.timeAgo}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};