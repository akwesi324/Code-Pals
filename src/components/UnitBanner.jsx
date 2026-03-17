import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { UnitNotes } from "@/components/UnitNotes";
import { UnitProgressIndicator } from "@/components/UnitProgressIndicator";

const colorClasses = {
  green: "from-primary to-[hsl(120,70%,35%)]",
  blue: "from-secondary to-[hsl(210,100%,45%)]",
  orange: "from-accent to-[hsl(20,100%,45%)]",
  purple: "from-premium to-[hsl(280,80%,50%)]"
};
export function UnitBanner({
  title,
  description,
  color,
  isActive = false,
  currentLessonId,
  unitId,
  completedLessons = 0,
  totalLessons = 0
}) {
  return 
      
        
          
            {title}
            {totalLessons > 0 && }
          
          {description}
        
        {/* Note icon and Continue on same line on all screen sizes to keep banner compact */}
        
          {unitId &&  0)} />}
          {isActive && currentLessonId && (
            
              
                
                Continue
              
            
          )}
        
      

      {/* Decorative elements */}
      
      
    ;
}



