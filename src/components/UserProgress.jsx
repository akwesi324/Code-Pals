import { Heart, Flame, Zap, Gem, Infinity, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useUserProfile } from "@/hooks/useUserProgress";
import { HeartTimer } from "@/components/HeartTimer";
import { LeagueTimer } from "@/components/LeagueTimer";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { StreakCalendar } from "@/components/StreakCalendar";

export function UserProgress() {
  const { data}, isLoading } = useUserProfile();
  const [streakOpen, setStreakOpen] = useState(false);

  if (isLoading) {
    return (
      
        
          
        
      
    );
  }

  const streak = profile?.streak_count || 0;
  const xp = profile?.xp || 0;
  const hearts = profile?.hearts || 5;
  const gems = profile?.gems || 0;

  // Daily goal: use daily_xp (resets each day)
  const dailyGoal = 50;
  const todayXp = profile?.daily_xp ?? 0;
  const dailyProgress = Math.min((todayXp / dailyGoal) * 100, 100);

  return (
    
      {/* Stats Card */}
      
        
          {/* Streak */}
           setStreakOpen(true)}
            className="flex items-center gap-3 p-3 bg-accent/10 rounded-xl text-left hover:bg-accent/15 transition-colors"
            aria-label="Open streak calendar"
          >
            
              
            
            
              {streak}
              Day streak
            
          

          {/* XP */}
          
            
              
            
            
              {xp.toLocaleString()}
              Total XP
            
          

          {/* Hearts */}
          
            
              
            
            
              {hearts}
              Hearts
            
          

          {/* Gems */}
          
            
              
            
            
              {gems.toLocaleString()}
              Gems
            
          
        

        {/* Heart Timer */}
        {hearts 
            
          
        )}
      

      {/* League Timer */}
      

      {/* Unlimited Hearts Promo */}
      
        
          
            
          
          
            Unlimited Hearts
            Learn without limits
          
        
        
          Try Free
        
      

      {/* Daily Goal */}
      
        
          Daily Goal
          {todayXp} / {dailyGoal} XP
        
        
      

      {/* Streak calendar dialog (only) */}
      
        
          
            
          
        
      
    
  );
}




