-- Supabase SQL Schema for BSM Engineering & Construction
-- Run this script in the Supabase SQL Editor (https://app.supabase.com)

-- 1. Contacts Table
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    company TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Quotes / RFQ Requests Table
CREATE TABLE IF NOT EXISTS public.quotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service_type TEXT NOT NULL,
    industry TEXT,
    workers_needed TEXT,
    project_duration TEXT,
    project_location TEXT,
    start_date TEXT,
    scope_description TEXT NOT NULL,
    file_urls TEXT[] DEFAULT '{}',
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Dynamic Pages Table (For future CMS editing)
CREATE TABLE IF NOT EXISTS public.pages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT,
    excerpt TEXT,
    content TEXT,
    featured_image TEXT,
    seo JSONB DEFAULT '{}'::jsonb,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;

-- Allow public service role / anonymous inserts for forms
CREATE POLICY "Allow public insert to contacts" 
ON public.contacts FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert to quotes" 
ON public.quotes FOR INSERT WITH CHECK (true);

-- Allow public read of published pages
CREATE POLICY "Allow public read published pages" 
ON public.pages FOR SELECT USING (is_published = true);
