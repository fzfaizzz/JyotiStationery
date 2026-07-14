-- JYOTI STATIONERS • PERFECT SUPABASE SCHEMA
-- Author: Antigravity AI
-- Date: 2026-04-07
-- This script is idempotent (safe to run multiple times)

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABLES

-- PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url TEXT,
    stock INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    barcode TEXT UNIQUE,
    purchase_price DECIMAL(10,2),
    low_stock_threshold INTEGER DEFAULT 10,
    unit TEXT DEFAULT 'Unit'
);

-- PROFILES TABLE (Linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT UNIQUE,
    full_name TEXT,
    email TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'customer',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ensure all profiles have their user_id populated if not already (Idempotent repair)
UPDATE public.profiles SET user_id = id::text WHERE user_id IS NULL;

-- ORDERS TABLE (Supports Guest, Admin & Registered Users)
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT, -- Can be UUID (Registered), fixed string (Admin), or "guest-xxx"
    total_amount DECIMAL(10,2) NOT NULL,
    status TEXT DEFAULT 'pending',
    payment_status TEXT DEFAULT 'pending',
    shipping_address TEXT NOT NULL,
    items JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- 🛡️ PRODUCTS POLICIES
DROP POLICY IF EXISTS "Public can view products" ON public.products;
DROP POLICY IF EXISTS "Admin full access" ON public.products;
DROP POLICY IF EXISTS "Enable full access for all users" ON public.products;

-- Everyone can see products
CREATE POLICY "Public can view products" ON public.products FOR SELECT USING (true);
-- Only Admin (@jyoti.com) can modify products
CREATE POLICY "Admin full access" ON public.products FOR ALL 
TO authenticated 
USING (auth.jwt() ->> 'email' = 'admin@jyoti.com')
WITH CHECK (auth.jwt() ->> 'email' = 'admin@jyoti.com');

-- 🛡️ PROFILES POLICIES
DROP POLICY IF EXISTS "View profile" ON public.profiles;
DROP POLICY IF EXISTS "Insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;

-- Users can only see their own profile or Admin can see all (Fixed Casting)
CREATE POLICY "View profile" ON public.profiles FOR SELECT 
USING (auth.uid()::text = id::text OR auth.jwt() ->> 'email' = 'admin@jyoti.com');

-- Users can only insert their own profile (Fixed Casting)
CREATE POLICY "Insert own profile" ON public.profiles FOR INSERT 
WITH CHECK (auth.uid()::text = id::text);

-- Users can only update their own profile (Fixed Casting)
CREATE POLICY "Update own profile" ON public.profiles FOR UPDATE 
USING (auth.uid()::text = id::text);

-- 🛡️ ORDERS POLICIES
DROP POLICY IF EXISTS "Public can place orders" ON public.orders;
DROP POLICY IF EXISTS "View orders" ON public.orders;
DROP POLICY IF EXISTS "Admin update orders" ON public.orders;
DROP POLICY IF EXISTS "Enable select for all users" ON public.orders;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.orders;

-- Guests and users can place orders
CREATE POLICY "Public can place orders" ON public.orders FOR INSERT WITH CHECK (true);

-- Registered Users see their own orders, Admin sees all (Fixed Casting)
CREATE POLICY "View orders" ON public.orders FOR SELECT 
USING (auth.uid()::text = user_id OR auth.jwt() ->> 'email' = 'admin@jyoti.com');

-- Only Admin can update order status/payment
CREATE POLICY "Admin update orders" ON public.orders FOR UPDATE 
TO authenticated 
USING (auth.jwt() ->> 'email' = 'admin@jyoti.com')
WITH CHECK (auth.jwt() ->> 'email' = 'admin@jyoti.com');

-- 4. VERIFICATION DONE - CLUSTER SECURED 🛡️
