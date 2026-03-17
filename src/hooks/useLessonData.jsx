/**
 * useLessonData – Hooks for fetching lesson questions, tracking partial lesson progress,
 * and managing save/clear operations for lesson continuation.
 * Supports auto-save so users can resume lessons from the exact point they left off.
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

[];
  correct_order?];
  hint?
  initial_code?
  expected_output?
  xp_reward
  order_index
}



export function useLessonData(lessonId| undefined) {
  return useQuery({
    queryKey"lesson-data", lessonId],
    queryFn()LessonData | null> => {
      if (!lessonId) return null;

      const { data, error} = await supabase
        .from("lessons")
        .select("id, title, unit_id")
        .eq("id", lessonId)
        .maybeSingle();

      if (lessonError) throw lessonError;
      if (!lesson) return null;

      const { data, error} = await supabase
        .from("questions")
        .select("*")
        .eq("lesson_id", lessonId)
        .order("order_index", { ascending});

      if (questionsError) throw questionsError;

      return {
        ...lesson,
        questionsquestions || []).map((q) => ({
          idid,
          typetype,
          instructioninstruction,
          codecode || undefined,
          answeranswer || undefined,
          optionsoptions [] | undefined,
          blocksblocks[] | undefined,
          correct_ordercorrect_order [] | undefined,
          hinthint || undefined,
          initial_codeinitial_code || undefined,
          expected_outputexpected_output || undefined,
          xp_rewardxp_reward,
          order_indexorder_index,
        })),
      };
    },
    enabled!lessonId,
  });
}

export function useLessonLanguageInfo(lessonId| undefined) {
  return useQuery({
    queryKey"lesson-language-info", lessonId],
    queryFn() => {
      if (!lessonId) return null;

      const { data, error} = await supabase
        .from("lessons")
        .select("unit_id")
        .eq("id", lessonId)
        .maybeSingle();

      if (lessonError) throw lessonError;
      if (!lesson) return null;

      const { data, error} = await supabase
        .from("units")
        .select("language_id")
        .eq("id", lesson.unit_id)
        .maybeSingle();

      if (unitError) throw unitError;
      if (!unit) return null;

      const { data, error} = await supabase
        .from("languages")
        .select("id, name, slug")
        .eq("id", unit.language_id)
        .maybeSingle();

      if (langError) throw langError;

      return language;
    },
    enabled!lessonId,
  });
}



export function usePartialLessonProgress(lessonId| undefined) {
  const { user } = useAuth();

  return useQuery({
    queryKey"partial-lesson-progress", user?.id, lessonId],
    queryFn()PartialLessonProgress | null> => {
      if (!user || !lessonId) return null;

      const { data, error } = await supabase
        .from("partial_lesson_progress")
        .select("*")
        .eq("user_id", user.id)
        .eq("lesson_id", lessonId)
        .maybeSingle();

      if (error && error.code !== "PGRST116") throw error;
      if (!data) return null;

      return {
        lesson_idlesson_id,
        current_question_indexcurrent_question_index,
        answered_questionsdata.answered_questions []) || [],
        xp_earnedxp_earned,
        correct_answerscorrect_answers,
      };
    },
    enabled!user && !!lessonId,
  });
}

export function useSavePartialProgress() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn(progress => {
      if (!user) throw new Error("Not authenticated");

      const { data} = await supabase
        .from("partial_lesson_progress")
        .select("id")
        .eq("user_id", user.id)
        .eq("lesson_id", progress.lesson_id)
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from("partial_lesson_progress")
          .update({
            current_question_indexcurrent_question_index,
            answered_questionsanswered_questions,
            xp_earnedxp_earned,
            correct_answerscorrect_answers,
            updated_atDate().toISOString(),
          })
          .eq("id", existing.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("partial_lesson_progress")
          .insert({
            user_idid,
            lesson_idlesson_id,
            current_question_indexcurrent_question_index,
            answered_questionsanswered_questions,
            xp_earnedxp_earned,
            correct_answerscorrect_answers,
          });

        if (error) throw error;
      }
    },
    onSuccess_, variables) => {
      queryClient.invalidateQueries({
        queryKey"partial-lesson-progress", user?.id, variables.lesson_id],
      });
    },
  });
}

export function useClearPartialProgress() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn(lessonId => {
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("partial_lesson_progress")
        .delete()
        .eq("user_id", user.id)
        .eq("lesson_id", lessonId);

      if (error) throw error;
    },
    onSuccess_, lessonId) => {
      queryClient.invalidateQueries({
        queryKey"partial-lesson-progress", user?.id, lessonId],
      });
    },
  });
}



