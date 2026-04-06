BEGIN;

-- =========================================================
-- Profile
-- =========================================================

INSERT INTO profile (
    name,
    title,
    location,
    summary,
    availability
) VALUES (
    'Kaylan Palmer',
    'Senior Full-Stack & Geospatial Software Engineer',
    'Remote / Africa & EU',
    'Senior full-stack engineer specialising in geospatial systems, cloud-native architectures, and developer platforms. Proven experience delivering large-scale location intelligence solutions, reverse geocoding engines, proxy infrastructure, and DevOps automation for enterprise and public-sector clients. Strong focus on reliability, performance, and pragmatic AI integration.',
    'Open to consulting engagements and strategic collaborations'
);

-- =========================================================
-- Skill Categories
-- =========================================================

INSERT INTO skill_categories (name, display_order) VALUES
('Frontend Engineering', 1),
('Backend Engineering', 2),
('Geospatial & Mapping', 3),
('DevOps & Infrastructure', 4),
('Databases', 5),
('AI & Automation', 6);

-- =========================================================
-- Skills
-- =========================================================

-- Frontend
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'React (TypeScript)', 5, 5 FROM skill_categories WHERE name = 'Frontend Engineering';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'Tailwind CSS', 4, 3 FROM skill_categories WHERE name = 'Frontend Engineering';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'Progressive Web Apps (PWA)', 5, 4 FROM skill_categories WHERE name = 'Frontend Engineering';

-- Backend
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'Node.js / Express', 5, 6 FROM skill_categories WHERE name = 'Backend Engineering';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'REST API Design', 5, 6 FROM skill_categories WHERE name = 'Backend Engineering';

-- Geospatial
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'PostGIS', 5, 6 FROM skill_categories WHERE name = 'Geospatial & Mapping';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'Reverse Geocoding Systems', 5, 5 FROM skill_categories WHERE name = 'Geospatial & Mapping';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'Tile Systems (TMS / XYZ)', 5, 4 FROM skill_categories WHERE name = 'Geospatial & Mapping';

-- DevOps
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'Docker & Containerisation', 5, 6 FROM skill_categories WHERE name = 'DevOps & Infrastructure';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'NGINX / OpenResty', 5, 5 FROM skill_categories WHERE name = 'DevOps & Infrastructure';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'CI/CD Pipelines', 4, 4 FROM skill_categories WHERE name = 'DevOps & Infrastructure';

-- Databases
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'PostgreSQL', 5, 6 FROM skill_categories WHERE name = 'Databases';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'MongoDB', 4, 3 FROM skill_categories WHERE name = 'Databases';

-- AI
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'AI-Augmented Systems', 4, 2 FROM skill_categories WHERE name = 'AI & Automation';
INSERT INTO skills (category_id, name, level, years_experience)
SELECT id, 'Prompt Engineering', 4, 2 FROM skill_categories WHERE name = 'AI & Automation';

-- =========================================================
-- Projects
-- =========================================================

INSERT INTO projects (
    slug,
    name,
    description,
    detailed_description,
    featured,
    status
) VALUES
(
    'geofusion-reverse-geocoder',
    'Geofusion Reverse Geocoding Platform',
    'High-performance reverse geocoding engine for Africa and EU regions.',
    'Designed and implemented a scalable reverse geocoding platform using PostGIS, containerised microservices, and intelligent proxy layers. Supports enterprise traffic, geofence overrides, and policy-based access controls.',
    true,
    'active'
),
(
    'signed-xyz-tile-proxy',
    'Signed XYZ → TMS Tile Proxy',
    'NGINX/OpenResty-based tile proxy translating legacy grid systems to modern TMS.',
    'Built a production-grade tile proxy converting signed, centre-origin grid systems into top-left XYZ/TMS formats compatible with TomTom APIs. Includes rate limiting, caching, and API key isolation.',
    true,
    'active'
),
(
    'kaylanpalmer-dev',
    'kaylanpalmer.dev',
    'Personal developer platform showcasing geospatial, DevOps, and AI work.',
    'A full-stack developer platform built with React (TypeScript), Node.js, PostgreSQL, and AI-powered content surfaces. Designed to evolve into a consulting and product hub.',
    true,
    'active'
);

-- =========================================================
-- Project Tech Stacks
-- =========================================================

INSERT INTO project_stack (project_id, technology)
SELECT id, 'PostGIS' FROM projects WHERE slug = 'geofusion-reverse-geocoder';
INSERT INTO project_stack (project_id, technology)
SELECT id, 'Docker' FROM projects WHERE slug = 'geofusion-reverse-geocoder';
INSERT INTO project_stack (project_id, technology)
SELECT id, 'Node.js' FROM projects WHERE slug = 'geofusion-reverse-geocoder';

INSERT INTO project_stack (project_id, technology)
SELECT id, 'NGINX / OpenResty' FROM projects WHERE slug = 'signed-xyz-tile-proxy';
INSERT INTO project_stack (project_id, technology)
SELECT id, 'Lua' FROM projects WHERE slug = 'signed-xyz-tile-proxy';

INSERT INTO project_stack (project_id, technology)
SELECT id, 'React (TypeScript)' FROM projects WHERE slug = 'kaylanpalmer-dev';
INSERT INTO project_stack (project_id, technology)
SELECT id, 'PostgreSQL' FROM projects WHERE slug = 'kaylanpalmer-dev';

-- =========================================================
-- Experience
-- =========================================================

INSERT INTO experience (
    company,
    role,
    start_date,
    end_date,
    summary,
    location
) VALUES (
    'GeoInt Africa',
    'Senior Software & DevOps Engineer',
    '2020-01-01',
    NULL,
    'Lead engineer for geospatial platforms, reverse geocoding engines, and developer infrastructure. Responsible for architecture, DevOps automation, and client-facing technical solutions.',
    'Remote'
);

-- =========================================================
-- Links
-- =========================================================

INSERT INTO links (label, url, icon, display_order) VALUES
('GitHub', 'https://github.com/', 'github', 1),
('LinkedIn', 'https://www.linkedin.com/in/kaylan-palmer-76905a137/', 'linkedin', 2),
('Email', 'mailto:kaylan@example.com', 'mail', 3);

COMMIT;
