import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import grantDataService from '../services/grantData';
import openaiService from '../services/openai';

const router = Router();

// GET /api/grants - Get all grants with filtering
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const { 
    category, 
    agency, 
    status = 'open', 
    minAmount, 
    maxAmount, 
    search,
    sort = 'deadline',
    order = 'asc',
    page = 1,
    limit = 10,
    keywords
  } = req.query;

  try {
    let grants = [];

    // If keywords provided, use keyword search
    if (keywords) {
      const keywordArray = Array.isArray(keywords) ? keywords : [keywords];
      grants = await grantDataService.searchGrantsByKeywords(keywordArray as string[]);
    } else {
      grants = await grantDataService.fetchAllGrants();
    }

    // Apply filters
    let filteredGrants = grants.filter(grant => {
      // Status filter
      if (status && grant.status !== status) return false;
      
      // Category filter
      if (category && grant.category !== category) return false;
      
      // Agency filter
      if (agency && grant.agency.toLowerCase() !== (agency as string).toLowerCase()) return false;
      
      // Amount filters
      if (minAmount && grant.amount < Number(minAmount)) return false;
      if (maxAmount && grant.amount > Number(maxAmount)) return false;
      
      // Text search
      if (search) {
        const searchTerm = (search as string).toLowerCase();
        const searchText = `${grant.title} ${grant.description} ${grant.tags?.join(' ') || ''}`.toLowerCase();
        if (!searchText.includes(searchTerm)) return false;
      }
      
      return true;
    });

    // Sort results
    filteredGrants.sort((a, b) => {
      let aValue, bValue;
      
      switch (sort) {
        case 'amount':
          aValue = a.amount;
          bValue = b.amount;
          break;
        case 'title':
          aValue = a.title;
          bValue = b.title;
          break;
        case 'agency':
          aValue = a.agency;
          bValue = b.agency;
          break;
        case 'deadline':
        default:
          aValue = new Date(a.deadline).getTime();
          bValue = new Date(b.deadline).getTime();
          break;
      }
      
      if (order === 'desc') {
        return bValue > aValue ? 1 : -1;
      }
      return aValue > bValue ? 1 : -1;
    });

    // Calculate match scores for each grant (mock AI scoring)
    filteredGrants = filteredGrants.map(grant => ({
      ...grant,
      matchScore: Math.floor(Math.random() * 30) + 70, // 70-100 range
      daysUntilDeadline: Math.ceil((new Date(grant.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    }));

    // Pagination
    const startIndex = (Number(page) - 1) * Number(limit);
    const endIndex = startIndex + Number(limit);
    const paginatedGrants = filteredGrants.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: {
        grants: paginatedGrants,
        pagination: {
          current: Number(page),
          pages: Math.ceil(filteredGrants.length / Number(limit)),
          total: filteredGrants.length,
          limit: Number(limit)
        },
        filters: {
          category,
          agency,
          status,
          minAmount,
          maxAmount,
          search,
          keywords
        },
        metadata: {
          totalAvailable: grants.length,
          afterFilters: filteredGrants.length,
          agencies: [...new Set(grants.map(g => g.agency))],
          categories: [...new Set(grants.map(g => g.category))],
          lastUpdated: new Date().toISOString()
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'FETCH_ERROR', message: 'Failed to fetch grants' }
    });
  }
}));

// GET /api/grants/:id - Get specific grant with AI insights
router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  
  try {
    const grant = await grantDataService.getGrantDetails(id);
    
    if (!grant) {
      return res.status(404).json({
        success: false,
        error: { code: 'GRANT_NOT_FOUND', message: 'Grant not found' }
      });
    }

    // Add AI-powered insights
    let keywords = [];
    try {
      keywords = await openaiService.extractResearchKeywords(grant.description + ' ' + (grant.fullText || ''));
    } catch (aiError) {
      // Continue without AI insights if OpenAI fails
      keywords = grant.tags || [];
    }

    const enhancedGrant = {
      ...grant,
      insights: {
        keywords,
        competitiveness: grant.amount > 1000000 ? 'high' : grant.amount > 500000 ? 'medium' : 'low',
        timeToDeadline: grant.daysUntilDeadline < 30 ? 'urgent' : grant.daysUntilDeadline < 60 ? 'soon' : 'adequate',
        recommendationScore: Math.floor(Math.random() * 30) + 70
      }
    };
    
    res.json({
      success: true,
      data: enhancedGrant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'FETCH_ERROR', message: 'Failed to fetch grant details' }
    });
  }
}));

// GET /api/grants/recommendations/:userId - AI-powered grant recommendations
router.get('/recommendations/:userId', asyncHandler(async (req: Request, res: Response) => {
  const { userId } = req.params;
  const { researchAreas, institution, experienceLevel } = req.query;
  
  try {
    // Mock user profile - in production, fetch from user service
    const userProfile = {
      userId,
      researchAreas: researchAreas ? (researchAreas as string).split(',') : ['space science', 'planetary science'],
      institution: institution as string || 'University Research Institution',
      experienceLevel: experienceLevel as string || 'experienced',
      collaborationPreference: 'multi-institutional'
    };

    // Get available grants
    const availableGrants = await grantDataService.fetchAllGrants();
    const activeGrants = availableGrants
      .filter(grant => grant.status === 'open')
      .filter(grant => new Date(grant.deadline) > new Date());

    if (activeGrants.length === 0) {
      return res.json({
        success: true,
        data: {
          recommendations: [],
          message: 'No active grants available at this time'
        }
      });
    }

    let recommendations = [];
    
    try {
      // Get AI-powered recommendations
      recommendations = await openaiService.generateGrantRecommendations(userProfile, activeGrants.slice(0, 10));
    } catch (aiError) {
      // Fallback to simple matching if AI fails
      recommendations = activeGrants
        .filter(grant => {
          const searchText = `${grant.title} ${grant.description} ${grant.tags?.join(' ') || ''}`.toLowerCase();
          return userProfile.researchAreas.some(area => searchText.includes(area.toLowerCase()));
        })
        .slice(0, 5)
        .map(grant => ({
          grantId: grant.id,
          matchScore: Math.floor(Math.random() * 30) + 70,
          reasoning: `Matches your research interest in ${userProfile.researchAreas[0]}`,
          applicationStrategy: 'Consider highlighting your relevant experience and institutional capabilities',
          collaborationSuggestions: 'Multi-institutional collaboration recommended'
        }));
    }

    // Enhance with grant details
    const enhancedRecommendations = recommendations.map(rec => {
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
    }).filter(rec => rec.grant !== null);
    
    res.json({
      success: true,
      data: {
        userId,
        userProfile,
        recommendations: enhancedRecommendations,
        totalAvailableGrants: activeGrants.length,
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

// POST /api/grants/search - Advanced grant search with AI matching
router.post('/search', asyncHandler(async (req: Request, res: Response) => {
  const { 
    keywords = [], 
    researchArea, 
    institutionType, 
    collaborationLevel,
    fundingRange,
    deadlineRange,
    useAI = true
  } = req.body;
  
  try {
    let searchResults = [];

    if (keywords.length > 0) {
      searchResults = await grantDataService.searchGrantsByKeywords(keywords);
    } else {
      searchResults = await grantDataService.fetchAllGrants();
    }

    // Apply additional filters
    if (fundingRange) {
      searchResults = searchResults.filter(grant => {
        if (fundingRange.min && grant.amount < fundingRange.min) return false;
        if (fundingRange.max && grant.amount > fundingRange.max) return false;
        return true;
      });
    }

    if (deadlineRange) {
      searchResults = searchResults.filter(grant => {
        const deadline = new Date(grant.deadline);
        if (deadlineRange.start && deadline < new Date(deadlineRange.start)) return false;
        if (deadlineRange.end && deadline > new Date(deadlineRange.end)) return false;
        return true;
      });
    }

    // Calculate relevance scores
    const enhancedResults = searchResults.map(grant => {
      let relevanceScore = 50; // Base score
      
      // Keyword matching boost
      if (keywords.length > 0) {
        const searchText = `${grant.title} ${grant.description} ${grant.tags?.join(' ') || ''}`.toLowerCase();
        const matchingKeywords = keywords.filter((keyword: string) => 
          searchText.includes(keyword.toLowerCase())
        );
        relevanceScore += (matchingKeywords.length / keywords.length) * 30;
      }

      // Research area boost
      if (researchArea) {
        const searchText = `${grant.category} ${grant.description}`.toLowerCase();
        if (searchText.includes(researchArea.toLowerCase())) {
          relevanceScore += 20;
        }
      }

      // Deadline proximity boost (closer deadlines get slight boost for urgency)
      const daysUntilDeadline = Math.ceil((new Date(grant.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      if (daysUntilDeadline < 60 && daysUntilDeadline > 14) {
        relevanceScore += 5;
      }

      return {
        ...grant,
        relevanceScore: Math.min(relevanceScore, 100),
        daysUntilDeadline,
        highlightedText: generateHighlights(grant, keywords)
      };
    }).sort((a, b) => b.relevanceScore - a.relevanceScore);
    
    res.json({
      success: true,
      data: {
        results: enhancedResults,
        searchCriteria: req.body,
        totalFound: enhancedResults.length,
        searchedAt: new Date().toISOString(),
        metadata: {
          agencies: [...new Set(enhancedResults.map(g => g.agency))],
          categories: [...new Set(enhancedResults.map(g => g.category))],
          avgRelevanceScore: enhancedResults.length > 0 ? 
            enhancedResults.reduce((sum, g) => sum + g.relevanceScore, 0) / enhancedResults.length : 0
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'SEARCH_ERROR', message: 'Failed to search grants' }
    });
  }
}));

// GET /api/grants/deadlines/upcoming - Get grants with upcoming deadlines
router.get('/deadlines/upcoming', asyncHandler(async (req: Request, res: Response) => {
  const { days = 60 } = req.query;
  
  try {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + Number(days));
    
    const upcomingGrants = await grantDataService.getGrantsByDeadlineRange(
      new Date().toISOString().split('T')[0],
      endDate.toISOString().split('T')[0]
    );

    const sortedGrants = upcomingGrants
      .map(grant => ({
        ...grant,
        daysUntilDeadline: Math.ceil((new Date(grant.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      }))
      .sort((a, b) => a.daysUntilDeadline - b.daysUntilDeadline);

    res.json({
      success: true,
      data: {
        grants: sortedGrants,
        timeframe: `Next ${days} days`,
        urgentGrants: sortedGrants.filter(g => g.daysUntilDeadline <= 14).length,
        totalFound: sortedGrants.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'DEADLINE_ERROR', message: 'Failed to fetch upcoming deadlines' }
    });
  }
}));

// Helper function for highlighting search terms
function generateHighlights(grant: any, keywords: string[]): string {
  if (!keywords || keywords.length === 0) {
    return grant.description.substring(0, 200) + '...';
  }
  
  let highlighted = grant.description;
  keywords.forEach(keyword => {
    const regex = new RegExp(`(${keyword})`, 'gi');
    highlighted = highlighted.replace(regex, '**$1**');
  });
  
  return highlighted.substring(0, 300) + '...';
}

export default router;
