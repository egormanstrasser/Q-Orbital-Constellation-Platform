import { z } from 'zod';
import { ResearchDomain, UserRole, OrganizationType, ProjectStatus, GrantStatus, ComplianceStatus, DocumentType, MissionType } from './enums';

// User schemas
export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  ssoProvider: z.string().optional(),
  externalId: z.string().optional(),
  profileData: z.record(z.any()).optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateUserSchema = UserSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Organization schemas
export const OrganizationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  type: z.nativeEnum(OrganizationType),
  domain: z.string().optional(),
  researchDomains: z.array(z.nativeEnum(ResearchDomain)),
  ssoConfig: z.record(z.any()).optional(),
  settings: z.record(z.any()).optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateOrganizationSchema = OrganizationSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Grant schemas
export const GrantSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  agency: z.string().min(1),
  program: z.string().min(1),
  researchDomain: z.nativeEnum(ResearchDomain),
  deadline: z.date(),
  fundingAmount: z.number().positive().optional(),
  requirements: z.string(),
  eligibility: z.string(),
  status: z.nativeEnum(GrantStatus),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateGrantSchema = GrantSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Research Profile schemas
export const ResearchProfileSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  researchDomains: z.array(z.nativeEnum(ResearchDomain)),
  keywords: z.array(z.string()),
  expertiseAreas: z.array(z.string()),
  pastGrants: z.array(z.string()).optional(),
  publications: z.array(z.string()).optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateResearchProfileSchema = ResearchProfileSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Project schemas
export const ProjectSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string(),
  researchDomain: z.nativeEnum(ResearchDomain),
  organizationId: z.string().uuid(),
  grantId: z.string().uuid().optional(),
  status: z.nativeEnum(ProjectStatus),
  createdBy: z.string().uuid(),
  startDate: z.date(),
  endDate: z.date().optional(),
  budget: z.number().positive().optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateProjectSchema = ProjectSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Space Project Extension
export const SpaceProjectSchema = z.object({
  projectId: z.string().uuid(),
  missionType: z.nativeEnum(MissionType),
  orbitalParameters: z.record(z.any()).optional(),
  satelliteSpecs: z.record(z.any()).optional(),
  launchTimeline: z.date().optional()
});

// Document schemas
export const DocumentSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  title: z.string().min(1),
  type: z.nativeEnum(DocumentType),
  researchDomain: z.nativeEnum(ResearchDomain),
  filePath: z.string(),
  aiAnalysis: z.record(z.any()).optional(),
  embeddingVector: z.array(z.number()).optional(),
  createdBy: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateDocumentSchema = DocumentSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Timeline schemas
export const TimelineSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  milestoneName: z.string().min(1),
  description: z.string(),
  dueDate: z.date(),
  status: z.nativeEnum(ComplianceStatus),
  assignedTo: z.string().uuid().optional(),
  dependencies: z.array(z.string().uuid()).optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateTimelineSchema = TimelineSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Compliance schemas
export const ComplianceItemSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  requirementType: z.string(),
  researchDomain: z.nativeEnum(ResearchDomain),
  description: z.string(),
  status: z.nativeEnum(ComplianceStatus),
  dueDate: z.date(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateComplianceItemSchema = ComplianceItemSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Recommendation schemas
export const RecommendationSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  grantId: z.string().uuid(),
  matchScore: z.number().min(0).max(1),
  reasoning: z.string(),
  researchDomainMatch: z.boolean(),
  createdAt: z.date()
});

// API Response schemas
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.string().optional(),
  message: z.string().optional()
});

export const PaginatedResponseSchema = z.object({
  data: z.array(z.any()),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number()
});

// Export types
export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type Organization = z.infer<typeof OrganizationSchema>;
export type CreateOrganization = z.infer<typeof CreateOrganizationSchema>;
export type Grant = z.infer<typeof GrantSchema>;
export type CreateGrant = z.infer<typeof CreateGrantSchema>;
export type ResearchProfile = z.infer<typeof ResearchProfileSchema>;
export type CreateResearchProfile = z.infer<typeof CreateResearchProfileSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type CreateProject = z.infer<typeof CreateProjectSchema>;
export type SpaceProject = z.infer<typeof SpaceProjectSchema>;
export type Document = z.infer<typeof DocumentSchema>;
export type CreateDocument = z.infer<typeof CreateDocumentSchema>;
export type Timeline = z.infer<typeof TimelineSchema>;
export type CreateTimeline = z.infer<typeof CreateTimelineSchema>;
export type ComplianceItem = z.infer<typeof ComplianceItemSchema>;
export type CreateComplianceItem = z.infer<typeof CreateComplianceItemSchema>;
export type Recommendation = z.infer<typeof RecommendationSchema>;
export type ApiResponse = z.infer<typeof ApiResponseSchema>;
export type PaginatedResponse = z.infer<typeof PaginatedResponseSchema>;
