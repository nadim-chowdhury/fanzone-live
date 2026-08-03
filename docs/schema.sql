-- ============================================================================
-- FanZone Live — Supabase Database Schema & Security Specification
-- ============================================================================
-- File: docs/schema.sql
-- Description: Sets up tables, indexes, Row Level Security (RLS) policies,
--              Realtime publications, and seed data for FanZone Live.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Tables Creation
-- ----------------------------------------------------------------------------

-- Enable pgcrypto for UUID generation if needed
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Matches Table
CREATE TABLE IF NOT EXISTS public.matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sport TEXT NOT NULL DEFAULT 'Football',
    league TEXT NOT NULL,
    team_a TEXT NOT NULL,
    team_b TEXT NOT NULL,
    team_a_logo TEXT,
    team_b_logo TEXT,
    score_a INTEGER NOT NULL DEFAULT 0,
    score_b INTEGER NOT NULL DEFAULT 0,
    minute INTEGER,
    status TEXT NOT NULL CHECK (status IN ('scheduled', 'live', 'half_time', 'finished', 'cancelled')),
    stream_url TEXT,
    starts_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Anonymous Fans / Users Table
CREATE TABLE IF NOT EXISTS public.anonymous_fans (
    id TEXT PRIMARY KEY, -- Device-generated UUID string
    display_name TEXT NOT NULL,
    is_muted BOOLEAN NOT NULL DEFAULT FALSE,
    is_banned BOOLEAN NOT NULL DEFAULT FALSE,
    muted_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Chat Messages Table
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    fan_id TEXT NOT NULL,
    fan_name TEXT NOT NULL,
    message TEXT NOT NULL,
    message_type TEXT NOT NULL CHECK (message_type IN ('text', 'reaction')),
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. Indexes for High-Performance Queries
-- ----------------------------------------------------------------------------

-- Index matches by status and start time for fast live/upcoming lookups
CREATE INDEX IF NOT EXISTS idx_matches_status_starts ON public.matches(status, starts_at);

-- Index chat messages by match_id and timestamp for rapid feed loading
CREATE INDEX IF NOT EXISTS idx_chat_messages_match_created ON public.chat_messages(match_id, created_at DESC) WHERE is_deleted = FALSE;

-- ----------------------------------------------------------------------------
-- 3. Automatic Updated-At Trigger
-- ----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_matches_updated_at ON public.matches;
CREATE TRIGGER trigger_matches_updated_at
    BEFORE UPDATE ON public.matches
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ----------------------------------------------------------------------------
-- 4. Row Level Security (RLS) Policies
-- ----------------------------------------------------------------------------

ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anonymous_fans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Matches Policies
CREATE POLICY "Allow public read access to matches"
    ON public.matches FOR SELECT
    USING (true);

-- Anonymous Fans Policies
CREATE POLICY "Allow public read access to fan status"
    ON public.anonymous_fans FOR SELECT
    USING (true);

CREATE POLICY "Allow public fan registration and status updates"
    ON public.anonymous_fans FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow fans to update last_seen_at timestamp"
    ON public.anonymous_fans FOR UPDATE
    USING (true);

-- Chat Messages Policies
CREATE POLICY "Allow public read access to non-deleted chat messages"
    ON public.chat_messages FOR SELECT
    USING (is_deleted = false);

CREATE POLICY "Allow anonymous fans to post valid messages"
    ON public.chat_messages FOR INSERT
    WITH CHECK (
        length(trim(message)) > 0 AND 
        length(message) <= 200 AND
        message_type IN ('text', 'reaction')
    );

-- ----------------------------------------------------------------------------
-- 5. Supabase Realtime Publication
-- ----------------------------------------------------------------------------

-- Enable Realtime broadcasting for live score updates and instant chat delivery
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables 
        WHERE pubname = 'supabase_realtime' AND tablename = 'matches'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.matches;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables 
        WHERE pubname = 'supabase_realtime' AND tablename = 'chat_messages'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_messages;
    END IF;
END $$;

-- ----------------------------------------------------------------------------
-- 6. Development Seed Data
-- ----------------------------------------------------------------------------

-- Sample Live Match (Arsenal vs Chelsea)
INSERT INTO public.matches (
    id, sport, league, team_a, team_b, team_a_logo, team_b_logo, score_a, score_b, minute, status, stream_url, starts_at
) VALUES (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'Football',
    'Premier League',
    'Arsenal',
    'Chelsea',
    'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
    'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',
    2,
    1,
    67,
    'live',
    'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    NOW() - INTERVAL '67 minutes'
) ON CONFLICT (id) DO NOTHING;

-- Sample Scheduled Fixture
INSERT INTO public.matches (
    id, sport, league, team_a, team_b, score_a, score_b, status, starts_at
) VALUES (
    'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    'Football',
    'Champions League',
    'Real Madrid',
    'Bayern Munich',
    0,
    0,
    'scheduled',
    NOW() + INTERVAL '1 day'
) ON CONFLICT (id) DO NOTHING;

-- Sample Seed Chat Messages
INSERT INTO public.chat_messages (
    match_id, fan_id, fan_name, message, message_type
) VALUES 
(
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'seed-fan-1',
    '⚡ SpeedDemon92',
    'What a goal by Saka! 🔥',
    'text'
),
(
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'seed-fan-2',
    '⚽ GoalHunter15',
    '⚽',
    'reaction'
) ON CONFLICT DO NOTHING;
