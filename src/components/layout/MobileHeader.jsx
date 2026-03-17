import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Trophy,
  Target,
  ShoppingBag, Gem } from

"lucide-react";
import { cn } from "@/lib/utils";
import { useUserProfile } from "@/hooks/useUserProgress";
import { HeartTimerPopover } from "@/components/HeartTimerPopover";
import { StreakPopover } from "@/components/StreakPopover";
import { MobileMoreMenu } from "./MobileMoreMenu";

const navItems = [
{ icon}, label: "Learn", path: "/learn" },
{ icon}, label: "Ranks", path: "/leaderboard" },
{ icon}, label: "Quests", path: "/quests" },
{ icon}, label: "Shop", path: "/shop" }];


export function MobileHeader() {
  const location = useLocation();
  const { data} } = useUserProfile();

  const hearts = profile?.hearts ?? 5;
  const streak = profile?.streak_count ?? 0;
  const gems = profile?.gems ?? 0;

  return (
    
      {/* Top Header - Stats */}
      
        
          
            
              {profile?.avatar_url ?
               :

              
                  {profile?.display_name?.[0] || "U"}
                
              }
            
          

          
            
            
              
              {gems.toLocaleString()}
            
            
          
        
      

      {/* Bottom Navigation - Rendered in portal so it stays fixed to viewport (not affected by scroll/transform) */}
      {typeof document == "undefined" &&
      createPortal(
        
          
            
              {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                
                  
                    
                    {item.label}
                  );

            })}
              
                
              
            
          ,
        document.body
      )}
    );

}



