import { cn } from "@/lib/utils";
import mascotImage from "@/assets/mascot.png";



const reactionMessages = {
  idle: "",
  correct: ["Great job 🎉", "Amazing 🌟", "You got it ✨", "Perfect 💪", "Brilliant 🚀"],
  incorrect: ["Don't give up 💪", "Try again 🌟", "You can do it ✨", "Keep going 🎯", "Almost there 🌈"],
  celebrate: ["Champion 🏆", "Superstar ⭐", "Incredible 🎊", "You're amazing 🎉"],
};

export function MascotReaction({ reaction, message }) {
  const getMessage = () => {
    if (message) return message;
    if (reaction === "idle") return "";
    const messages = reactionMessages[reaction];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const displayMessage = getMessage();

  return (
    
      
        
        
        {/* Reaction overlay effects */}
        {reaction === "correct" && (
          
        )}
        {reaction === "celebrate" && (
          
        )}
      
      
      {displayMessage && (
        
          {displayMessage}
          
          {/* Speech bubble tail */}
          
        
      )}
    
  );
}




