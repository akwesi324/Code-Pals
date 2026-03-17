export 
  | string
  | number
  | boolean
  | null
  | { [key: string]} | undefined }
  | Json[]

export  {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          created_at: string
          description: string
          icon: string
          id: string
          name: string
          requirement_type: string
          requirement_value}
        }
        Insert: {
          created_at?: string
          description: string
          icon: string
          id?: string
          name: string
          requirement_type: string
          requirement_value}
        }
        Update: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          name?: string
          requirement_type?: string
          requirement_value?}
        }
        Relationships: []
      }
      challenges: {
        Row: {
          challenged_id: string
          challenged_score: number | null
          challenger_id: string
          challenger_score: number | null
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: number
          status}
        }
        Insert: {
          challenged_id: string
          challenged_score?: number | null
          challenger_id: string
          challenger_score?: number | null
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: number
          status?}
        }
        Update: {
          challenged_id?: string
          challenged_score?: number | null
          challenger_id?: string
          challenger_score?: number | null
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: number
          status?}
        }
        Relationships: [
          {
            foreignKeyName: "challenges_challenged_id_fkey"
            columns: ["challenged_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "challenges_challenger_id_fkey"
            columns: ["challenger_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      daily_quests: {
        Row: {
          created_at: string
          description: string
          gem_reward: number
          id: string
          is_weekly: boolean
          quest_type: string
          target_value: number
          title}
        }
        Insert: {
          created_at?: string
          description: string
          gem_reward?: number
          id?: string
          is_weekly?: boolean
          quest_type: string
          target_value: number
          title}
        }
        Update: {
          created_at?: string
          description?: string
          gem_reward?: number
          id?: string
          is_weekly?: boolean
          quest_type?: string
          target_value?: number
          title?}
        }
        Relationships: []
      }
      languages: {
        Row: {
          created_at: string
          description: string | null
          icon: string
          id: string
          is_active: boolean
          name: string
          slug: string
          updated_at}
        }
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          slug: string
          updated_at?}
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          updated_at?}
        }
        Relationships: []
      }
      league_history: {
        Row: {
          action: string
          created_at: string
          from_league: string
          id: string
          rank_in_league: number
          to_league: string
          user_id: string
          week_ending: string
          weekly_xp}
        }
        Insert: {
          action: string
          created_at?: string
          from_league: string
          id?: string
          rank_in_league: number
          to_league: string
          user_id: string
          week_ending: string
          weekly_xp}
        }
        Update: {
          action?: string
          created_at?: string
          from_league?: string
          id?: string
          rank_in_league?: number
          to_league?: string
          user_id?: string
          week_ending?: string
          weekly_xp?}
        }
        Relationships: [
          {
            foreignKeyName: "league_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      league_thresholds: {
        Row: {
          created_at: string
          demotion_xp_threshold: number
          id: string
          league: string
          promotion_xp_threshold: number
          updated_at}
        }
        Insert: {
          created_at?: string
          demotion_xp_threshold?: number
          id?: string
          league: string
          promotion_xp_threshold?: number
          updated_at?}
        }
        Update: {
          created_at?: string
          demotion_xp_threshold?: number
          id?: string
          league?: string
          promotion_xp_threshold?: number
          updated_at?}
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          accuracy: number
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          user_id: string
          xp_earned}
        }
        Insert: {
          accuracy?: number
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          user_id: string
          xp_earned?}
        }
        Update: {
          accuracy?: number
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
          xp_earned?}
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_new_fkey"
            columns: ["lesson_id"]
            isOneToOne}
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          order_index: number
          title: string
          unit_id: string
          updated_at}
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          order_index?: number
          title: string
          unit_id: string
          updated_at?}
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          order_index?: number
          title?: string
          unit_id?: string
          updated_at?}
        }
        Relationships: [
          {
            foreignKeyName: "lessons_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne}
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      partial_lesson_progress: {
        Row: {
          answered_questions: Json
          correct_answers: number
          created_at: string
          current_question_index: number
          id: string
          lesson_id: string
          updated_at: string
          user_id: string
          xp_earned}
        }
        Insert: {
          answered_questions?: Json
          correct_answers?: number
          created_at?: string
          current_question_index?: number
          id?: string
          lesson_id: string
          updated_at?: string
          user_id: string
          xp_earned?}
        }
        Update: {
          answered_questions?: Json
          correct_answers?: number
          created_at?: string
          current_question_index?: number
          id?: string
          lesson_id?: string
          updated_at?: string
          user_id?: string
          xp_earned?}
        }
        Relationships: [
          {
            foreignKeyName: "partial_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne}
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active_language_id: string | null
          avatar_url: string | null
          created_at: string
          daily_goal_minutes: number
          daily_xp: number
          display_name: string | null
          double_xp_until: string | null
          gems: number
          heart_regeneration_started_at: string | null
          hearts: number
          id: string
          last_daily_reset_at: string | null
          last_practice_date: string | null
          last_streak_freeze_used: string | null
          league: string
          onboarding_completed: boolean
          referral_code: string | null
          referred_by: string | null
          streak_count: number
          streak_freeze_count: number
          updated_at: string
          user_id: string
          username: string | null
          weekly_xp: number
          xp}
        }
        Insert: {
          active_language_id?: string | null
          avatar_url?: string | null
          created_at?: string
          daily_goal_minutes?: number
          daily_xp?: number
          display_name?: string | null
          double_xp_until?: string | null
          gems?: number
          heart_regeneration_started_at?: string | null
          hearts?: number
          id?: string
          last_daily_reset_at?: string | null
          last_practice_date?: string | null
          last_streak_freeze_used?: string | null
          league?: string
          onboarding_completed?: boolean
          referral_code?: string | null
          referred_by?: string | null
          streak_count?: number
          streak_freeze_count?: number
          updated_at?: string
          user_id: string
          username?: string | null
          weekly_xp?: number
          xp?}
        }
        Update: {
          active_language_id?: string | null
          avatar_url?: string | null
          created_at?: string
          daily_goal_minutes?: number
          daily_xp?: number
          display_name?: string | null
          double_xp_until?: string | null
          gems?: number
          heart_regeneration_started_at?: string | null
          hearts?: number
          id?: string
          last_daily_reset_at?: string | null
          last_practice_date?: string | null
          last_streak_freeze_used?: string | null
          league?: string
          onboarding_completed?: boolean
          referral_code?: string | null
          referred_by?: string | null
          streak_count?: number
          streak_freeze_count?: number
          updated_at?: string
          user_id?: string
          username?: string | null
          weekly_xp?: number
          xp?}
        }
        Relationships: [
          {
            foreignKeyName: "profiles_active_language_id_fkey"
            columns: ["active_language_id"]
            isOneToOne}
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          answer: string | null
          blocks: Json | null
          code: string | null
          correct_order: Json | null
          created_at: string
          expected_output: string | null
          hint: string | null
          id: string
          initial_code: string | null
          instruction: string
          lesson_id: string
          options: Json | null
          order_index: number
          type: string
          updated_at: string
          xp_reward}
        }
        Insert: {
          answer?: string | null
          blocks?: Json | null
          code?: string | null
          correct_order?: Json | null
          created_at?: string
          expected_output?: string | null
          hint?: string | null
          id?: string
          initial_code?: string | null
          instruction: string
          lesson_id: string
          options?: Json | null
          order_index?: number
          type: string
          updated_at?: string
          xp_reward?}
        }
        Update: {
          answer?: string | null
          blocks?: Json | null
          code?: string | null
          correct_order?: Json | null
          created_at?: string
          expected_output?: string | null
          hint?: string | null
          id?: string
          initial_code?: string | null
          instruction?: string
          lesson_id?: string
          options?: Json | null
          order_index?: number
          type?: string
          updated_at?: string
          xp_reward?}
        }
        Relationships: [
          {
            foreignKeyName: "questions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne}
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          created_at: string
          gems_awarded: number
          id: string
          referral_code: string
          referred_user_id: string
          referrer_id}
        }
        Insert: {
          created_at?: string
          gems_awarded?: number
          id?: string
          referral_code: string
          referred_user_id: string
          referrer_id}
        }
        Update: {
          created_at?: string
          gems_awarded?: number
          id?: string
          referral_code?: string
          referred_user_id?: string
          referrer_id?}
        }
        Relationships: [
          {
            foreignKeyName: "referrals_referred_user_id_fkey"
            columns: ["referred_user_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      shop_items: {
        Row: {
          action_type: string
          color: string
          created_at: string
          currency: string
          description: string
          icon: string
          id: string
          is_active: boolean
          order_index: number
          price: number
          title: string
          updated_at}
        }
        Insert: {
          action_type?: string
          color?: string
          created_at?: string
          currency?: string
          description: string
          icon?: string
          id?: string
          is_active?: boolean
          order_index?: number
          price?: number
          title: string
          updated_at?}
        }
        Update: {
          action_type?: string
          color?: string
          created_at?: string
          currency?: string
          description?: string
          icon?: string
          id?: string
          is_active?: boolean
          order_index?: number
          price?: number
          title?: string
          updated_at?}
        }
        Relationships: []
      }
      sound_settings: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          label: string
          sound_key: string
          sound_url: string | null
          updated_at}
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          sound_key: string
          sound_url?: string | null
          updated_at?}
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          sound_key?: string
          sound_url?: string | null
          updated_at?}
        }
        Relationships: []
      }
      streak_history: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          id: string
          user_id}
        }
        Insert: {
          activity_date: string
          activity_type: string
          created_at?: string
          id?: string
          user_id}
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          id?: string
          user_id?}
        }
        Relationships: [
          {
            foreignKeyName: "streak_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      study_sessions: {
        Row: {
          created_at: string
          id: string
          language_id: string
          minutes: number
          study_date: string
          user_id}
        }
        Insert: {
          created_at?: string
          id?: string
          language_id: string
          minutes?: number
          study_date: string
          user_id}
        }
        Update: {
          created_at?: string
          id?: string
          language_id?: string
          minutes?: number
          study_date?: string
          user_id?}
        }
        Relationships: [
          {
            foreignKeyName: "study_sessions_language_id_fkey"
            columns: ["language_id"]
            isOneToOne}
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "study_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      unit_notes: {
        Row: {
          content: string
          created_at: string
          id: string
          order_index: number
          title: string
          unit_id: string
          updated_at}
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          order_index?: number
          title: string
          unit_id: string
          updated_at?}
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          order_index?: number
          title?: string
          unit_id?: string
          updated_at?}
        }
        Relationships: [
          {
            foreignKeyName: "unit_notes_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne}
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      units: {
        Row: {
          color: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          language_id: string
          order_index: number
          title: string
          updated_at}
        }
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          language_id: string
          order_index?: number
          title: string
          updated_at?}
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          language_id?: string
          order_index?: number
          title?: string
          updated_at?}
        }
        Relationships: [
          {
            foreignKeyName: "units_language_id_fkey"
            columns: ["language_id"]
            isOneToOne}
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_id: string
          earned_at: string
          id: string
          user_id}
        }
        Insert: {
          achievement_id: string
          earned_at?: string
          id?: string
          user_id}
        }
        Update: {
          achievement_id?: string
          earned_at?: string
          id?: string
          user_id?}
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne}
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id}
        }
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?}
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?}
        }
        Relationships: [
          {
            foreignKeyName: "user_follows_follower_id_fkey"
            columns: ["follower_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "user_follows_following_id_fkey"
            columns: ["following_id"]
            isOneToOne}
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_quest_progress: {
        Row: {
          claimed: boolean
          claimed_at: string | null
          completed: boolean
          completed_at: string | null
          created_at: string
          current_value: number
          id: string
          quest_date: string
          quest_id: string
          user_id}
        }
        Insert: {
          claimed?: boolean
          claimed_at?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          current_value?: number
          id?: string
          quest_date?: string
          quest_id: string
          user_id}
        }
        Update: {
          claimed?: boolean
          claimed_at?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          current_value?: number
          id?: string
          quest_date?: string
          quest_id?: string
          user_id?}
        }
        Relationships: [
          {
            foreignKeyName: "user_quest_progress_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne}
            referencedRelation: "daily_quests"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id}
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id}
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?}
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]}
    }
    Functions: {
      apply_referral_reward: {
        Args: { p_new_user_id: string; p_referral_code} }
        Returns: boolean
      }
      check_and_reset_streaks: { Args: never; Returns} }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id}
        }
        Returns: boolean
      }
      process_weekly_leagues: { Args: never; Returns} }
      validate_referral_code: { Args: { code} }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]}
    }
  }
}

 Omit

 DatabaseWithoutInternals[Extract]

 = DefaultSchemaTableNameOrOptions extends {
  schema} DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row} R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row} R
      }
      ? R
      : never
    : never

 = DefaultSchemaTableNameOrOptions extends {
  schema} DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert} I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert} I
      }
      ? I
      : never
    : never

 = DefaultSchemaTableNameOrOptions extends {
  schema} DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update} U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update} U
      }
      ? U
      : never
    : never

 = DefaultSchemaEnumNameOrOptions extends {
  schema} DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

 = PublicCompositeTypeNameOrOptions extends {
  schema} DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} 




