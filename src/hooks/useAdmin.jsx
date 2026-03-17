/**
 * useAdmin – Admin hooks for CRUD operations on languages, units, lessons, questions, and notes.
 * Includes both create and update mutations for all admin-managed entities.
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

// ─── Type Definitions ───













// ─── Admin Role Check ───

/** Checks if the current user h role */
export function useIsAdmin() {
  const { user } = useAuth();
  return useQuery({
    queryKey"is-admin", user?.id],
    queryFn() => {
      if (!user) return false;
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (error) return false;
      return !!data;
    },
    enabled!user,
  });
}

// ─── Users ───

/** Fetches all user profiles for admin user management */
export function useAdminUsers() {
  return useQuery({
    queryKey"admin-users"],
    queryFn() => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending});
      if (error) throw error;
      return data [];
    },
    refetchOnWindowFocus,
    staleTime* 1000,
  });
}

/** Updates a user's profile data */
export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ userId, updates }{ userId updatesAdminUser> }) => {
      const { data, error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("user_id", userId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess) => {
      queryClient.invalidateQueries({ queryKey"admin-users"] });
    },
  });
}

// ─── Languages ───

/** Fetches all languages (including inactive) for admin management */
export function useLanguages() {
  return useQuery({
    queryKey"languages"],
    queryFn() => {
      const { data, error } = await supabase
        .from("languages")
        .select("*")
        .order("created_at", { ascending});
      if (error) throw error;
      return data [];
    },
  });
}

/** Creates a new programming language */
export function useCreateLanguage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn(languageLanguage, "id" | "created_at">) => {
      const { data, error } = await supabase.from("languages").insert(language).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess) => { queryClient.invalidateQueries({ queryKey"languages"] }); },
  });
}

/** Updates an existing language's details */
export function useUpdateLanguage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ id, ...updates }Language> & { id}) => {
      const { data, error } = await supabase
        .from("languages")
        .update({ ...updates, updated_atDate().toISOString() })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess) => { queryClient.invalidateQueries({ queryKey"languages"] }); },
  });
}

// ─── Units ───

/** Fetches units for a specific language */
export function useUnits(languageId? {
  return useQuery({
    queryKey"units", languageId],
    queryFn() => {
      let query = supabase.from("units").select("*").order("order_index", { ascending});
      if (languageId) query = query.eq("language_id", languageId);
      const { data, error } = await query;
      if (error) throw error;
      return data [];
    },
  });
}

/** Creates a new unit within a language */
export function useCreateUnit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn(unitUnit, "id" | "created_at">) => {
      const { data, error } = await supabase.from("units").insert(unit).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess) => { queryClient.invalidateQueries({ queryKey"units"] }); },
  });
}

/** Updates an existing unit's details */
export function useUpdateUnit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ id, ...updates }Unit> & { id}) => {
      const { data, error } = await supabase
        .from("units")
        .update({ ...updates, updated_atDate().toISOString() })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess) => { queryClient.invalidateQueries({ queryKey"units"] }); },
  });
}

/** Deletes a unit and cascades to its lessons, questions, and notes */
export function useDeleteUnit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ unitId, languageId }{ unitId languageId}) => {
      const { data} = await supabase.from("lessons").select("id").eq("unit_id", unitId);
      if (lessons && lessons.length > 0) {
        for (const lesson of lessons) {
          await supabase.from("questions").delete().eq("lesson_id", lesson.id);
        }
        await supabase.from("lessons").delete().eq("unit_id", unitId);
      }
      await supabase.from("unit_notes").delete().eq("unit_id", unitId);
      const { error } = await supabase.from("units").delete().eq("id", unitId);
      if (error) throw error;
      return languageId;
    },
    onSuccesslanguageId) => {
      queryClient.invalidateQueries({ queryKey"units", languageId] });
      queryClient.invalidateQueries({ queryKey"lessons"] });
      queryClient.invalidateQueries({ queryKey"questions"] });
      queryClient.invalidateQueries({ queryKey"unit-notes"] });
    },
  });
}

// ─── Lessons ───

/** Fetches lessons for a specific unit */
export function useLessons(unitId? {
  return useQuery({
    queryKey"lessons", unitId],
    queryFn() => {
      let query = supabase.from("lessons").select("*").order("order_index", { ascending});
      if (unitId) query = query.eq("unit_id", unitId);
      const { data, error } = await query;
      if (error) throw error;
      return data [];
    },
    enabled!unitId,
  });
}

/** Creates a new lesson within a unit */
export function useCreateLesson() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn(lessonLesson, "id" | "created_at">) => {
      const { data, error } = await supabase.from("lessons").insert(lesson).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess) => { queryClient.invalidateQueries({ queryKey"lessons"] }); },
  });
}

/** Updates an existing lesson */
export function useUpdateLesson() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ id, unitId, ...updates }Lesson> & { id unitId}) => {
      const { data, error } = await supabase
        .from("lessons")
        .update({ ...updates, updated_atDate().toISOString() })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return { data, unitId };
    },
    onSuccessresult) => { queryClient.invalidateQueries({ queryKey"lessons", result.unitId] }); },
  });
}

/** Deletes a lesson */
export function useDeleteLesson() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ lessonId, unitId }{ lessonId unitId}) => {
      const { error } = await supabase.from("lessons").delete().eq("id", lessonId);
      if (error) throw error;
      return unitId;
    },
    onSuccessunitId) => { queryClient.invalidateQueries({ queryKey"lessons", unitId] }); },
  });
}

// ─── Questions ───

/** Fetches questions for a specific lesson */
export function useQuestions(lessonId? {
  return useQuery({
    queryKey"questions", lessonId],
    queryFn() => {
      if (!lessonId) return [];
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .eq("lesson_id", lessonId)
        .order("order_index", { ascending});
      if (error) throw error;
      return data [];
    },
    enabled!lessonId,
  });
}

/** Creates a new question within a lesson */
export function useCreateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn(questionQuestion, "id">) => {
      const insertData = {
        lesson_idlesson_id,
        typetype,
        instructioninstruction,
        codecode,
        answeranswer,
        optionsoptions  ,
        blocksblocks  ,
        correct_ordercorrect_order  ,
        initial_codeinitial_code,
        expected_outputexpected_output,
        hinthint,
        order_indexorder_index,
        xp_rewardxp_reward,
      };
      const { data, error } = await supabase.from("questions").insert(insertData ).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess_, variables) => {
      queryClient.invalidateQueries({ queryKey"questions", variables.lesson_id] });
    },
  });
}

/** Updates an existing question */
export function useUpdateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ id, lessonId, ...updates }Question> & { id lessonId}) => {
      const { data, error } = await supabase
        .from("questions")
        .update({ ...updates, updated_atDate().toISOString() } )
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return { data, lessonId };
    },
    onSuccessresult) => { queryClient.invalidateQueries({ queryKey"questions", result.lessonId] }); },
  });
}

/** Deletes a question */
export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ questionId, lessonId }{ questionId lessonId}) => {
      const { error } = await supabase.from("questions").delete().eq("id", questionId);
      if (error) throw error;
      return lessonId;
    },
    onSuccesslessonId) => { queryClient.invalidateQueries({ queryKey"questions", lessonId] }); },
  });
}

// ─── Unit Notes ───

/** Fetches notes for a specific unit */
export function useUnitNotes(unitId? {
  return useQuery({
    queryKey"unit-notes", unitId],
    queryFn() => {
      if (!unitId) return [];
      const { data, error } = await supabase
        .from("unit_notes")
        .select("*")
        .eq("unit_id", unitId)
        .order("order_index", { ascending});
      if (error) throw error;
      return data [];
    },
    enabled!unitId,
  });
}

/** Creates a new unit note */
export function useCreateUnitNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn(noteUnitNote, "id" | "created_at">) => {
      const { data, error } = await supabase.from("unit_notes").insert(note).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess_, variables) => {
      queryClient.invalidateQueries({ queryKey"unit-notes", variables.unit_id] });
    },
  });
}

/** Updates an existing unit note */
export function useUpdateUnitNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ id, unitId, ...updates }UnitNote> & { id unitId}) => {
      const { data, error } = await supabase
        .from("unit_notes")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return { data, unitId };
    },
    onSuccessresult) => {
      queryClient.invalidateQueries({ queryKey"unit-notes", result.unitId] });
    },
  });
}

/** Deletes a unit note */
export function useDeleteUnitNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn({ noteId, unitId }{ noteId unitId}) => {
      const { error } = await supabase.from("unit_notes").delete().eq("id", noteId);
      if (error) throw error;
      return unitId;
    },
    onSuccessunitId) => {
      queryClient.invalidateQueries({ queryKey"unit-notes", unitId] });
    },
  });
}



