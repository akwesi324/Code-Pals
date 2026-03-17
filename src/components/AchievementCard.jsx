import {
  Trophy, Star, Flame, BookOpen, Users, Swords, Target, Medal, Award, Gem, Crown, Zap, GraduationCap, Lock
} from
  "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const iconMap: Record> = {
  trophy: Trophy,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  flame: Flame,
  fire: Flame,
  zap: Zap,
  star: Star,
  stars: Star,
  crown: Crown,
  users: Users,
  swords: Swords,
  target: Target,
  medal: Medal,
  award: Award,
  gem}
};



;
  earnedClassNames: {
    bg: string;
    border: string;
    iconBg: string;
    iconText};
  };
}

export function AchievementCard({
  achievement,
  isEarned,
  progress,
  earnedClassNames
}) {
  const Icon = iconMap[achievement.icon] || Trophy;

  return (
    

      
        

          {isEarned ?
             :

            
          }
        

        
          
            {achievement.name}
          
          
            {achievement.description}
          
          {isEarned &&
            
              
              
                {progress.current} / {progress.target}
              
            
          }
        
      
    );

}



