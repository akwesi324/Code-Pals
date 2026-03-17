import { Heart, Clock } from "lucide-react";
import { useHeartRegeneration } from "@/hooks/useHeartRegeneration";
import { cn } from "@/lib/utils";



export function HeartTimer({ 
  currentHearts = 5, 
  regenStartedAt = null, 
  maxHearts = 5,
  compact = false 
}) {
  const { formattedTime, isRegenerating } = useHeartRegeneration(currentHearts, regenStartedAt);

  if (compact) {
    if (isRegenerating) return null;
    return (
      
        ({formattedTime})
      
    );
  }

  if (isRegenerating) {
    return (
      
        
          {Array.from({ length) }).map((_, i) => (
            
          ))}
        
      
    );
  }

  return (
    
      
        {Array.from({ length) }).map((_, i) => (
          
        ))}
      
      
        
        {formattedTime}
      
    
  );
}




