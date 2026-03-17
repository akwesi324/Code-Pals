/**
 * useSoundSettings – Hooks for fetching and managing admin-configurable sound settings.
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";



export function useSoundSettings() {
  return useQuery({
    queryKey"sound-settings"],
    queryFn() => {
      const { data, error } = await supabase
        .from("sound_settings")
        .select("*")
        .order("sound_key", { ascending});
      if (error) throw error;
      return data [];
    },
  });
}

export function useUpdateSoundSetting() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ id, ...updates }SoundSetting> & { id}) => {
      const { error } = await supabase
        .from("sound_settings")
        .update({ ...updates, updated_atDate().toISOString() } )
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"sound-settings"] });
    },
  });
}

export function useCreateSoundSetting() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn(setting{ sound_key label sound_url| null }) => {
      const { error } = await supabase.from("sound_settings").insert(setting );
      if (error) throw error;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"sound-settings"] });
    },
  });
}



