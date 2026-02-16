-- CLEAROUT MARKETPLACE DATABASE SETUP
-- Run this in Supabase SQL Editor to create all tables

-- ==============================================
-- PROFILES TABLE (User Information)
-- ==============================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  verified BOOLEAN DEFAULT FALSE,
  student_verified BOOLEAN DEFAULT FALSE,
  location TEXT CHECK (location IN ('surrey', 'vancouver')),
  sold_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies: Users can read all profiles but only update their own
CREATE POLICY "Profiles are viewable by everyone" 
  ON profiles FOR SELECT 
  USING (true);

CREATE POLICY "Users can update own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id);

-- ==============================================
-- LISTINGS TABLE (Marketplace Items)
-- ==============================================
CREATE TABLE listings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  seller_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL CHECK (char_length(title) <= 60),
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price > 0 AND price <= 500),
  category TEXT NOT NULL CHECK (category IN ('furniture', 'electronics', 'clothing', 'books', 'home', 'sports', 'other')),
  condition TEXT NOT NULL CHECK (condition IN ('new', 'like-new', 'used', 'well-used')),
  location TEXT NOT NULL CHECK (location IN ('surrey', 'vancouver')),
  meetup_preference TEXT NOT NULL CHECK (meetup_preference IN ('public', 'private', 'either')),
  images TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT FALSE,
  featured_until TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'sold', 'deleted')),
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Listings are viewable by everyone" 
  ON listings FOR SELECT 
  USING (status = 'active');

CREATE POLICY "Users can create listings" 
  ON listings FOR INSERT 
  WITH CHECK (auth.uid() = seller_id);

CREATE POLICY "Users can update own listings" 
  ON listings FOR UPDATE 
  USING (auth.uid() = seller_id);

CREATE POLICY "Users can delete own listings" 
  ON listings FOR DELETE 
  USING (auth.uid() = seller_id);

-- ==============================================
-- MESSAGES TABLE (Buyer-Seller Communication)
-- ==============================================
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  listing_id UUID REFERENCES listings(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policies: Users can only see messages they sent or received
CREATE POLICY "Users can view own messages" 
  ON messages FOR SELECT 
  USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send messages" 
  ON messages FOR INSERT 
  WITH CHECK (auth.uid() = sender_id);

-- ==============================================
-- TRANSACTIONS TABLE (Revenue Tracking)
-- ==============================================
CREATE TABLE transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  listing_id UUID REFERENCES listings(id) ON DELETE CASCADE NOT NULL,
  seller_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  buyer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  fee_type TEXT NOT NULL CHECK (fee_type IN ('transaction', 'featured_boost')),
  stripe_payment_id TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'refunded')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Policies: Users can view their own transactions
CREATE POLICY "Users can view own transactions" 
  ON transactions FOR SELECT 
  USING (auth.uid() = seller_id OR auth.uid() = buyer_id);

-- ==============================================
-- FUNCTIONS & TRIGGERS
-- ==============================================

-- Function to update 'updated_at' timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for profiles
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger for listings
CREATE TRIGGER update_listings_updated_at BEFORE UPDATE ON listings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================
-- INDEXES for Performance
-- ==============================================
CREATE INDEX idx_listings_seller ON listings(seller_id);
CREATE INDEX idx_listings_status ON listings(status);
CREATE INDEX idx_listings_location ON listings(location);
CREATE INDEX idx_listings_category ON listings(category);
CREATE INDEX idx_listings_created_at ON listings(created_at DESC);
CREATE INDEX idx_messages_listing ON messages(listing_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);

-- ==============================================
-- SAMPLE DATA (Optional - for testing)
-- ==============================================
-- Uncomment below to add sample listings after creating a user

/*
-- First create a test user in Supabase Auth, then run:
INSERT INTO listings (seller_id, title, description, price, category, condition, location, meetup_preference)
VALUES 
  ('YOUR-USER-ID-HERE', 'Modern White Desk', 'Clean IKEA desk, barely used. Perfect for home office.', 85.00, 'furniture', 'like-new', 'surrey', 'public'),
  ('YOUR-USER-ID-HERE', 'Sony Headphones', 'WH-1000XM4, excellent condition with case.', 120.00, 'electronics', 'like-new', 'vancouver', 'either');
*/

-- ==============================================
-- DONE! 🎉
-- ==============================================
-- Your database is ready!
-- Next steps:
-- 1. Copy your Supabase URL and anon key
-- 2. Add them to .env.local in your Next.js app
-- 3. Run: npm install && npm run dev
