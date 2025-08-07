-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create enum types for research domains
CREATE TYPE research_domain AS ENUM (
  'space',
  'aerospace', 
  'materials',
  'chemistry',
  'physics',
  'manufacturing',
  'pharmaceuticals',
  'engineering'
);

-- Create enum types for user roles
CREATE TYPE user_role AS ENUM (
  'admin',
  'principal_investigator',
  'research_assistant',
  'collaborator',
  'viewer'
);

-- Create enum types for organization types
CREATE TYPE organization_type AS ENUM (
  'university',
  'research_institute',
  'aerospace_company',
  'government_agency',
  'pharmaceutical',
  'manufacturing',
  'startup'
);

-- Create enum types for project status
CREATE TYPE project_status AS ENUM (
  'planning',
  'active',
  'on_hold',
  'completed',
  'cancelled'
);

-- Create enum types for grant status
CREATE TYPE grant_status AS ENUM (
  'open',
  'closing_soon',
  'closed',
  'under_review',
  'awarded',
  'rejected'
);

-- Create enum types for compliance status
CREATE TYPE compliance_status AS ENUM (
  'pending',
  'in_progress',
  'completed',
  'overdue',
  'not_applicable'
);

-- Create enum types for document types
CREATE TYPE document_type AS ENUM (
  'proposal',
  'report',
  'presentation',
  'data',
  'compliance',
  'contract',
  'publication'
);

-- Create enum types for mission types (space-specific)
CREATE TYPE mission_type AS ENUM (
  'earth_observation',
  'communications',
  'navigation',
  'scientific',
  'exploration',
  'military',
  'commercial'
);
