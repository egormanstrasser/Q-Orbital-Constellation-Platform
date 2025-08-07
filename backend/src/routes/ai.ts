import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import openaiService from '../services/openai';
import grantDataService from '../services/grantData';

const router = Router();

// POST /api/ai/analyze-proposal - Analyze research proposal against grant requirements
router.post('/analyze-proposal', asyncHandler(async (req: Request, res: Response) => {
  const { proposalText, grantId, requirements } = req.body;

  if (!proposalText) {
    return res.status(400).json({
      success: false,
      error: { code: 'MISSING_PROPOSAL', message: 'Proposal text is required' }
    });
  }

  try {
    let grantRequirements = requirements;
    
    // If grantId provided, fetch requirements from grant database
    if (grantId && !requirements) {
      const grant = await grantDataService.getGrantDetails(grantId);
      if (grant) {
        grantRequirements = grant.requirements || [];
      }
    }

    if (!grantRequirements || grantRequirements.length === 0) {
      return res.status(400).json({
        success: false,
        error: { code: 'MISSING_REQUIREMENTS', message: 'Grant requirements are required' }
      });
    }

    const analysis = await openaiService.analyzeProposalText(proposalText, grantRequirements);

    res.json({
      success: true,
      data: {
        grantId,
        analysis,
        processedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'AI_ANALYSIS_ERROR', message: 'Failed to analyze proposal' }
    });
  }
}));

// POST /api/ai/extract-keywords - Extract research keywords from text
router.post('/extract-keywords', asyncHandler(async (req: Request, res: Response) => {
  const { researchDescription } = req.body;

  if (!researchDescription) {
    return res.status(400).json({
      success: false,
      error: { code: 'MISSING_DESCRIPTION', message: 'Research description is required' }
    });
  }

  try {
    const keywords = await openaiService.extractResearchKeywords(researchDescription);

    res.json({
      success: true,
      data: {
        keywords,
        extractedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'KEYWORD_EXTRACTION_ERROR', message: 'Failed to extract keywords' }
    });
  }
}));

// POST /api/ai/recommend-grants - Get AI-powered grant recommendations
router.post('/recommend-grants', asyncHandler(async (req: Request, res: Response) => {
  const { userProfile, maxRecommendations = 10 } = req.body;

  if (!userProfile) {
    return res.status(400).json({
      success: false,
      error: { code: 'MISSING_PROFILE', message: 'User profile is required' }
    });
  }

  try {
    // Get grants based on user's research areas
    let availableGrants = [];
    
    if (userProfile.researchAreas && userProfile.researchAreas.length > 0) {
      availableGrants = await grantDataService.searchGrantsByKeywords(userProfile.researchAreas);
    } else {
      // Get all current grants if no specific research areas
      availableGrants = await grantDataService.fetchAllGrants();
    }

    // Limit to active grants with upcoming deadlines
    const activeGrants = availableGrants
      .filter(grant => grant.status === 'open')
      .filter(grant => new Date(grant.deadline) > new Date())
      .slice(0, 20); // Limit for AI processing

    if (activeGrants.length === 0) {
      return res.json({
        success: true,
        data: {
          recommendations: [],
          message: 'No active grants found matching your research profile'
        }
      });
    }

    const recommendations = await openaiService.generateGrantRecommendations(userProfile, activeGrants);

    // Enhance recommendations with additional grant data
    const enhancedRecommendations = recommendations
      .slice(0, maxRecommendations)
      .map(rec => {
        const grant = activeGrants.find(g => g.id === rec.grantId);
        return {
          ...rec,
          grant: grant ? {
            id: grant.id,
            title: grant.title,
            agency: grant.agency,
            amount: grant.amount,
            deadline: grant.deadline,
            category: grant.category,
            daysUntilDeadline: Math.ceil((new Date(grant.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
          } : null
        };
      })
      .filter(rec => rec.grant !== null);

    res.json({
      success: true,
      data: {
        recommendations: enhancedRecommendations,
        totalGrantsAnalyzed: activeGrants.length,
        userProfile: {
          researchAreas: userProfile.researchAreas,
          institution: userProfile.institution,
          experienceLevel: userProfile.experienceLevel
        },
        generatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'RECOMMENDATION_ERROR', message: 'Failed to generate recommendations' }
    });
  }
}));

// POST /api/ai/collaboration-suggestions - Get collaboration suggestions for a project
router.post('/collaboration-suggestions', asyncHandler(async (req: Request, res: Response) => {
  const { projectDescription, institutionType } = req.body;

  if (!projectDescription) {
    return res.status(400).json({
      success: false,
      error: { code: 'MISSING_PROJECT', message: 'Project description is required' }
    });
  }

  try {
    const suggestions = await openaiService.generateCollaborationSuggestions(
      projectDescription,
      institutionType || 'university'
    );

    res.json({
      success: true,
      data: {
        suggestions,
        projectDescription,
        institutionType,
        generatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'COLLABORATION_ERROR', message: 'Failed to generate collaboration suggestions' }
    });
  }
}));

// GET /api/ai/grant-intelligence/:grantId - Get AI analysis of a specific grant
router.get('/grant-intelligence/:grantId', asyncHandler(async (req: Request, res: Response) => {
  const { grantId } = req.params;

  try {
    const grant = await grantDataService.getGrantDetails(grantId);
    
    if (!grant) {
      return res.status(404).json({
        success: false,
        error: { code: 'GRANT_NOT_FOUND', message: 'Grant not found' }
      });
    }

    // Extract key insights using AI
    const keywords = await openaiService.extractResearchKeywords(grant.description + ' ' + grant.fullText);
    
    // Generate collaboration suggestions based on grant
    const collaborationSuggestions = await openaiService.generateCollaborationSuggestions(
      grant.description,
      'university'
    );

    res.json({
      success: true,
      data: {
        grant: {
          id: grant.id,
          title: grant.title,
          agency: grant.agency,
          deadline: grant.deadline,
          amount: grant.amount,
          daysUntilDeadline: grant.daysUntilDeadline
        },
        intelligence: {
          keywords,
          collaborationSuggestions,
          competitiveness: grant.amount > 1000000 ? 'high' : grant.amount > 500000 ? 'medium' : 'low',
          timeToDeadline: grant.daysUntilDeadline < 30 ? 'urgent' : grant.daysUntilDeadline < 60 ? 'soon' : 'adequate'
        },
        generatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTELLIGENCE_ERROR', message: 'Failed to generate grant intelligence' }
    });
  }
}));

export default router;
