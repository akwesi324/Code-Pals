export 
  | string
  | number
  | boolean
  | null
  | { [key| undefined }
  | Json[]

export  {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient(URL, KEY)
  __InternalSupabase{
    PostgrestVersion14.1"
  }
  public{
    Tables{
      achievements{
        Row{
          created_at
          description
          icon
          id
          name
          requirement_type
          requirement_value
        }
        Insert{
          created_at?
          description
          icon
          id?
          name
          requirement_type
          requirement_value
        }
        Update{
          created_at?
          description?
          icon?
          id?
          name?
          requirement_type?
          requirement_value?
        }
        Relationships]
      }
      challenges{
        Row{
          challenged_id
          challenged_score| null
          challenger_id
          challenger_score| null
          completed_at| null
          created_at
          id
          lesson_id
          status
        }
        Insert{
          challenged_id
          challenged_score?| null
          challenger_id
          challenger_score?| null
          completed_at?| null
          created_at?
          id?
          lesson_id
          status?
        }
        Update{
          challenged_id?
          challenged_score?| null
          challenger_id?
          challenger_score?| null
          completed_at?| null
          created_at?
          id?
          lesson_id?
          status?
        }
        Relationships
          {
            foreignKeyNamechallenges_challenged_id_fkey"
            columns"challenged_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
          {
            foreignKeyNamechallenges_challenger_id_fkey"
            columns"challenger_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
        ]
      }
      daily_quests{
        Row{
          created_at
          description
          gem_reward
          id
          is_weekly
          quest_type
          target_value
          title
        }
        Insert{
          created_at?
          description
          gem_reward?
          id?
          is_weekly?
          quest_type
          target_value
          title
        }
        Update{
          created_at?
          description?
          gem_reward?
          id?
          is_weekly?
          quest_type?
          target_value?
          title?
        }
        Relationships]
      }
      languages{
        Row{
          created_at
          description| null
          icon
          id
          is_active
          name
          slug
          updated_at
        }
        Insert{
          created_at?
          description?| null
          icon?
          id?
          is_active?
          name
          slug
          updated_at?
        }
        Update{
          created_at?
          description?| null
          icon?
          id?
          is_active?
          name?
          slug?
          updated_at?
        }
        Relationships]
      }
      league_history{
        Row{
          action
          created_at
          from_league
          id
          rank_in_league
          to_league
          user_id
          week_ending
          weekly_xp
        }
        Insert{
          action
          created_at?
          from_league
          id?
          rank_in_league
          to_league
          user_id
          week_ending
          weekly_xp
        }
        Update{
          action?
          created_at?
          from_league?
          id?
          rank_in_league?
          to_league?
          user_id?
          week_ending?
          weekly_xp?
        }
        Relationships
          {
            foreignKeyNameleague_history_user_id_fkey"
            columns"user_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
        ]
      }
      league_thresholds{
        Row{
          created_at
          demotion_xp_threshold
          id
          league
          promotion_xp_threshold
          updated_at
        }
        Insert{
          created_at?
          demotion_xp_threshold?
          id?
          league
          promotion_xp_threshold?
          updated_at?
        }
        Update{
          created_at?
          demotion_xp_threshold?
          id?
          league?
          promotion_xp_threshold?
          updated_at?
        }
        Relationships]
      }
      lesson_progress{
        Row{
          accuracy
          completed
          completed_at| null
          created_at
          id
          lesson_id
          user_id
          xp_earned
        }
        Insert{
          accuracy?
          completed?
          completed_at?| null
          created_at?
          id?
          lesson_id
          user_id
          xp_earned?
        }
        Update{
          accuracy?
          completed?
          completed_at?| null
          created_at?
          id?
          lesson_id?
          user_id?
          xp_earned?
        }
        Relationships
          {
            foreignKeyNamelesson_progress_lesson_id_new_fkey"
            columns"lesson_id"]
            isOneToOne
            referencedRelationlessons"
            referencedColumns"id"]
          },
        ]
      }
      lessons{
        Row{
          created_at
          id
          is_active
          order_index
          title
          unit_id
          updated_at
        }
        Insert{
          created_at?
          id?
          is_active?
          order_index?
          title
          unit_id
          updated_at?
        }
        Update{
          created_at?
          id?
          is_active?
          order_index?
          title?
          unit_id?
          updated_at?
        }
        Relationships
          {
            foreignKeyNamelessons_unit_id_fkey"
            columns"unit_id"]
            isOneToOne
            referencedRelationunits"
            referencedColumns"id"]
          },
        ]
      }
      partial_lesson_progress{
        Row{
          answered_questions
          correct_answers
          created_at
          current_question_index
          id
          lesson_id
          updated_at
          user_id
          xp_earned
        }
        Insert{
          answered_questions?
          correct_answers?
          created_at?
          current_question_index?
          id?
          lesson_id
          updated_at?
          user_id
          xp_earned?
        }
        Update{
          answered_questions?
          correct_answers?
          created_at?
          current_question_index?
          id?
          lesson_id?
          updated_at?
          user_id?
          xp_earned?
        }
        Relationships
          {
            foreignKeyNamepartial_lesson_progress_lesson_id_fkey"
            columns"lesson_id"]
            isOneToOne
            referencedRelationlessons"
            referencedColumns"id"]
          },
        ]
      }
      profiles{
        Row{
          active_language_id| null
          avatar_url| null
          created_at
          daily_goal_minutes
          daily_xp
          display_name| null
          double_xp_until| null
          gems
          heart_regeneration_started_at| null
          hearts
          id
          last_daily_reset_at| null
          last_practice_date| null
          last_streak_freeze_used| null
          league
          onboarding_completed
          referral_code| null
          referred_by| null
          streak_count
          streak_freeze_count
          updated_at
          user_id
          username| null
          weekly_xp
          xp
        }
        Insert{
          active_language_id?| null
          avatar_url?| null
          created_at?
          daily_goal_minutes?
          daily_xp?
          display_name?| null
          double_xp_until?| null
          gems?
          heart_regeneration_started_at?| null
          hearts?
          id?
          last_daily_reset_at?| null
          last_practice_date?| null
          last_streak_freeze_used?| null
          league?
          onboarding_completed?
          referral_code?| null
          referred_by?| null
          streak_count?
          streak_freeze_count?
          updated_at?
          user_id
          username?| null
          weekly_xp?
          xp?
        }
        Update{
          active_language_id?| null
          avatar_url?| null
          created_at?
          daily_goal_minutes?
          daily_xp?
          display_name?| null
          double_xp_until?| null
          gems?
          heart_regeneration_started_at?| null
          hearts?
          id?
          last_daily_reset_at?| null
          last_practice_date?| null
          last_streak_freeze_used?| null
          league?
          onboarding_completed?
          referral_code?| null
          referred_by?| null
          streak_count?
          streak_freeze_count?
          updated_at?
          user_id?
          username?| null
          weekly_xp?
          xp?
        }
        Relationships
          {
            foreignKeyNameprofiles_active_language_id_fkey"
            columns"active_language_id"]
            isOneToOne
            referencedRelationlanguages"
            referencedColumns"id"]
          },
        ]
      }
      questions{
        Row{
          answer| null
          blocks| null
          code| null
          correct_order| null
          created_at
          expected_output| null
          hint| null
          id
          initial_code| null
          instruction
          lesson_id
          options| null
          order_index
          type
          updated_at
          xp_reward
        }
        Insert{
          answer?| null
          blocks?| null
          code?| null
          correct_order?| null
          created_at?
          expected_output?| null
          hint?| null
          id?
          initial_code?| null
          instruction
          lesson_id
          options?| null
          order_index?
          type
          updated_at?
          xp_reward?
        }
        Update{
          answer?| null
          blocks?| null
          code?| null
          correct_order?| null
          created_at?
          expected_output?| null
          hint?| null
          id?
          initial_code?| null
          instruction?
          lesson_id?
          options?| null
          order_index?
          type?
          updated_at?
          xp_reward?
        }
        Relationships
          {
            foreignKeyNamequestions_lesson_id_fkey"
            columns"lesson_id"]
            isOneToOne
            referencedRelationlessons"
            referencedColumns"id"]
          },
        ]
      }
      referrals{
        Row{
          created_at
          gems_awarded
          id
          referral_code
          referred_user_id
          referrer_id
        }
        Insert{
          created_at?
          gems_awarded?
          id?
          referral_code
          referred_user_id
          referrer_id
        }
        Update{
          created_at?
          gems_awarded?
          id?
          referral_code?
          referred_user_id?
          referrer_id?
        }
        Relationships
          {
            foreignKeyNamereferrals_referred_user_id_fkey"
            columns"referred_user_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
          {
            foreignKeyNamereferrals_referrer_id_fkey"
            columns"referrer_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
        ]
      }
      shop_items{
        Row{
          action_type
          color
          created_at
          currency
          description
          icon
          id
          is_active
          order_index
          price
          title
          updated_at
        }
        Insert{
          action_type?
          color?
          created_at?
          currency?
          description
          icon?
          id?
          is_active?
          order_index?
          price?
          title
          updated_at?
        }
        Update{
          action_type?
          color?
          created_at?
          currency?
          description?
          icon?
          id?
          is_active?
          order_index?
          price?
          title?
          updated_at?
        }
        Relationships]
      }
      sound_settings{
        Row{
          created_at
          id
          is_active
          label
          sound_key
          sound_url| null
          updated_at
        }
        Insert{
          created_at?
          id?
          is_active?
          label
          sound_key
          sound_url?| null
          updated_at?
        }
        Update{
          created_at?
          id?
          is_active?
          label?
          sound_key?
          sound_url?| null
          updated_at?
        }
        Relationships]
      }
      streak_history{
        Row{
          activity_date
          activity_type
          created_at
          id
          user_id
        }
        Insert{
          activity_date
          activity_type
          created_at?
          id?
          user_id
        }
        Update{
          activity_date?
          activity_type?
          created_at?
          id?
          user_id?
        }
        Relationships
          {
            foreignKeyNamestreak_history_user_id_fkey"
            columns"user_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
        ]
      }
      study_sessions{
        Row{
          created_at
          id
          language_id
          minutes
          study_date
          user_id
        }
        Insert{
          created_at?
          id?
          language_id
          minutes?
          study_date
          user_id
        }
        Update{
          created_at?
          id?
          language_id?
          minutes?
          study_date?
          user_id?
        }
        Relationships
          {
            foreignKeyNamestudy_sessions_language_id_fkey"
            columns"language_id"]
            isOneToOne
            referencedRelationlanguages"
            referencedColumns"id"]
          },
          {
            foreignKeyNamestudy_sessions_user_id_fkey"
            columns"user_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
        ]
      }
      unit_notes{
        Row{
          content
          created_at
          id
          order_index
          title
          unit_id
          updated_at
        }
        Insert{
          content
          created_at?
          id?
          order_index?
          title
          unit_id
          updated_at?
        }
        Update{
          content?
          created_at?
          id?
          order_index?
          title?
          unit_id?
          updated_at?
        }
        Relationships
          {
            foreignKeyNameunit_notes_unit_id_fkey"
            columns"unit_id"]
            isOneToOne
            referencedRelationunits"
            referencedColumns"id"]
          },
        ]
      }
      units{
        Row{
          color
          created_at
          description| null
          id
          is_active
          language_id
          order_index
          title
          updated_at
        }
        Insert{
          color?
          created_at?
          description?| null
          id?
          is_active?
          language_id
          order_index?
          title
          updated_at?
        }
        Update{
          color?
          created_at?
          description?| null
          id?
          is_active?
          language_id?
          order_index?
          title?
          updated_at?
        }
        Relationships
          {
            foreignKeyNameunits_language_id_fkey"
            columns"language_id"]
            isOneToOne
            referencedRelationlanguages"
            referencedColumns"id"]
          },
        ]
      }
      user_achievements{
        Row{
          achievement_id
          earned_at
          id
          user_id
        }
        Insert{
          achievement_id
          earned_at?
          id?
          user_id
        }
        Update{
          achievement_id?
          earned_at?
          id?
          user_id?
        }
        Relationships
          {
            foreignKeyNameuser_achievements_achievement_id_fkey"
            columns"achievement_id"]
            isOneToOne
            referencedRelationachievements"
            referencedColumns"id"]
          },
          {
            foreignKeyNameuser_achievements_user_id_fkey"
            columns"user_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
        ]
      }
      user_follows{
        Row{
          created_at
          follower_id
          following_id
          id
        }
        Insert{
          created_at?
          follower_id
          following_id
          id?
        }
        Update{
          created_at?
          follower_id?
          following_id?
          id?
        }
        Relationships
          {
            foreignKeyNameuser_follows_follower_id_fkey"
            columns"follower_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
          {
            foreignKeyNameuser_follows_following_id_fkey"
            columns"following_id"]
            isOneToOne
            referencedRelationprofiles"
            referencedColumns"user_id"]
          },
        ]
      }
      user_quest_progress{
        Row{
          claimed
          claimed_at| null
          completed
          completed_at| null
          created_at
          current_value
          id
          quest_date
          quest_id
          user_id
        }
        Insert{
          claimed?
          claimed_at?| null
          completed?
          completed_at?| null
          created_at?
          current_value?
          id?
          quest_date?
          quest_id
          user_id
        }
        Update{
          claimed?
          claimed_at?| null
          completed?
          completed_at?| null
          created_at?
          current_value?
          id?
          quest_date?
          quest_id?
          user_id?
        }
        Relationships
          {
            foreignKeyNameuser_quest_progress_quest_id_fkey"
            columns"quest_id"]
            isOneToOne
            referencedRelationdaily_quests"
            referencedColumns"id"]
          },
        ]
      }
      user_roles{
        Row{
          created_at
          id
          role"public"]["Enums"]["app_role"]
          user_id
        }
        Insert{
          created_at?
          id?
          role?"public"]["Enums"]["app_role"]
          user_id
        }
        Update{
          created_at?
          id?
          role?"public"]["Enums"]["app_role"]
          user_id?
        }
        Relationships]
      }
    }
    Views{
      [_ in never]
    }
    Functions{
      apply_referral_reward{
        Args{ p_new_user_id p_referral_code}
        Returns
      }
      check_and_reset_streaks{ Args Returns}
      has_role{
        Args{
          _role"public"]["Enums"]["app_role"]
          _user_id
        }
        Returns
      }
      process_weekly_leagues{ Args Returns}
      validate_referral_code{ Args{ code}; Returns}
    }
    Enums{
      app_roleadmin" | "moderator" | "user"
    }
    CompositeTypes{
      [_ in never]
    }
  }
}

 Omit

 DatabaseWithoutInternals[Extract]

export  DefaultSchemaTableNameOrOptions extends {
  schemaDatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      RowR
    }
    ? R
    
  extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        RowR
      }
      ? R
      
    

export  DefaultSchemaTableNameOrOptions extends {
  schemaDatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      InsertI
    }
    ? I
    
  extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        InsertI
      }
      ? I
      
    

export  DefaultSchemaTableNameOrOptions extends {
  schemaDatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      UpdateU
    }
    ? U
    
  extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        UpdateU
      }
      ? U
      
    

export  DefaultSchemaEnumNameOrOptions extends {
  schemaDatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    

export  PublicCompositeTypeNameOrOptions extends {
  schemaDatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    

export const Constants = {
  public{
    Enums{
      app_role"admin", "moderator", "user"],
    },
  },
} 



