import React from "react";
import { AchievementCard } from "./AchievementCard";
import { cn } from "@/lib/utils";




>;
  achievements: Achievement[];
  earnedIds: Set;
  getProgress: (achievement) => {
    percent: number;
    current: number;
    target};
  };
  categoryClassNames: {
    icon: string;
    earned: {
      bg: string;
      border: string;
      iconBg: string;
      iconText};
    };
  };
}

export function AchievementCategory({
  title,
  Icon,
  achievements,
  earnedIds,
  getProgress,
  categoryClassNames
}) {
  if (achievements.length === 0) {
    return null;
  }
  return (
    
      
        
          
        
        {title}
      
      
        {achievements.map((achievement, index) =>
        
            
              
            
            
          
        )}
      
    );

}



