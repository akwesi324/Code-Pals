/**
 * useLeague – Hooks and utilities for the tiered league system (Bronze, Silver, Gold, Diamond).
 * Provides real-time leaderboard subscriptions, league history, and helper functions
 * for league info, progression, and week-end countdowns.
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";





export const LEAGUES = [
  { nameBronze", keybronze", colortext-amber-600", bgColorbg-amber-100", minXp},
  { nameSilver", keysilver", colortext-slate-500", bgColorbg-slate-100", minXp},
  { nameGold", keygold", colortext-yellow-500", bgColorbg-yellow-100", minXp},
  { nameDiamond", keydiamond", colortext-cyan-500", bgColorbg-cyan-100", minXp},
];

export  "weekly" | "allTime";

export function useLeagueLeaderboard(league?, mode= "weekly") {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Set up realtime subscription
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel('leaderboard-changes')
      .on(
        'postgres_changes',
        {
          event*',
          schemapublic',
          tableprofiles',
        },
        () => {
          // Invalidate query to refetch leaderboard data
          queryClient.invalidateQueries({ queryKey"league-leaderboard", league, mode] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, league, mode, queryClient]);

  return useQuery({
    queryKey"league-leaderboard", league, mode],
    queryFn() => {
      let query = supabase
        .from("profiles")
        .select("id, user_id, display_name, username, avatar_url, xp, weekly_xp, streak_count, league")
        .order(mode === "weekly" ? "weekly_xp" xp", { ascending})
        .limit(50);

      if (league && mode === "weekly") {
        query = query.eq("league", league);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data [];
    },
    enabled!user,
  });
}

export function useLeagueHistory() {
  const { user } = useAuth();

  return useQuery({
    queryKey"league-history", user?.id],
    queryFn() => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("league_history")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending});

      if (error) throw error;
      return data [];
    },
    enabled!user,
  });
}

export function getLeagueInfo(league {
  return LEAGUES.find(l => l.key === league) || LEAGUES[0];
}

export function getNextLeague(currentLeague {
  const currentIndex = LEAGUES.findIndex(l => l.key === currentLeague);
  if (currentIndex  {
      const { error } = await supabase.rpc("process_weekly_leagues");
      if (error) throw error;
      return true;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"league-leaderboard"] });
      queryClient.invalidateQueries({ queryKey"profile"] });
      queryClient.invalidateQueries({ queryKey"league-history"] });
    },
  });
}



