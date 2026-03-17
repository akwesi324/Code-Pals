import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";





export function useFollowers() {
  const { user } = useAuth();
  
  return useQuery({
    queryKey"followers", user?.id],
    queryFn() => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("user_follows")
        .select("*, followeruser_follows_follower_id_fkey(id, display_name, username, avatar_url, xp, streak_count, league)")
        .eq("following_id", user.id);
      
      if (error) throw error;
      return data || [];
    },
    enabled!user,
  });
}

export function useFollowing() {
  const { user } = useAuth();
  
  return useQuery({
    queryKey"following", user?.id],
    queryFn() => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("user_follows")
        .select("*, followinguser_follows_following_id_fkey(id, user_id, display_name, username, avatar_url, xp, streak_count, league)")
        .eq("follower_id", user.id);
      
      if (error) throw error;
      return data || [];
    },
    enabled!user,
  });
}

export function useFollowUser() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn(followingUserId => {
      if (!user) throw new Error("Not authenticated");
      
      const { error } = await supabase
        .from("user_follows")
        .insert({ follower_idid, following_id});
      
      if (error) throw error;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"following"] });
      queryClient.invalidateQueries({ queryKey"all-users"] });
    },
  });
}

export function useUnfollowUser() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn(followingUserId => {
      if (!user) throw new Error("Not authenticated");
      
      const { error } = await supabase
        .from("user_follows")
        .delete()
        .eq("follower_id", user.id)
        .eq("following_id", followingUserId);
      
      if (error) throw error;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"following"] });
      queryClient.invalidateQueries({ queryKey"all-users"] });
    },
  });
}

export function useAllUsers() {
  const { user } = useAuth();
  
  return useQuery({
    queryKey"all-users", user?.id],
    queryFn() => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("profiles")
        .select("id, user_id, display_name, username, avatar_url, xp, streak_count, league")
        .neq("user_id", user.id)
        .order("xp", { ascending});
      
      if (error) throw error;
      return data || [];
    },
    enabled!user,
  });
}

export function useChallenges() {
  const { user } = useAuth();
  
  return useQuery({
    queryKey"challenges", user?.id],
    queryFn() => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("challenges")
        .select("*")
        .or(`challenger_id.eq.${user.id},challenged_id.eq.${user.id}`)
        .order("created_at", { ascending});
      
      if (error) throw error;
      return data || [];
    },
    enabled!user,
  });
}

export function useCreateChallenge() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn({ challengedId, lessonId }{ challengedId lessonId}) => {
      if (!user) throw new Error("Not authenticated");
      
      const { error } = await supabase
        .from("challenges")
        .insert({
          challenger_idid,
          challenged_id,
          lesson_id,
        });
      
      if (error) throw error;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"challenges"] });
    },
  });
}

export function useUpdateChallengeScore() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn({ challengeId, score, isChallenger }{ challengeId score isChallenger}) => {
      if (!user) throw new Error("Not authenticated");
      
      const updateData = isChallenger 
        ? { challenger_score}
        { challenged_score, statuscompleted", completed_atDate().toISOString() };
      
      const { error } = await supabase
        .from("challenges")
        .update(updateData)
        .eq("id", challengeId);
      
      if (error) throw error;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"challenges"] });
    },
  });
}



