import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, User, Bell, Shield, Palette, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useUserProfile, useUpdateProfile } from "@/hooks/useUserProgress";
import { AVATARS, AVATAR_CATEGORIES } from "@/data/avatars";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data, isLoading } = useUserProfile();
  const updateProfile = useUpdateProfile();
  
  const [displayName, setDisplayName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [avatarCategory, setAvatarCategory] = useState("all");
  const [initialized, setInitialized] = useState(false);
  const [notifications, setNotifications] = useState({
    streakReminders: true,
    challengeAlerts: true,
    achievementAlerts: true,
    leagueUpdates: true,
  });

  // Initialize form data when user data loads
  if (data && !initialized) {
    setDisplayName(data.display_name || "");
    setSelectedAvatar(data.avatar || null);
    setNotifications({
      streakReminders: data.notification_streak_reminders !== false,
      challengeAlerts: data.notification_challenge_alerts !== false,
      achievementAlerts: data.notification_achievement_alerts !== false,
      leagueUpdates: data.notification_league_updates !== false,
    });
    setInitialized(true);
  }

  const handleSaveProfile = async () => {
    try {
      await updateProfile.mutateAsync({
        display_name: displayName,
        avatar: selectedAvatar,
      });
      toast({
        title: "Profile updated",
        description: "Your profile has been successfully updated.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSaveNotifications = async () => {
    try {
      await updateProfile.mutateAsync({
        notification_streak_reminders: notifications.streakReminders,
        notification_challenge_alerts: notifications.challengeAlerts,
        notification_achievement_alerts: notifications.achievementAlerts,
        notification_league_updates: notifications.leagueUpdates,
      });
      toast({
        title: "Notifications updated",
        description: "Your notification preferences have been saved.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update notifications. Please try again.",
        variant: "destructive",
      });
    }
  };

  const filteredAvatars = avatarCategory === "all" 
    ? AVATARS 
    : AVATARS.filter(avatar => avatar.category === avatarCategory);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your profile and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="privacy" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Privacy
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Appearance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Enter your display name"
                className="mt-1"
              />
            </div>

            <div>
              <Label>Avatar</Label>
              <div className="mt-4 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {AVATAR_CATEGORIES.map((category) => (
                    <Button
                      key={category.value}
                      variant={avatarCategory === category.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setAvatarCategory(category.value)}
                    >
                      {category.label}
                    </Button>
                  ))}
                </div>

                <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
                  {filteredAvatars.map((avatar) => (
                    <button
                      key={avatar.id}
                      onClick={() => setSelectedAvatar(avatar.id)}
                      className={cn(
                        "w-12 h-12 rounded-lg border-2 transition-all hover:scale-110",
                        selectedAvatar === avatar.id
                          ? "border-primary ring-2 ring-primary/20"
                          : "border-border"
                      )}
                    >
                      <span className="text-2xl">{avatar.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button onClick={handleSaveProfile} disabled={updateProfile.isPending}>
              {updateProfile.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Check className="mr-2 h-4 w-4" />
              )}
              Save Profile
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Streak Reminders</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified to maintain your learning streak
                </p>
              </div>
              <Switch
                checked={notifications.streakReminders}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, streakReminders: checked }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Challenge Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Notifications about new challenges and updates
                </p>
              </div>
              <Switch
                checked={notifications.challengeAlerts}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, challengeAlerts: checked }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Achievement Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Celebrate when you unlock new achievements
                </p>
              </div>
              <Switch
                checked={notifications.achievementAlerts}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, achievementAlerts: checked }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>League Updates</Label>
                <p className="text-sm text-muted-foreground">
                  Updates about your league position and rankings
                </p>
              </div>
              <Switch
                checked={notifications.leagueUpdates}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, leagueUpdates: checked }))
                }
              />
            </div>

            <Button onClick={handleSaveNotifications} disabled={updateProfile.isPending}>
              {updateProfile.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Check className="mr-2 h-4 w-4" />
              )}
              Save Notifications
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <div className="text-center py-8">
            <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Privacy Settings</h3>
            <p className="text-muted-foreground">
              Privacy settings will be available in a future update.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <div className="text-center py-8">
            <Palette className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Appearance Settings</h3>
            <p className="text-muted-foreground">
              Theme and appearance settings will be available in a future update.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
