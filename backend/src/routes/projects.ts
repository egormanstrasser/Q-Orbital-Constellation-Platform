import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

// Mock projects data for space research collaborations
const mockProjects = [
  {
    id: 'proj_001',
    title: 'Mars Sample Return Mission Analysis',
    description: 'Collaborative analysis of potential landing sites and sample collection strategies for Mars Sample Return mission.',
    domain: 'space_science',
    status: 'active',
    visibility: 'public',
    collaborationLevel: 'multi-institutional',
    fundingStatus: 'funded',
    grantId: '1',
    budget: 2500000,
    startDate: '2025-09-01',
    endDate: '2028-08-31',
    institutions: [
      { id: 'nasa_jpl', name: 'NASA Jet Propulsion Laboratory', role: 'lead' },
      { id: 'mit', name: 'Massachusetts Institute of Technology', role: 'partner' },
      { id: 'caltech', name: 'California Institute of Technology', role: 'partner' }
    ],
    team: [
      { id: 'user_001', name: 'Dr. Sarah Chen', role: 'Principal Investigator', institution: 'nasa_jpl' },
      { id: 'user_002', name: 'Prof. Michael Rodriguez', role: 'Co-Investigator', institution: 'mit' },
      { id: 'user_003', name: 'Dr. Elena Kowalski', role: 'Research Scientist', institution: 'caltech' }
    ],
    tags: ['mars', 'sample-return', 'planetary-science', 'astrobiology'],
    progress: {
      overall: 35,
      phases: [
        { name: 'Literature Review', progress: 100, status: 'completed' },
        { name: 'Site Selection Analysis', progress: 70, status: 'in-progress' },
        { name: 'Technology Development', progress: 15, status: 'in-progress' },
        { name: 'Mission Planning', progress: 0, status: 'not-started' }
      ]
    },
    documents: [
      { id: 'doc_001', name: 'Project Proposal.pdf', type: 'proposal', lastModified: '2025-08-01' },
      { id: 'doc_002', name: 'Site Selection Criteria.docx', type: 'research', lastModified: '2025-08-05' }
    ],
    createdAt: '2025-07-15T00:00:00.000Z',
    updatedAt: '2025-08-05T00:00:00.000Z'
  },
  {
    id: 'proj_002',
    title: 'Exoplanet Atmospheric Composition Study',
    description: 'Multi-wavelength spectroscopic analysis of exoplanet atmospheres using James Webb Space Telescope data.',
    domain: 'astronomy',
    status: 'active',
    visibility: 'public',
    collaborationLevel: 'international',
    fundingStatus: 'pending',
    grantId: '2',
    budget: 1800000,
    startDate: '2026-01-01',
    endDate: '2029-12-31',
    institutions: [
      { id: 'harvard', name: 'Harvard University', role: 'lead' },
      { id: 'eso', name: 'European Southern Observatory', role: 'partner' },
      { id: 'tokyo_u', name: 'University of Tokyo', role: 'partner' }
    ],
    team: [
      { id: 'user_004', name: 'Prof. Amanda Thompson', role: 'Principal Investigator', institution: 'harvard' },
      { id: 'user_005', name: 'Dr. Hans Mueller', role: 'Co-Investigator', institution: 'eso' },
      { id: 'user_006', name: 'Dr. Yuki Tanaka', role: 'Research Scientist', institution: 'tokyo_u' }
    ],
    tags: ['exoplanets', 'jwst', 'spectroscopy', 'atmospheric-science'],
    progress: {
      overall: 15,
      phases: [
        { name: 'Proposal Preparation', progress: 100, status: 'completed' },
        { name: 'Data Access Request', progress: 50, status: 'in-progress' },
        { name: 'Analysis Pipeline Development', progress: 10, status: 'in-progress' },
        { name: 'Scientific Analysis', progress: 0, status: 'not-started' }
      ]
    },
    documents: [
      { id: 'doc_003', name: 'JWST Proposal.pdf', type: 'proposal', lastModified: '2025-07-20' },
      { id: 'doc_004', name: 'Analysis Plan.docx', type: 'research', lastModified: '2025-08-03' }
    ],
    createdAt: '2025-07-01T00:00:00.000Z',
    updatedAt: '2025-08-03T00:00:00.000Z'
  }
];

// GET /api/projects - Get all projects with filtering
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const { 
    domain,
    status,
    visibility,
    collaborationLevel,
    fundingStatus,
    search,
    sort = 'updatedAt',
    order = 'desc',
    page = 1,
    limit = 10 
  } = req.query;

  let filteredProjects = [...mockProjects];

  // Apply filters
  if (domain) {
    filteredProjects = filteredProjects.filter(project => project.domain === domain);
  }
  
  if (status) {
    filteredProjects = filteredProjects.filter(project => project.status === status);
  }
  
  if (visibility) {
    filteredProjects = filteredProjects.filter(project => project.visibility === visibility);
  }
  
  if (collaborationLevel) {
    filteredProjects = filteredProjects.filter(project => project.collaborationLevel === collaborationLevel);
  }
  
  if (fundingStatus) {
    filteredProjects = filteredProjects.filter(project => project.fundingStatus === fundingStatus);
  }
  
  if (search) {
    const searchTerm = (search as string).toLowerCase();
    filteredProjects = filteredProjects.filter(project =>
      project.title.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }

  // Sort results
  filteredProjects.sort((a, b) => {
    let aValue, bValue;
    
    switch (sort) {
      case 'title':
        aValue = a.title;
        bValue = b.title;
        break;
      case 'budget':
        aValue = a.budget;
        bValue = b.budget;
        break;
      case 'progress':
        aValue = a.progress.overall;
        bValue = b.progress.overall;
        break;
      case 'updatedAt':
      default:
        aValue = new Date(a.updatedAt).getTime();
        bValue = new Date(b.updatedAt).getTime();
        break;
    }
    
    if (order === 'desc') {
      return bValue > aValue ? 1 : -1;
    }
    return aValue > bValue ? 1 : -1;
  });

  // Pagination
  const startIndex = (Number(page) - 1) * Number(limit);
  const endIndex = startIndex + Number(limit);
  const paginatedProjects = filteredProjects.slice(startIndex, endIndex);

  res.json({
    success: true,
    data: {
      projects: paginatedProjects,
      pagination: {
        current: Number(page),
        pages: Math.ceil(filteredProjects.length / Number(limit)),
        total: filteredProjects.length,
        limit: Number(limit)
      },
      filters: { domain, status, visibility, collaborationLevel, fundingStatus, search }
    }
  });
}));

// GET /api/projects/:id - Get specific project
router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const project = mockProjects.find(p => p.id === id);
  
  if (!project) {
    return res.status(404).json({
      success: false,
      error: { code: 'PROJECT_NOT_FOUND', message: 'Project not found' }
    });
  }
  
  res.json({
    success: true,
    data: project
  });
}));

// POST /api/projects - Create new project
router.post('/', asyncHandler(async (req: Request, res: Response) => {
  const {
    title,
    description,
    domain,
    visibility = 'public',
    collaborationLevel,
    grantId,
    budget,
    startDate,
    endDate,
    tags = []
  } = req.body;

  // Validation
  if (!title || !description || !domain) {
    return res.status(400).json({
      success: false,
      error: { 
        code: 'VALIDATION_ERROR', 
        message: 'Title, description, and domain are required' 
      }
    });
  }

  const newProject = {
    id: `proj_${Date.now()}`,
    title,
    description,
    domain,
    status: 'planning',
    visibility,
    collaborationLevel: collaborationLevel || 'single-institution',
    fundingStatus: grantId ? 'funded' : 'unfunded',
    grantId,
    budget: budget || 0,
    startDate,
    endDate,
    institutions: [],
    team: [],
    tags,
    progress: {
      overall: 0,
      phases: []
    },
    documents: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // In a real implementation, this would save to database
  mockProjects.push(newProject);

  res.status(201).json({
    success: true,
    data: newProject
  });
}));

// PUT /api/projects/:id/progress - Update project progress
router.put('/:id/progress', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { overall, phases } = req.body;
  
  const projectIndex = mockProjects.findIndex(p => p.id === id);
  
  if (projectIndex === -1) {
    return res.status(404).json({
      success: false,
      error: { code: 'PROJECT_NOT_FOUND', message: 'Project not found' }
    });
  }

  mockProjects[projectIndex].progress = {
    overall: overall || mockProjects[projectIndex].progress.overall,
    phases: phases || mockProjects[projectIndex].progress.phases
  };
  mockProjects[projectIndex].updatedAt = new Date().toISOString();

  res.json({
    success: true,
    data: mockProjects[projectIndex]
  });
}));

// GET /api/projects/:id/collaboration - Get collaboration analytics
router.get('/:id/collaboration', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const project = mockProjects.find(p => p.id === id);
  
  if (!project) {
    return res.status(404).json({
      success: false,
      error: { code: 'PROJECT_NOT_FOUND', message: 'Project not found' }
    });
  }

  // Mock collaboration analytics
  const analytics = {
    projectId: id,
    teamSize: project.team.length,
    institutionCount: project.institutions.length,
    collaborationScore: Math.floor(Math.random() * 40) + 60, // 60-100
    communicationFrequency: 'high',
    documentSharing: {
      totalDocuments: project.documents.length,
      recentActivity: project.documents.filter(doc => 
        new Date(doc.lastModified) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length
    },
    geographicDistribution: project.institutions.map(inst => ({
      institution: inst.name,
      country: inst.id.includes('eso') ? 'Germany' : 
               inst.id.includes('tokyo') ? 'Japan' : 'USA'
    }))
  };

  res.json({
    success: true,
    data: analytics
  });
}));

export default router;
