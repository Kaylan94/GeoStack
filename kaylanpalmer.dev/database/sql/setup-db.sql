-- =========================================================
-- Database Setup Script: kaylanpalmer.dev
-- Target: PostgreSQL 15+
-- =========================================================

BEGIN;

-- =========================================================
-- Extensions
-- =========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- Optional later:
-- CREATE EXTENSION IF NOT EXISTS "pg_trgm";
-- CREATE EXTENSION IF NOT EXISTS "vector";

-- =========================================================
-- 1. Profile (Single Source of Truth)
-- =========================================================

CREATE TABLE IF NOT EXISTS profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    location TEXT,
    summary TEXT NOT NULL,
    availability TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- =========================================================
-- 2. Skills Matrix
-- =========================================================

CREATE TABLE IF NOT EXISTS skill_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    display_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES skill_categories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    level INT CHECK (level BETWEEN 1 AND 5),
    years_experience NUMERIC(3,1),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- =========================================================
-- 3. Projects
-- =========================================================

CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    detailed_description TEXT,
    featured BOOLEAN DEFAULT false,
    status TEXT CHECK (status IN ('active', 'archived', 'concept')) DEFAULT 'active',
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS project_stack (
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    technology TEXT NOT NULL,
    PRIMARY KEY (project_id, technology)
);

CREATE TABLE IF NOT EXISTS project_highlights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    highlight TEXT NOT NULL
);

-- =========================================================
-- 4. Experience Timeline
-- =========================================================

CREATE TABLE IF NOT EXISTS experience (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    summary TEXT NOT NULL,
    location TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- =========================================================
-- 5. Contact & Messaging
-- =========================================================

CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    handled BOOLEAN DEFAULT false
);

-- =========================================================
-- 6. External Links & Socials
-- =========================================================

CREATE TABLE IF NOT EXISTS links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    label TEXT NOT NULL,
    url TEXT NOT NULL,
    icon TEXT,
    display_order INT DEFAULT 0
);

-- =========================================================
-- 7. AI Knowledge Layer
-- =========================================================

CREATE TABLE IF NOT EXISTS ai_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_type TEXT CHECK (
        source_type IN ('profile', 'project', 'experience', 'custom')
    ) NOT NULL,
    source_id UUID,
    content TEXT NOT NULL,
    -- Enable later when pgvector is installed
    -- embedding VECTOR(1536),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- =========================================================
-- 8. Admin Authentication
-- =========================================================

CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- =========================================================
-- 9. Indexes
-- =========================================================

CREATE INDEX IF NOT EXISTS idx_projects_featured
    ON projects(featured);

CREATE INDEX IF NOT EXISTS idx_skills_category
    ON skills(category_id);

CREATE INDEX IF NOT EXISTS idx_experience_dates
    ON experience(start_date, end_date);

CREATE INDEX IF NOT EXISTS idx_contact_created
    ON contact_messages(created_at);

CREATE INDEX IF NOT EXISTS idx_links_display_order
    ON links(display_order);

-- =========================================================
-- Done
-- =========================================================

COMMIT;
