export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

// s22_video_player
export type LicenseStatus = 'active' | 'expired' | 'suspended'

export interface S22VideoPlayer {
  id: string
  license_key: string
  validity: string
  status: LicenseStatus
  version: string
  layout: number
  site_url: string | null
  created_at: string
  updated_at: string
}

// membership
export type MembershipPlan = 'standard' | 'pro' | 'enterprise'

export interface Membership {
  id: string
  user_id: string
  license_id: string
  plan: MembershipPlan
  is_active: boolean
  created_at: string
  updated_at: string
}

// stripe_details
export type PaymentStatus = 'succeeded' | 'pending' | 'failed' | 'refunded'

export interface StripeDetail {
  id: string
  user_id: string | null
  license_id: string | null
  stripe_payment_id: string
  stripe_customer_id: string | null
  stripe_session_id: string | null
  amount_total: number
  currency: string
  payment_status: PaymentStatus
  payment_method: string | null
  receipt_url: string | null
  metadata: Json | null
  created_at: string
  updated_at: string
}

export interface S22GridData {
  id: string
  foring_id: string
  layout: number
  s_title: string
  s_cont: string | null
  name: string
  profession: string | null
  content: string | null
  style: string | null
  image_url: string | null
  video_url: string | null
  c_order: number
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          created_at: string
          full_name: string | null
          avatar_url: string | null
          role: 'superadmin' | 'user'
        }
        Insert: {
          id: string
          created_at?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'superadmin' | 'user'
        }
        Update: {
          id?: string
          created_at?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'superadmin' | 'user'
        }
      }
      s22_video_player: {
        Row: S22VideoPlayer
        Insert: Omit<S22VideoPlayer, 'id' | 'created_at' | 'updated_at'> & { id?: string }
        Update: Partial<Omit<S22VideoPlayer, 'id' | 'created_at' | 'updated_at'>>
      }
      s22_grid_data: {
        Row: S22GridData
        Insert: Omit<S22GridData, 'id' | 'created_at'> & { id?: string; created_at?: string }
        Update: Partial<Omit<S22GridData, 'id' | 'created_at'>>
      }
      membership: {
        Row: Membership
        Insert: Omit<Membership, 'id' | 'created_at' | 'updated_at'> & { id?: string }
        Update: Partial<Omit<Membership, 'id' | 'created_at' | 'updated_at'>>
      }
      stripe_details: {
        Row: StripeDetail
        Insert: Omit<StripeDetail, 'id' | 'created_at' | 'updated_at'> & { id?: string }
        Update: Partial<Omit<StripeDetail, 'id' | 'created_at' | 'updated_at'>>
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']

export type TablesInsert<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert']

export type TablesUpdate<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update']

export type Enums<T extends keyof Database['public']['Enums']> =
  Database['public']['Enums'][T]
