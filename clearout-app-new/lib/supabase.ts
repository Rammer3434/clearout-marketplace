/**
 * SUPABASE CLIENT
 * 
 * This file sets up the connection to your Supabase database.
 * Used throughout the app to interact with your backend.
 * 
 * AI Agents: This is the main database connection. 
 * Modify with caution - breaking this breaks everything!
 */

import { createClient } from '@supabase/supabase-js'

// Get these from your .env.local file
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper function to check if user is logged in
export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Helper function to get user profile
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  
  if (error) throw error
  return data
}
