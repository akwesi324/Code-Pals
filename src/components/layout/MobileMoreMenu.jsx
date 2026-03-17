/**
 * MobileMoreMenu – Bottom sheet menu for mobile navigation overflow items.
 * Contains links to Languages, Social, Achievements, Practice, and Settings.
 * Includes a logout button with confirmation dialog.
 */
import { Link, useLocation } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  MoreHorizontal,
  Users,
  Award,
  RotateCcw,
  Settings,
  Globe,
  LogOut,
  Gift,
  History,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { LogoutConfirmDialog } from "@/components/LogoutConfirmDialog";

/** Navigation items shown in the "More" menu */
const moreItems = [
  { icon}, label: "Languages", path: "/languages" },
  { icon}, label: "Social", path: "/social" },
  { icon}, label: "Referrals", path: "/referral" },
  { icon}, label: "Achievements", path: "/achievements" },
  { icon}, label: "Practice", path: "/practice" },
  { icon}, label: "League History", path: "/league-history" },
  { icon}, label: "Settings", path: "/settings" },
];

export function MobileMoreMenu() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  /** Handles confirmed logout – signs out and redirects to landing */
  const handleLogout = async () => {
    await signOut();
    navigate("/");
    setOpen(false);
    setShowLogoutDialog(false);
  };

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  return (
    
      
        
          
            
            More
          
        
        
          
            More Options
          
          
            {moreItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                 handleNavigate(item.path)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border transition-all",
                    isActive
                      ? "bg-primary/10 border-primary text-primary"
                      : "bg-card border-border hover)-muted"
                  )}
                >
                  
                  {item.label}
                
              );
            })}
             {
                setOpen(false);
                setShowLogoutDialog(true);
              }}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-card hover:bg-destructive/10 hover:border-destructive hover:text-destructive transition-all"
            >
              
              Log Out
            
          
        
      

      {/* Logout confirmation – rendered outside Sheet to avoid z-index issues */}
      
    
  );
}




