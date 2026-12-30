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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admins: {
        Row: {
          user_id: string
        }
        ComputedFields: never
        Insert: {
          user_id: string
        }
        Update: {
          user_id?: string
        }
        Relationships: []
      }
      auth_challenges: {
        Row: {
          created_at: string
          ip: string | null
          server_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ip?: string | null
          server_id: string
        }
        Update: {
          created_at?: string
          ip?: string | null
          server_id?: string
        }
        Relationships: []
      }
      friendships: {
        Row: {
          a: string
          b: string
          created_at: string
          requested_by: string
          status: string
        }
        ComputedFields: never
        Insert: {
          a: string
          b: string
          created_at?: string
          requested_by: string
          status: string
        }
        Update: {
          a?: string
          b?: string
          created_at?: string
          requested_by?: string
          status?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          created_at: string
          id: number
          read_at: string | null
          recipient: string
          sender: string
          text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          read_at?: string | null
          recipient: string
          sender: string
          text: string
        }
        Update: {
          created_at?: string
          id?: number
          read_at?: string | null
          recipient?: string
          sender?: string
          text?: string
        }
        Relationships: []
      }
      movement_model: {
        Row: {
          count: number
          move: string
          pattern: string
          players: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          count: number
          move: string
          pattern: string
          players: number
          updated_at?: string
        }
        Update: {
          count?: number
          move?: string
          pattern?: string
          players?: number
          updated_at?: string
        }
        Relationships: []
      }
      movement_model_meta: {
        Row: {
          contributors: number
          generated_at: string | null
          id: number
          total_samples: number
          version: number
        }
        ComputedFields: never
        Insert: {
          contributors?: number
          generated_at?: string | null
          id?: number
          total_samples?: number
          version?: number
        }
        Update: {
          contributors?: number
          generated_at?: string | null
          id?: number
          total_samples?: number
          version?: number
        }
        Relationships: []
      }
      players: {
        Row: {
          created_at: string
          last_seen: string
          name: string
          public_key: string | null
          share_server: boolean
          uuid: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          last_seen?: string
          name: string
          public_key?: string | null
          share_server?: boolean
          uuid: string
        }
        Update: {
          created_at?: string
          last_seen?: string
          name?: string
          public_key?: string | null
          share_server?: boolean
          uuid?: string
        }
        Relationships: []
      }
      presence: {
        Row: {
          mc_version: string | null
          server_address: string | null
          status: string
          updated_at: string
          uuid: string
        }
        ComputedFields: never
        Insert: {
          mc_version?: string | null
          server_address?: string | null
          status: string
          updated_at?: string
          uuid: string
        }
        Update: {
          mc_version?: string | null
          server_address?: string | null
          status?: string
          updated_at?: string
          uuid?: string
        }
        Relationships: []
      }
      releases: {
        Row: {
          channel: string
          created_at: string
          downloads: number
          external_url: string | null
          file_name: string | null
          file_path: string | null
          id: string
          mandatory: boolean
          notes: string | null
          published: boolean
          published_at: string | null
          sha256: string | null
          size: number | null
          version: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          downloads?: number
          external_url?: string | null
          file_name?: string | null
          file_path?: string | null
          id?: string
          mandatory?: boolean
          notes?: string | null
          published?: boolean
          published_at?: string | null
          sha256?: string | null
          size?: number | null
          version: string
        }
        Update: {
          channel?: string
          created_at?: string
          downloads?: number
          external_url?: string | null
          file_name?: string | null
          file_path?: string | null
          id?: string
          mandatory?: boolean
          notes?: string | null
          published?: boolean
          published_at?: string | null
          sha256?: string | null
          size?: number | null
          version?: string
        }
        Relationships: []
      }
      training_uploads: {
        Row: {
          id: number
          install_id: string
          mc_version: string | null
          received_at: string
          samples: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: number
          install_id: string
          mc_version?: string | null
          received_at?: string
          samples: NonNullable<Json>
        }
        Update: {
          id?: number
          install_id?: string
          mc_version?: string | null
          received_at?: string
          samples?: NonNullable<Json>
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_admin: { Args: Record<PropertyKey, never>; Returns: undefined }
      has_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      rebuild_movement_model: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      record_release_download: {
        Args: { release_id: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
