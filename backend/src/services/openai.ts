import OpenAI from 'openai';
import logger from '../utils/logger';

class OpenAIService {
  private client: OpenAI;
  
  constructor() {
    if (!process.env.OPENAI_API_KEY) {
      logger.warn('OpenAI API key not found. AI features will be disabled.');
      this.client = null as any;
      return;
    }
    
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateGrantRecommendations(userProfile: any, availableGrants: any[]): Promise<any[]> {
    if (!this.client) {
      throw new Error('OpenAI client not initialized');
    }

    try {
      const prompt = `
You are an AI research grant advisor specializing in space science and STEM research funding. 

User Profile:
- Research Areas: ${userProfile.researchAreas?.join(', ') || 'General STEM'}
- Institution: ${userProfile.institution || 'Academic Institution'}
- Experience Level: ${userProfile.experienceLevel || 'Experienced'}
- Previous Grants: ${userProfile.previousGrants?.join(', ') || 'None specified'}
- Collaboration Preference: ${userProfile.collaborationPreference || 'Multi-institutional'}

Available Grants:
${availableGrants.map(grant => `
- ${grant.title} (${grant.agency})
  Amount: $${grant.amount?.toLocaleString()}
  Deadline: ${grant.deadline}
  Category: ${grant.category}
  Description: ${grant.description}
  Requirements: ${grant.requirements?.join('; ')}
`).join('\n')}

Please rank these grants by suitability for this researcher and provide:
1. Match score (0-100)
2. Detailed reasoning for the recommendation
3. Specific application strategy suggestions
4. Potential collaboration opportunities

Format your response as JSON with this structure:
{
  "recommendations": [
    {
      "grantId": "grant_id",
      "matchScore": 95,
      "reasoning": "Detailed explanation...",
      "applicationStrategy": "Specific advice...",
      "collaborationSuggestions": "Partnership recommendations..."
    }
  ]
}
`;

      const completion = await this.client.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are an expert research grant advisor with deep knowledge of NASA, NSF, and other STEM funding opportunities. Provide detailed, actionable advice."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      });

      const response = completion.choices[0].message.content;
      if (!response) {
        throw new Error('No response from OpenAI');
      }

      return JSON.parse(response).recommendations;
    } catch (error) {
      logger.error('Error generating grant recommendations:', error);
      throw error;
    }
  }

  async analyzeProposalText(proposalText: string, grantRequirements: string[]): Promise<any> {
    if (!this.client) {
      throw new Error('OpenAI client not initialized');
    }

    try {
      const prompt = `
Analyze this research proposal against grant requirements and provide detailed feedback:

Proposal Text:
${proposalText}

Grant Requirements:
${grantRequirements.join('\n- ')}

Please provide:
1. Alignment score (0-100) with grant requirements
2. Strengths of the proposal
3. Areas for improvement
4. Specific suggestions for better alignment
5. Missing elements that should be addressed

Format as JSON:
{
  "alignmentScore": 85,
  "strengths": ["strength1", "strength2"],
  "improvements": ["improvement1", "improvement2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "missingElements": ["element1", "element2"]
}
`;

      const completion = await this.client.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are an expert grant proposal reviewer with experience in NASA, NSF, and academic funding evaluation."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1500
      });

      const response = completion.choices[0].message.content;
      if (!response) {
        throw new Error('No response from OpenAI');
      }

      return JSON.parse(response);
    } catch (error) {
      logger.error('Error analyzing proposal:', error);
      throw error;
    }
  }

  async extractResearchKeywords(researchDescription: string): Promise<string[]> {
    if (!this.client) {
      throw new Error('OpenAI client not initialized');
    }

    try {
      const prompt = `
Extract the most important research keywords and phrases from this research description. Focus on technical terms, methodologies, domains, and specific research areas that would be useful for grant matching.

Research Description:
${researchDescription}

Return only a JSON array of keywords:
["keyword1", "keyword2", "keyword3"]
`;

      const completion = await this.client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert at extracting research keywords for academic grant matching."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.1,
        max_tokens: 200
      });

      const response = completion.choices[0].message.content;
      if (!response) {
        throw new Error('No response from OpenAI');
      }

      return JSON.parse(response);
    } catch (error) {
      logger.error('Error extracting keywords:', error);
      throw error;
    }
  }

  async generateCollaborationSuggestions(projectDescription: string, institutionType: string): Promise<any> {
    if (!this.client) {
      throw new Error('OpenAI client not initialized');
    }

    try {
      const prompt = `
Based on this research project, suggest potential collaboration opportunities:

Project: ${projectDescription}
Institution Type: ${institutionType}

Suggest:
1. Types of institutions that would be valuable partners
2. Specific expertise areas to look for in collaborators
3. Potential international partnerships
4. Industry collaboration opportunities
5. Government agency partnerships

Format as JSON:
{
  "institutionTypes": ["universities", "national labs"],
  "expertiseAreas": ["area1", "area2"],
  "internationalOpportunities": ["country/institution suggestions"],
  "industryPartners": ["industry types"],
  "governmentAgencies": ["relevant agencies"]
}
`;

      const completion = await this.client.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are an expert in research collaboration and partnership development in STEM fields."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.6,
        max_tokens: 1000
      });

      const response = completion.choices[0].message.content;
      if (!response) {
        throw new Error('No response from OpenAI');
      }

      return JSON.parse(response);
    } catch (error) {
      logger.error('Error generating collaboration suggestions:', error);
      throw error;
    }
  }
}

export default new OpenAIService();
