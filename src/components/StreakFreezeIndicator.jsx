import { Snowflake } from "lucide-react";
import { cn } from "@/lib/utils";



export function StreakFreezeIndicator({ 
  freezeCount, 
  lastUsed,
  className 
}) {
  const formatLastUsed = (date) => {
    if (date) return "Never used";
    const d = new Date(date);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Used today";
    if (diffDays === 1) return "Used yesterday";
    if (diffDays 
      
        
          
        
        
          
            {freezeCount}
            
              {[...Array(3)].map((_, i) => (
                
              ))}
            
          
          Streak Freezes
        
        
          {formatLastUsed(lastUsed)}
        
      
    
  );
}




