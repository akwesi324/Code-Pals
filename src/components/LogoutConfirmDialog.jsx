/**
 * LogoutConfirmDialog – Reusable logout confirmation dialog component.
 * Shows an AlertDialog asking the user to confirm before logging out.
 * Used across Sidebar, MobileMoreMenu, Profile, and Admin pages.
 */
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";



export function LogoutConfirmDialog({ open, onOpenChange, onConfirm }) {
  return (
    
      
        
          Confirm Logout
          
            Are you sure you want to log out? Your progress will be saved, but you'll need to log in again to continue learning.
          
        
        
          Cancel
          
            Log Out
          
        
      
    
  );
}




