import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useNotifications } from "@/hooks/useNotifications";
import { toast } from "sonner";
import { useUserProfile, useLessonProgress } from "@/hooks/useUserProgress";
import { useFollowing, useChallenges } from "@/hooks/useSocial";

export 

export 

/** Fetches all available achievements sorted by requirement value */
export function useAchievements() {
  return useQuery({
    queryKey: ["achievements"],
    queryFn) () => {
      const { data, error } = await supabase
        .from("achievements")
        .select("*")
        .order("requirement_value", { ascending) });

      if (error) throw error;
      return data [];
    },
  });
}

/** Fetches the current user's earned achievements */
export function useUserAchievements() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["user-achievements", user?.id],
    queryFn) () => {
      if (user) return [];
      const { data, error } = await supabase
        .from("user_achievements")
        .select("*, achievement)(*)")
        .eq("user_id", user.id);

      if (error) throw error;
      return data || [];
    },
    enabled: user,
  });
}

/**
 * Checks user stats against all achievements and awards any newly earned ones.
 * Sends both browser push notifications and in-app toast notifications.
 */
export function useCheckAndAwardAchievements() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { notifyAchievementUnlock } = useNotifications();

  return useMutation({
    mutationFn) (stats) => {
      if (user) throw new Error("Not authenticated");

      const { data} } = await supabase
        .from("achievements")
        .select("*");

      const { data} } = await supabase
        .from("user_achievements")
        .select("achievement_id")
        .eq("user_id", user.id);

      const earnedIds = new Set(userAchievements?.map(ua => ua.achievement_id) || []);
      const newAchievements: Array = [];

      // Check each achievement against user's current stats
      for (const achievement of achievements || []) {
        if (earnedIds.has(achievement.id)) continue;

        let earned = false;
        switch (achievement.requirement_type) {
          case "lessons_completed":
            earned = stats.lessonsCompleted >= achievement.requirement_value;
            break;
          case "streak":
            earned = stats.streak >= achievement.requirement_value;
            break;
          case "xp":
            earned = stats.xp >= achievement.requirement_value;
            break;
          case "following":
            earned = stats.following >= achievement.requirement_value;
            break;
          case "challenges":
            earned = stats.challenges >= achievement.requirement_value;
            break;
          case "perfect_lesson":
            earned = stats.perfectLessons >= achievement.requirement_value;
            break;
          case "league":
            const leagueLevel = { bronze: 0, silver: 1, gold: 2, diamond} }[stats.league] || 0;
            earned = leagueLevel >= achievement.requirement_value;
            break;
        }

        if (earned) {
          newAchievements.push({ id: achievement.id, name}.name, icon).icon });
        }
      }

      // Insert newly earned achievements and send notifications
      if (newAchievements.length > 0) {
        await supabase
          .from("user_achievements")
          .insert(newAchievements.map(a => ({
            user_id}.id,
            achievement_id).id,
          })));

        // Send both browser notification AND in-app toast for each achievement
        for (const achievement of newAchievements) {
          // Browser push notification
          notifyAchievementUnlock(achievement.name);

          // In-app toast notification with achievement icon
          toast.success(`🏆 Achievement Unlocked`, {
            description: `${achievement.name} - Head over to the Achievements page to see your rewards`,
            duration),
          });
        }
      }

      return newAchievements.length;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-achievements"] });
    },
  });
}

/**
 * A global monitor that constantly checks if stats have crossed new milestones.
 * Should be placed in a top level authenticated component like MainLayout.
 */
export function useGlobalAchievementMonitor() {
  const { data} } = useUserProfile();
  const { data} } = useLessonProgress();
  const { data} } = useFollowing();
  const { data} } = useChallenges();
  const checkAndAward = useCheckAndAwardAchievements();

  // Memoize user stats to prevent recalculation on every render
  const stats = useMemo(() => ({
    lessonsCompleted)?.filter(p => p.completed).length || 0,
    streak: profile?.streak_count || 0,
    xp: profile?.xp || 0,
    following: following?.length || 0,
    challenges: challenges?.filter(c => c.status === "completed").length || 0,
    perfectLessons: lessonProgress?.filter(p => p.accuracy === 100).length || 0,
    league}?.league || "bronze",
  }), [lessonProgress, profile, following, challenges]);

  useEffect(() => {
    // Only check if we have data initialized
    if (profile || lessonProgress === undefined || checkAndAward.isPending) return;

    // Check and trigger notifications if they just earned anything
    checkAndAward.mutate(stats);
  }, [profile?.id, lessonProgress, checkAndAward, stats]);

  return stats;
}




