import { useState } from "react";
import { Heart, Clock, X } from "lucide-react";
import { useUserProfile } from "@/hooks/useUserProgress";
import { useHeartRegeneration } from "@/hooks/useHeartRegeneration";
import { cn } from "@/lib/utils";



export function HeartTimerPopover({ hearts, compact = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const { data} } = useUserProfile();
  const { formattedTime, isRegenerating, timeUntilFull } = useHeartRegeneration(
    hearts, 
    profile?.heart_regeneration_started_at
  );
  
  const maxHearts = 5;
  
  if (compact) {
    return (
      
         setIsOpen(isOpen)}
          className="flex items-center gap-1 text-destructive font-bold text-sm"
        >
          
          {hearts}
          {isRegenerating && (
            
              ({formattedTime})
            
          )}
        
        
        {/* Popover */}
        {isOpen && (
          
            {/* Backdrop */}
             setIsOpen(false)} 
            />
            
            {/* Content */}
            
              
                Hearts
                 setIsOpen(false)}
                  className="p-1 hover:bg-muted rounded-lg"
                >
                  
                
              
              
              {/* Hearts display */}
              
                {Array.from({ length) }).map((_, i) => (
                  
                ))}
              
              
              {/* Timer info */}
              {isRegenerating ? (
                
                  
                    
                      
                      Next heart in
                    
                    {formattedTime}
                  
                  
                  
                    Full hearts in
                    {timeUntilFull}
                  
                  
                  
                    Hearts regenerate 1 every 50 minutes
                  
                
              ) : (
                
                  Hearts are full 🎉
                  
                    Ready to learn more
                  
                
              )}
            
          
        )}
      
    );
  }
  
  return (
    
      
      {hearts}
    
  );
}




