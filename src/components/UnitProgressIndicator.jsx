import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";



export function UnitProgressIndicator({
  completedLessons,
  totalLessons,
  className,
}) {
  const isComplete = completedLessons >= totalLessons && totalLessons > 0;
  const percentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) };

  return (
    
      {isComplete ? (
        
          
          Complete
        
      ) : (
        
          
            {[...Array(totalLessons)].map((_, i) => (
              
            ))}
          
          
            {completedLessons}/{totalLessons}
          
        
      )}
    
  );
}




