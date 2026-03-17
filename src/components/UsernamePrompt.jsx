import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUpdateProfile, useUserProfile } from "@/hooks/useUserProgress";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2, User } from "lucide-react";
import { toast } from "sonner";
import mascot from "@/assets/mascot.png";

export function UsernamePrompt() {
  const { user } = useAuth();
  const { data: profile, isLoading} } = useUserProfile();
  const updateProfile = useUpdateProfile();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  // Show prompt only if user exists, profile loaded, and username is not set
  const shouldShow = user && profileLoading && profile && profile.username;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (username.trim()) {
      toast.error("Please enter a username");
      return;
    }

    if (username.length 
       e.preventDefault()}>
        
          
            
          
          Welcome to CodeBear
          
            Set your username to personalize your learning experience and appear on leaderboards.
          
        
        
        
          
            Username
            
              
               setUsername(e.target.value)}
                className="pl-10 h-12"
                required
                minLength={3}
                maxLength={20}
              />
            
            
              3-20 characters, letters, numbers, and underscores only
            
          

          
            {loading ? (
              
            ) : (
              "Set Username"
            )}
          
        
      
    
  );
}




