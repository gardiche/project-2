// src/components/StatusBadge.tsx
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { UserStatus } from "@/types/status";

interface StatusBadgeProps {
  status: UserStatus;
  size?: 'sm' | 'md' | 'lg';
  showTitle?: boolean;
  className?: string;
}

export const StatusBadge = ({ 
  status, 
  size = 'md', 
  showTitle = true,
  className 
}: StatusBadgeProps) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  };

  return (
    <Badge 
      className={cn(
        `bg-gradient-to-r ${status.gradient} text-white border-0 font-semibold shadow-lg`,
        `hover:scale-105 transition-transform duration-200`,
        sizeClasses[size],
        className
      )}
    >
      <span className="mr-1.5">{status.emoji}</span>
      {showTitle && status.title}
    </Badge>
  );
};