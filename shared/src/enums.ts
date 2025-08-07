export enum ResearchDomain {
  SPACE = 'space',
  AEROSPACE = 'aerospace',
  MATERIALS = 'materials',
  CHEMISTRY = 'chemistry',
  PHYSICS = 'physics',
  MANUFACTURING = 'manufacturing',
  PHARMACEUTICALS = 'pharmaceuticals',
  ENGINEERING = 'engineering'
}

export enum UserRole {
  ADMIN = 'admin',
  PI = 'principal_investigator',
  RA = 'research_assistant',
  COLLABORATOR = 'collaborator',
  VIEWER = 'viewer'
}

export enum OrganizationType {
  UNIVERSITY = 'university',
  RESEARCH_INSTITUTE = 'research_institute',
  AEROSPACE_COMPANY = 'aerospace_company',
  GOVERNMENT_AGENCY = 'government_agency',
  PHARMACEUTICAL = 'pharmaceutical',
  MANUFACTURING = 'manufacturing',
  STARTUP = 'startup'
}

export enum ProjectStatus {
  PLANNING = 'planning',
  ACTIVE = 'active',
  ON_HOLD = 'on_hold',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum GrantStatus {
  OPEN = 'open',
  CLOSING_SOON = 'closing_soon',
  CLOSED = 'closed',
  UNDER_REVIEW = 'under_review',
  AWARDED = 'awarded',
  REJECTED = 'rejected'
}

export enum ComplianceStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  OVERDUE = 'overdue',
  NOT_APPLICABLE = 'not_applicable'
}

export enum DocumentType {
  PROPOSAL = 'proposal',
  REPORT = 'report',
  PRESENTATION = 'presentation',
  DATA = 'data',
  COMPLIANCE = 'compliance',
  CONTRACT = 'contract',
  PUBLICATION = 'publication'
}

export enum MissionType {
  EARTH_OBSERVATION = 'earth_observation',
  COMMUNICATIONS = 'communications',
  NAVIGATION = 'navigation',
  SCIENTIFIC = 'scientific',
  EXPLORATION = 'exploration',
  MILITARY = 'military',
  COMMERCIAL = 'commercial'
}
