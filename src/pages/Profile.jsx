import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile, useLessonProgress } from "@/hooks/useUserProgress";
import { Settings, LogOut, Flame, Zap, Trophy, Calendar, ChevronRight, Loader2, Gift, Copy, Check, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StreakFreezeIndicator } from "@/components/StreakFreezeIndicator";
import { StreakCalendar } from "@/components/StreakCalendar";
import { StudyStatsSection } from "@/components/StudyStatsSection";
import { LogoutConfirmDialog } from "@/components/LogoutConfirmDialog";
import { useToast } from "@/hooks/use-toast";
import mascot from "@/assets/mascot.png";

export default function Profile() {
  const { user, signOut } = useAuth();
  const { data: profile, isLoading } = useUserProfile();
  const { data: lessonProgress, isLoading: lessonLoading } = useLessonProgress();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [copiedReferral, setCopiedReferral] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  const copyReferralCode = async () => {
    if (profile?.referral_code) {
      try {
        await navigator.clipboard.writeText(profile.referral_code);
        setCopiedReferral(true);
        toast({
          title: "Referral code copied!",
          description: "Share this code with friends to earn rewards.",
        });
        setTimeout(() => setCopiedReferral(false), 2000);
      } catch (error) {
        toast({
          title: "Failed to copy",
          description: "Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  if (isLoading || lessonLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Your learning journey and achievements</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Link>
          </Button>
          <Button variant="outline" onClick={() => setShowLogoutDialog(true)}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-3xl">
              {profile?.avatar ? AVATARS.find(a => a.id === profile.avatar)?.emoji : "🐻"}
            </span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">
              {profile?.display_name || user?.email || "CodeBear"}
            </h2>
            <p className="text-blue-100 mb-4">Level {profile?.level || 1} Learner</p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5" />
                <span>{profile?.streak_count || 0} day streak</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                <span>{profile?.total_xp || 0} XP</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                <span>{profile?.achievements_count || 0} achievements</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <img src={mascot} alt="Mascot" className="w-24 h-24" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Streak Section */}
        <div className="bg-white rounded-xl border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              Learning Streak
            </h3>
            <StreakFreezeIndicator streakFreezes={profile?.streak_freeze_count || 0} />
          </div>
          
          <div className="text-center mb-4">
            <div className="text-4xl font-bold text-orange-500 mb-2">
              {profile?.streak_count || 0}
            </div>
            <p className="text-muted-foreground">day streak</p>
          </div>

          <StreakCalendar streakData={lessonProgress || []} />
        </div>

        {/* Study Stats */}
        <div className="bg-white rounded-xl border p-6">
          <h3 className="text-lg font-semibold mb-4">Study Statistics</h3>
          <StudyStatsSection userId={user?.id} />
        </div>
      </div>

      {/* Referral Section */}
      <div className="bg-white rounded-xl border p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Gift className="h-5 w-5 text-green-500" />
          Refer Friends
        </h3>
        <p className="text-muted-foreground mb-4">
          Invite friends to join CodeBear and earn rewards when they start learning!
        </p>
        
        <div className="flex items-center gap-4">
          <div className="flex-1 bg-gray-50 rounded-lg px-4 py-3 font-mono text-center">
            {profile?.referral_code || "LOADING..."}
          </div>
          <Button onClick={copyReferralCode} disabled={!profile?.referral_code}>
            {copiedReferral ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Button variant="outline" asChild className="h-16 justify-start">
          <Link to="/achievements">
            <Trophy className="h-5 w-5 mr-3" />
            <div className="text-left">
              <div className="font-semibold">View Achievements</div>
              <div className="text-sm text-muted-foreground">
                {profile?.achievements_count || 0} unlocked
              </div>
            </div>
            <ChevronRight className="h-4 w-4 ml-auto" />
          </Link>
        </Button>

        <Button variant="outline" asChild className="h-16 justify-start">
          <Link to="/league-history">
            <Calendar className="h-5 w-5 mr-3" />
            <div className="text-left">
              <div className="font-semibold">League History</div>
              <div className="text-sm text-muted-foreground">
                Track your progress
              </div>
            </div>
            <ChevronRight className="h-4 w-4 ml-auto" />
          </Link>
        </Button>
      </div>

      {/* Logout Dialog */}
      <LogoutConfirmDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogout}
      />
    </div>
  );
}
