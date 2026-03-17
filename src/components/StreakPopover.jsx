import { useState } from "react";
import { Flame, X, Snowflake } from "lucide-react";
import { useUserProfile } from "@/hooks/useUserProgress";
import { StreakCalendar } from "@/components/StreakCalendar";
import { cn } from "@/lib/utils";



export function StreakPopover({ streak, className }) {
  const [isOpen, setIsOpen] = useState(false);
  const { data} } = useUserProfile();

  return (
    
       setIsOpen(isOpen)}
        className="flex items-center gap-1 text-accent font-bold text-sm"
      >
        
        {streak}
      
      
      {/* Popover */}
      {isOpen && (
        
          {/* Backdrop */}
           setIsOpen(false)} 
          />
          
          {/* Content */}
          
            
              
                
                Your Streak
              
               setIsOpen(false)}
                className="p-1 hover:bg-muted rounded-lg"
              >
                
              
            
            
            
              
            
          
        
      )}
    
  );
}




