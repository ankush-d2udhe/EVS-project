-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT DEFAULT 'member',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create waste_reports table
CREATE TABLE public.waste_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  location_lat DECIMAL(10, 8) NOT NULL,
  location_lng DECIMAL(11, 8) NOT NULL,
  location_name TEXT,
  waste_type TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'completed')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create communities table
CREATE TABLE public.communities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  cause TEXT NOT NULL,
  description TEXT,
  member_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create community_members junction table
CREATE TABLE public.community_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id UUID REFERENCES public.communities(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(community_id, user_id)
);

-- Create analytics table
CREATE TABLE public.analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  total_waste_collected DECIMAL(10, 2) DEFAULT 0,
  water_quality_index INTEGER CHECK (water_quality_index BETWEEN 0 AND 100),
  waste_type_data JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(date)
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.waste_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- RLS Policies for waste_reports
CREATE POLICY "Anyone can view waste reports"
  ON public.waste_reports FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create waste reports"
  ON public.waste_reports FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own waste reports"
  ON public.waste_reports FOR UPDATE
  USING (auth.uid() = user_id);

-- RLS Policies for communities
CREATE POLICY "Anyone can view communities"
  ON public.communities FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create communities"
  ON public.communities FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- RLS Policies for community_members
CREATE POLICY "Anyone can view community members"
  ON public.community_members FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can join communities"
  ON public.community_members FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave communities"
  ON public.community_members FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for analytics
CREATE POLICY "Anyone can view analytics"
  ON public.analytics FOR SELECT
  USING (true);

-- Function to update profiles updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_waste_reports_updated_at
  BEFORE UPDATE ON public.waste_reports
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update community member count
CREATE OR REPLACE FUNCTION public.update_community_member_count()
RETURNS TRIGGER AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    UPDATE public.communities 
    SET member_count = member_count + 1 
    WHERE id = NEW.community_id;
  ELSIF (TG_OP = 'DELETE') THEN
    UPDATE public.communities 
    SET member_count = member_count - 1 
    WHERE id = OLD.community_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Trigger for community member count
CREATE TRIGGER update_member_count_on_join
  AFTER INSERT ON public.community_members
  FOR EACH ROW EXECUTE FUNCTION public.update_community_member_count();

CREATE TRIGGER update_member_count_on_leave
  AFTER DELETE ON public.community_members
  FOR EACH ROW EXECUTE FUNCTION public.update_community_member_count();

-- Insert sample communities
INSERT INTO public.communities (name, cause, description, member_count) VALUES
  ('River Guardians', 'Clean Water Initiative', 'Dedicated to keeping our rivers clean and protecting aquatic life', 156),
  ('Ocean Warriors', 'Marine Conservation', 'Fighting plastic pollution in oceans and waterways', 243),
  ('Green Earth Alliance', 'Environmental Protection', 'Comprehensive environmental cleanup and awareness programs', 189),
  ('Waste Watchers', 'River Cleanup Drive', 'Regular river cleanup events and waste management education', 127);

-- Insert sample analytics data for the past week
INSERT INTO public.analytics (date, total_waste_collected, water_quality_index, waste_type_data) VALUES
  (CURRENT_DATE - INTERVAL '6 days', 45.5, 72, '{"plastic": 25, "metal": 8, "organic": 10, "other": 2.5}'::jsonb),
  (CURRENT_DATE - INTERVAL '5 days', 52.3, 68, '{"plastic": 30, "metal": 9, "organic": 11, "other": 2.3}'::jsonb),
  (CURRENT_DATE - INTERVAL '4 days', 38.7, 75, '{"plastic": 20, "metal": 7, "organic": 9, "other": 2.7}'::jsonb),
  (CURRENT_DATE - INTERVAL '3 days', 61.2, 65, '{"plastic": 35, "metal": 11, "organic": 13, "other": 2.2}'::jsonb),
  (CURRENT_DATE - INTERVAL '2 days', 48.9, 70, '{"plastic": 28, "metal": 8, "organic": 10, "other": 2.9}'::jsonb),
  (CURRENT_DATE - INTERVAL '1 day', 55.4, 73, '{"plastic": 32, "metal": 9, "organic": 12, "other": 2.4}'::jsonb),
  (CURRENT_DATE, 42.1, 78, '{"plastic": 24, "metal": 7, "organic": 9, "other": 2.1}'::jsonb);

-- Create storage bucket for waste report images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('waste-images', 'waste-images', true);

-- Storage policies for waste images
CREATE POLICY "Anyone can view waste images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'waste-images');

CREATE POLICY "Authenticated users can upload waste images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'waste-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can update own waste images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'waste-images' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own waste images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'waste-images' AND auth.uid()::text = (storage.foldername(name))[1]);