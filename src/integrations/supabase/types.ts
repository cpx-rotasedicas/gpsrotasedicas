export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      course_interests: {
        Row: {
          campaign: string
          consent_at: string
          created_at: string
          email: string
          id: string
          name: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          campaign?: string
          consent_at?: string
          created_at?: string
          email: string
          id?: string
          name: string
          phone: string
        }
        Update: {
          campaign?: string
          consent_at?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          availability: string | null
          avatar_url: string | null
          bike_category: string | null
          bike_model: string | null
          bio: string | null
          city: string | null
          created_at: string
          display_name: string | null
          experience_level: string | null
          id: string
          interests: string | null
          pace: string | null
          public_listing: boolean
          riding_style: string | null
          state: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          avatar_url?: string | null
          bike_category?: string | null
          bike_model?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          display_name?: string | null
          experience_level?: string | null
          id: string
          interests?: string | null
          pace?: string | null
          public_listing?: boolean
          riding_style?: string | null
          state?: string | null
          updated_at?: string
        }
        Update: {
          availability?: string | null
          avatar_url?: string | null
          bike_category?: string | null
          bike_model?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          display_name?: string | null
          experience_level?: string | null
          id?: string
          interests?: string | null
          pace?: string | null
          public_listing?: boolean
          riding_style?: string | null
          state?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      route_comments: {
        Row: {
          author_name: string
          content: string
          created_at: string
          id: string
          rating: number | null
          route_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          content: string
          created_at?: string
          id?: string
          rating?: number | null
          route_id: string
          user_id: string
        }
        Update: {
          author_name?: string
          content?: string
          created_at?: string
          id?: string
          rating?: number | null
          route_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "route_comments_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
        ]
      }
      route_companions: {
        Row: {
          avatar_path: string | null
          created_at: string
          id: string
          name: string
          phone: string | null
          route_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          created_at?: string
          id?: string
          name: string
          phone?: string | null
          route_id: string
        }
        Update: {
          avatar_path?: string | null
          created_at?: string
          id?: string
          name?: string
          phone?: string | null
          route_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "route_companions_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
        ]
      }
      routes: {
        Row: {
          author_name: string
          created_at: string
          description: string | null
          difficulty: string | null
          distance_km: number | null
          elevation_m: number | null
          gpx_path: string
          id: string
          image_path: string | null
          image2_path: string | null
          region: string | null
          slug: string
          title: string
          user_id: string | null
          vehicle: string
          video_path: string | null
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          author_name: string
          created_at?: string
          description?: string | null
          difficulty?: string | null
          distance_km?: number | null
          elevation_m?: number | null
          gpx_path: string
          id?: string
          image_path?: string | null
          image2_path?: string | null
          region?: string | null
          slug: string
          title: string
          user_id?: string | null
          vehicle?: string
          video_path?: string | null
          youtube_url?: string | null
        }
        Update: {
          author_name?: string
          created_at?: string
          description?: string | null
          difficulty?: string | null
          distance_km?: number | null
          elevation_m?: number | null
          gpx_path?: string
          id?: string
          image_path?: string | null
          image2_path?: string | null
          region?: string | null
          slug?: string
          title?: string
          user_id?: string | null
          vehicle?: string
          video_path?: string | null
          youtube_url?: string | null
        }
        Relationships: []
      }
      trip_checklist_progress: {
        Row: {
          checked: boolean
          item_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checked?: boolean
          item_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          checked?: boolean
          item_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trip_join_requests: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          message: string | null
          status: string
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          message?: string | null
          status?: string
          trip_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          message?: string | null
          status?: string
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_join_requests_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_participants: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          role: string
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          role?: string
          trip_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          role?: string
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_participants_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_stops: {
        Row: {
          created_at: string
          description: string | null
          id: string
          kind: string
          name: string
          position: number
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          kind?: string
          name: string
          position?: number
          trip_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          kind?: string
          name?: string
          position?: number
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_stops_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trips: {
        Row: {
          bike_recommendation: string | null
          created_at: string
          description: string | null
          destination: string
          distance_km: number | null
          end_date: string | null
          experience_level: string | null
          fuel_plan: string | null
          id: string
          is_demo: boolean
          lodging: string | null
          max_participants: number
          notes: string | null
          organizer_id: string | null
          organizer_name: string | null
          origin_city: string | null
          origin_state: string | null
          pace: string | null
          region: string | null
          regroup_points: string | null
          riding_style: string
          rules: string | null
          seed_participants: number
          slug: string | null
          start_date: string
          status: string
          terrain: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bike_recommendation?: string | null
          created_at?: string
          description?: string | null
          destination: string
          distance_km?: number | null
          end_date?: string | null
          experience_level?: string | null
          fuel_plan?: string | null
          id?: string
          is_demo?: boolean
          lodging?: string | null
          max_participants?: number
          notes?: string | null
          organizer_id?: string | null
          organizer_name?: string | null
          origin_city?: string | null
          origin_state?: string | null
          pace?: string | null
          region?: string | null
          regroup_points?: string | null
          riding_style?: string
          rules?: string | null
          seed_participants?: number
          slug?: string | null
          start_date: string
          status?: string
          terrain?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          bike_recommendation?: string | null
          created_at?: string
          description?: string | null
          destination?: string
          distance_km?: number | null
          end_date?: string | null
          experience_level?: string | null
          fuel_plan?: string | null
          id?: string
          is_demo?: boolean
          lodging?: string | null
          max_participants?: number
          notes?: string | null
          organizer_id?: string | null
          organizer_name?: string | null
          origin_city?: string | null
          origin_state?: string | null
          pace?: string | null
          region?: string | null
          regroup_points?: string | null
          riding_style?: string
          rules?: string | null
          seed_participants?: number
          slug?: string | null
          start_date?: string
          status?: string
          terrain?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_route_companion_names: {
        Args: { _route_id: string }
        Returns: {
          avatar_path: string
          id: string
          name: string
        }[]
      }
      get_route_companions_private: {
        Args: { _route_id: string }
        Returns: {
          avatar_path: string
          id: string
          name: string
          phone: string
        }[]
      }
      get_trip_participant_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          total: number
          trip_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_trip_member: {
        Args: { _trip_id: string; _user_id: string }
        Returns: boolean
      }
      register_course_interest: {
        Args: {
          _campaign: string
          _consent: boolean
          _email: string
          _name: string
          _phone: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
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
} as const
