/**
 * Sidebar – Desktop navigation sidebar for the main app layout.
 * Contains primary navigation links, secondary links, and a logout button.
 * Uses the shared LogoutConfirmDialog for logout confirmation.
 */
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  BookOpen, Trophy, Target, ShoppingBag, User,
  Home, Code2, LogOut,
  Users, RotateCcw, Award, Settings, Globe, History, Gift
} from "lucide-react";
import { cn } from "@/lib/utils";
import mascot from "@/assets/mascot.png";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { LogoutConfirmDialog } from "@/components/LogoutConfirmDialog";

/** Primary navigation items shown at the top of the sidebar */
const navItems = [
  { icon}, label: "Learn", path: "/learn" },
  { icon}, label: "Leaderboard", path: "/leaderboard" },
  { icon}, label: "Quests", path: "/quests" },
  { icon}, label: "Shop", path: "/shop" },
  { icon}, label: "Profile", path: "/profile" },
];

/** Secondary navigation items shown below the divider */
const moreItems = [
  { icon}, label: "Languages", path: "/languages" },
  { icon}, label: "Social", path: "/social" },
  { icon}, label: "Referrals", path: "/referral" },
  { icon}, label: "Achievements", path: "/achievements" },
  { icon}, label: "Practice", path: "/practice" },
  { icon}, label: "League History", path: "/league-history" },
  { icon}, label: "Settings", path: "/settings" },
];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  /** Handles confirmed logout – signs out and redirects to landing page */
  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  return (
    
      {/* App Logo */}
      
        
          
        
        CodeBear
      

      {/* Navigation Links – Scrollable */}
      
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            
              
              {item.label}
            
          );
        })}
        
        
        
        {moreItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            
              
              {item.label}
            
          );
        })}
        
        
        
        {/* Logout button with confirmation */}
         setShowLogoutDialog(true)}
          className={cn(
            "flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 w-full text-left",
            "text-sidebar-foreground hover}-sidebar-accent hover)-destructive"
          )}
        >
          
          Log Out
        
      

      {/* Mascot Encouragement */}
      
        
          
          
            Keep going
            5 day streak 🔥
          
        
      

      {/* Logout Confirmation Dialog */}
      
    
  );
}




