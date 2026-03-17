import { useMemo } from "react";
import { Trophy, Star, Flame, BookOpen, Users, Loader2, Target } from "lucide-react";
import { useAchievements, useUserAchievements, useGlobalAchievementMonitor } from "@/hooks/useAchievements";
import { Progress } from "@/components/ui/progress";
import { AchievementCard } from "@/components/AchievementCard";
import { AchievementCategory } from "@/components/AchievementCategory";

const achievementCategories = [
  {
    title: "Learning",
    icon: BookOpen,
    types: ["lessons_completed", "perfect_lesson"],
    classNames: {
      icon: "text-primary",
      earned: {
        bg: "bg-card shadow-sm hover:elevated",
        border: "border-border",
        iconBg: "bg-primary/20",
        iconText: "text-primary",
      },
    },
  },
  {
    title: "Streaks",
    icon: Flame,
    types: ["streak"],
    classNames: {
      icon: "text-accent",
      earned: {
        bg: "bg-card shadow-sm hover:elevated",
        border: "border-border",
        iconBg: "bg-accent/20",
        iconText: "text-accent",
      },
    },
  },
  {
    title: "Experience & Leagues",
    icon: Star,
    types: ["xp", "league"],
    classNames: {
      icon: "text-yellow-600",
      earned: {
        bg: "bg-card shadow-sm hover:elevated",
        border: "border-border",
        iconBg: "bg-yellow-100",
        iconText: "text-yellow-600",
      },
    },
  },
  {
    title: "Social",
    icon: Users,
    types: ["following", "challenges"],
    classNames: {
      icon: "text-secondary",
      earned: {
        bg: "bg-card shadow-sm hover:elevated",
        border: "border-border",
        iconBg: "bg-secondary/20",
        iconText: "text-secondary",
      },
    },
  },
];

export default function Achievements() {
  const { data: achievements, isLoading: achievementsLoading } = useAchievements();
  const { data: userAchievements, isLoading: userAchievementsLoading } = useUserAchievements();
  const stats = useGlobalAchievementMonitor();

  const earnedIds = useMemo(() => new Set(userAchievements?.map(ua => ua.achievement_id) || []), [userAchievements]);

  const getProgress = (achievement) => {
    const current = stats?.[achievement.type] || 0;
    const target = achievement.target_value || 1;
    const percent = Math.min((current / target) * 100, 100);
    return { percent, current, target };
  };

  const isLoading = achievementsLoading || userAchievementsLoading;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Trophy className="h-8 w-8 text-yellow-500" />
          Achievements
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Track your progress and unlock achievements as you learn to code
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white rounded-xl border p-6 text-center">
          <div className="text-3xl font-bold text-yellow-500 mb-2">
            {userAchievements?.length || 0}
          </div>
          <p className="text-muted-foreground">Achievements Earned</p>
        </div>
        
        <div className="bg-white rounded-xl border p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {achievements?.length || 0}
          </div>
          <p className="text-muted-foreground">Total Available</p>
        </div>
        
        <div className="bg-white rounded-xl border p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {Math.round((userAchievements?.length || 0) / (achievements?.length || 1) * 100)}%
          </div>
          <p className="text-muted-foreground">Completion Rate</p>
        </div>
        
        <div className="bg-white rounded-xl border p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {userAchievements?.filter(ua => ua.achievement?.rarity === "legendary").length || 0}
          </div>
          <p className="text-muted-foreground">Legendary</p>
        </div>
      </div>

      {/* Achievement Categories */}
      <div className="space-y-12">
        {achievementCategories.map((category) => {
          const categoryAchievements = achievements?.filter(a => 
            category.types.includes(a.type)
          ) || [];

          if (categoryAchievements.length === 0) return null;

          return (
            <AchievementCategory
              key={category.title}
              category={category}
              achievements={categoryAchievements}
              earnedIds={earnedIds}
              getProgress={getProgress}
            />
          );
        })}
      </div>

      {/* Empty State */}
      {achievements?.length === 0 && (
        <div className="text-center py-12">
          <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No achievements available</h3>
          <p className="text-muted-foreground">
            Start learning to unlock achievements!
          </p>
        </div>
      )}
    </div>
  );
}
