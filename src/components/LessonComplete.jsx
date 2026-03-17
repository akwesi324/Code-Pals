import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Zap, Target, Star, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import mascot from "@/assets/mascot.png";
import confetti from "@/lib/confetti";



export function LessonComplete({
  xpEarned,
  totalQuestions,
  correctAnswers,
  onContinue,
}) {
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
  const isPerfect = accuracy === 100;
  // Stars from correct/total: 1 star = at least 1/3 correct, 2 stars = at least 2/3, 3 stars = all correct
  const starsEarned =
    totalQuestions === 0
      ? 0
      : correctAnswers === totalQuestions
        ? 3
        : correctAnswers >= (2 / 3) * totalQuestions
          ? 2
          : correctAnswers >= totalQuestions / 3
            ? 1
            };

  useEffect(() => {
    // Trigger confetti celebration
    confetti();
  }, []);

  return (
    
      {/* Performance) + star rating (percentage used to calculate stars out of 3) */}
      
        
          {totalQuestions > 0 ? `${accuracy}%` : "—"} · {starsEarned}/3 stars
        
        
          {[1, 2, 3].map((i) => (
            
          ))}
        
      

      {/* Celebration Header */}
      
        
          
          {isPerfect && (
            
              
            
          )}
        
        
          {isPerfect ? "Perfect" : "Lesson Complete"}
        
        
          {isPerfect
            ? "You nailed every question 🎉"
            : "Great job completing this lesson"}
        
      

      {/* Stats Cards */}
      
        {/* XP Earned */}
        
          
            
          
          
            XP Earned
            +{xpEarned} XP
          
          
        

        {/* Accuracy */}
        
          = 80 ? "bg-primary/20" ) >= 50 ? "bg-secondary/20" : "bg-destructive/20"
            )}
          >
            = 80 ? "text-primary" ) >= 50 ? "text-secondary" : "text-destructive"
              )}
            />
          
          
            Accuracy
            = 80 ? "text-primary" ) >= 50 ? "text-secondary" : "text-destructive"
              )}
            >
              {accuracy}%
            
          
          
            {correctAnswers}/{totalQuestions}
          
        

        {/* Trophy for Perfect Score */}
        {isPerfect && (
          
            
              
            
            
              Achievement Unlocked
              Perfect Lesson
            
          
        )}
      

      {/* Continue Button */}
      
        
          Continue
          
        
      
    
  );
}




