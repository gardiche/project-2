// src/components/ProjectLeaderboard.tsx
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy } from "lucide-react";
import { Project } from "@/types/project";
import { getProjectLeaderboard } from "@/utils/statusCalculator";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";

interface ProjectLeaderboardProps {
  project: Project;
  compact?: boolean;
}

export const ProjectLeaderboard = ({ project, compact = false }: ProjectLeaderboardProps) => {
  const leaderboard = getProjectLeaderboard(project);
  
  if (compact) {
    return (
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h3 className="font-bold text-lg">Classement</h3>
        </div>
        
        <div className="space-y-2">
          {leaderboard.slice(0, 3).map((stats, index) => {
            const member = project.members.find(m => m.id === stats.userId)!;
            return (
              <div key={stats.userId} className="flex items-center gap-3 p-3 bg-card/50 rounded-lg">
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="font-bold text-sm bg-primary/10 text-primary">
                      {member.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  {index < 3 && (
                    <div className={cn(
                      "absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white",
                      index === 0 ? "bg-gradient-to-r from-yellow-400 to-amber-500" :
                      index === 1 ? "bg-gradient-to-r from-gray-400 to-gray-500" :
                      "bg-gradient-to-r from-orange-400 to-orange-500"
                    )}>
                      {index + 1}
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">
                    {member.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusBadge status={stats.status} size="sm" />
                    <span className="text-xs text-muted-foreground">
                      {stats.completedTasks}/{stats.assignedTasks} tâches
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {leaderboard.length > 3 && (
          <p className="text-center text-sm text-muted-foreground mt-3">
            +{leaderboard.length - 3} autre{leaderboard.length > 4 ? 's' : ''} participant{leaderboard.length > 4 ? 's' : ''}
          </p>
        )}
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-lg">
          <Trophy className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="font-bold text-2xl text-foreground">Classement du projet</h2>
          <p className="text-muted-foreground">Qui mène la danse ? 🎭</p>
        </div>
      </div>
      
      <div className="grid gap-4">
        {leaderboard.map((stats, index) => {
          const member = project.members.find(m => m.id === stats.userId)!;
          return (
            <Card key={stats.userId} className="p-4 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Avatar className="w-14 h-14">
                    <AvatarFallback className="font-bold text-lg bg-primary/10 text-primary">
                      {member.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn(
                    "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold text-white",
                    index === 0 ? "bg-gradient-to-r from-yellow-400 to-amber-500" :
                    index === 1 ? "bg-gradient-to-r from-gray-400 to-gray-500" :
                    index === 2 ? "bg-gradient-to-r from-orange-400 to-orange-500" :
                    "bg-gradient-to-r from-blue-400 to-blue-500"
                  )}>
                    {index + 1}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg text-foreground">{member.name}</h3>
                    <StatusBadge status={stats.status} />
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {stats.status.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">
                        {stats.completedTasks}/{stats.assignedTasks} tâches
                      </span>
                    </div>
                    
                    {stats.helpedOthers > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-green-600">
                          +{stats.helpedOthers} aide{stats.helpedOthers > 1 ? 's' : ''}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};