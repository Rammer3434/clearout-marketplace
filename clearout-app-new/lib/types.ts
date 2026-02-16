/**
 * TYPE DEFINITIONS
 * 
 * These define the shape of your data throughout the app.
 * Helps catch errors and makes code easier to understand.
 * 
 * AI Agents: When adding new features, update these types first!
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>
      }
      listings: {
        Row: Listing
        Insert: Omit<Listing, 'id' | 'created_at' | 'updated_at' | 'view_count'>
        Update: Partial<Omit<Listing, 'id' | 'seller_id' | 'created_at'>>
      }
      messages: {
        Row: Message
        Insert: Omit<Message, 'id' | 'created_at' | 'read'>
        Update: Partial<Omit<Message, 'id' | 'created_at'>>
      }
      transactions: {
        Row: Transaction
        Insert: Omit<Transaction, 'id' | 'created_at'>
        Update: Partial<Omit<Transaction, 'id' | 'created_at'>>
      }
    }
  }
}

export interface Profile {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  verified: boolean
  student_verified: boolean
  location: 'surrey' | 'vancouver' | null
  sold_count: number
  created_at: string
  updated_at: string
}

export interface Listing {
  id: string
  seller_id: string
  title: string
  description: string
  price: number
  category: 'furniture' | 'electronics' | 'clothing' | 'books' | 'home' | 'sports' | 'other'
  condition: 'new' | 'like-new' | 'used' | 'well-used'
  location: 'surrey' | 'vancouver'
  meetup_preference: 'public' | 'private' | 'either'
  images: string[]
  featured: boolean
  featured_until: string | null
  status: 'active' | 'sold' | 'deleted'
  view_count: number
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  listing_id: string
  sender_id: string
  receiver_id: string
  content: string
  read: boolean
  created_at: string
}

export interface Transaction {
  id: string
  listing_id: string
  seller_id: string
  buyer_id: string | null
  amount: number
  fee_type: 'transaction' | 'featured_boost'
  stripe_payment_id: string | null
  status: 'pending' | 'completed' | 'refunded'
  created_at: string
}

// Helper type for listings with seller info
export interface ListingWithSeller extends Listing {
  seller: Profile
}
