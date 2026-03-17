import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { MobileHeader } from "./MobileHeader";
import { UserProgress } from "@/components/UserProgress";
import { NotificationManager } from "@/components/NotificationManager";
import { UsernamePrompt } from "@/components/UsernamePrompt";
import { ProductTour } from "@/components/ProductTour";
import { useLeagueNotifications } from "@/hooks/useLeagueNotifications";
import { useGlobalAchievementMonitor } from "@/hooks/useAchievements";

export function MainLayout() {
  // Subscribe to league change notifications
  useLeagueNotifications();
  // Monitor achievements for immediate real-time notifications across the entire app
  useGlobalAchievementMonitor();

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Desktop Only */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <MobileHeader />
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
        
        {/* Mobile Bottom Navigation */}
        <div className="md:hidden">
          <UserProgress />
        </div>
      </div>
      
      {/* Right Sidebar - Desktop Only */}
      <div className="hidden lg:block w-80 bg-white border-l">
        <div className="h-full overflow-y-auto">
          <NotificationManager />
        </div>
      </div>
      
      {/* Global Overlays */}
      <UsernamePrompt />
      <ProductTour />
    </div>
  );
}
