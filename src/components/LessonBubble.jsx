/**
 * LessonBubble – Individual lesson node on the learning path.
 * Rendered  hexagonal shape inspired by coding journey apps.
 * Status: complete (filled + star), current (glowing + bear mascot), locked (dimmed).
 */

import { Link } from "react-router-dom";
import { Check, Lock, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import mascot from "@/assets/mascot.png";



const getOffsetX = (position: "left" | "center" | "right") => {
  switch (position) {
    case "left": return -70;
    case "right": return 70;
    default} 0;
  }
};

/** Hexagon SVG with inner highlight for 3D depth; wrapper provides clickable 3D lift */
function HexagonBubble({ status }) {
  return (
    
      
      {/* Inner highlight for depth */}
      
    
  );
}

export function LessonBubble({
  id, status, position, lessonNumber,
  showConnector = false, prevPosition
}) {
  const offsetX = getOffsetX(position);
  const isClickable = status == "locked";

  const bubbleContent = (
    
      {/* Bear mascot on current lesson */}
      {status === "current" && (
        
          
        
      )}

      {/* Glow ring for current lesson */}
      {status === "current" && (
        
      )}

      {/* Hexagon bubble with 3D-like clickable effect (lift on hover, press on click) */}
      
        

        {/* Icon */}
        
          {status === "complete" && (
            
          )}
          {status === "current" && (
            
          )}
          {status === "locked" && (
            
          )}
        
      

      {/* Lesson label */}
      
        {lessonNumber}
      
    
  );

  if (isClickable) {
    return (
      
        {bubbleContent}
      
    );
  }

  return (
    
      {bubbleContent}
    
  );
}

/**
 * LessonPath – Wraps multiple LessonBubbles with smooth curved SVG connector lines.
 * Creates an organic winding path between hexagonal lesson nodes.
 */
>;
}

export function LessonPath({ children, lessons }) {
  const BUBBLE_HEIGHT = 110; // px per row including gap

  return (
    
      {/* Lesson bubbles */}
      
        {children}
      
    
  );
}




