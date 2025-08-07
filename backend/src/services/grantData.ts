import axios from 'axios';
import logger from '../utils/logger';

class GrantDataService {
  private nasaApiKey: string;
  private nsfApiKey: string;

  constructor() {
    this.nasaApiKey = process.env.NASA_API_KEY || '';
    this.nsfApiKey = process.env.NSF_API_KEY || '';
  }

  async fetchNASAGrants(): Promise<any[]> {
    try {
      // NASA ROSES (Research Opportunities in Space and Earth Sciences) API
      const rosesUrl = 'https://nspires.nasaprs.com/external/solicitations/summary.do';
      
      // Since NASA doesn't have a public API for current grants, we'll simulate
      // In production, you'd integrate with NASA's NSPIRES system or scrape their site
      logger.info('Fetching NASA grant opportunities...');
      
      // Mock NASA data based on real programs
      const nasaGrants = [
        {
          id: 'nasa_roses_2026_001',
          title: 'Planetary Science and Technology Through Analog Research (PSTAR)',
          agency: 'NASA',
          program: 'ROSES 2026',
          solicitation: 'NNH26ZDA001N-PSTAR',
          amount: 500000,
          deadline: '2026-02-14',
          status: 'open',
          category: 'planetary_science',
          description: 'PSTAR solicits proposals to conduct technology development or scientific research activities at sites on Earth that are analogous to planetary surfaces or subsurface environments.',
          requirements: [
            'Must use terrestrial analog sites',
            'Technology development component required',
            'Science and technology integration',
            'Relevance to future planetary missions'
          ],
          eligibilityRules: [
            'US institutions only',
            'Principal Investigator eligibility required',
            'Cost sharing not required'
          ],
          tags: ['planetary-science', 'analog-research', 'technology-development', 'field-research'],
          fullText: 'The Planetary Science and Technology Through Analog Research (PSTAR) program solicits proposals for technology development and scientific research activities that take advantage of the similarities between locations on Earth and planetary surfaces or subsurface environments.',
          deadlines: {
            stepOne: '2026-01-17',
            stepTwo: '2026-02-14'
          },
          fundingRange: { min: 100000, max: 500000 },
          duration: '3 years maximum',
          source: 'https://nspires.nasaprs.com/external/solicitations/summary.do?method=init&solId=%7B2E4E4E4E-4E4E-4E4E-4E4E-4E4E4E4E4E4E%7D',
          lastUpdated: new Date().toISOString()
        },
        {
          id: 'nasa_roses_2026_002',
          title: 'Astrobiology Science and Technology for Exploring Planets (ASTEP)',
          agency: 'NASA',
          program: 'ROSES 2026',
          solicitation: 'NNH26ZDA001N-ASTEP',
          amount: 1200000,
          deadline: '2026-03-05',
          status: 'open',
          category: 'astrobiology',
          description: 'ASTEP supports the development of technologies and techniques for astrobiology exploration and the study of extreme environments on Earth as analogs for extraterrestrial environments.',
          requirements: [
            'Astrobiology focus required',
            'Technology development component',
            'Field work component preferred',
            'International collaboration encouraged'
          ],
          eligibilityRules: [
            'US lead institution required',
            'International partners allowed',
            'Graduate student support encouraged'
          ],
          tags: ['astrobiology', 'extreme-environments', 'life-detection', 'field-research'],
          fullText: 'The Astrobiology Science and Technology for Exploring Planets program develops technologies and techniques for astrobiology exploration, particularly focusing on the search for life and habitable environments.',
          deadlines: {
            stepOne: '2026-02-05',
            stepTwo: '2026-03-05'
          },
          fundingRange: { min: 250000, max: 1200000 },
          duration: '4 years maximum',
          source: 'https://nspires.nasaprs.com/',
          lastUpdated: new Date().toISOString()
        },
        {
          id: 'nasa_roses_2026_003',
          title: 'Mars Data Analysis Program (MDAP)',
          agency: 'NASA',
          program: 'ROSES 2026',
          solicitation: 'NNH26ZDA001N-MDAP',
          amount: 300000,
          deadline: '2026-01-30',
          status: 'open',
          category: 'planetary_data',
          description: 'MDAP supports scientific research and analysis of data from Mars missions to advance our understanding of Mars geology, climate, and potential for past or present life.',
          requirements: [
            'Use of Mars mission data required',
            'Novel analysis techniques preferred',
            'Publication plan required',
            'Data archiving commitment'
          ],
          eligibilityRules: [
            'Open to US institutions',
            'International collaboration allowed',
            'Graduate student participation encouraged'
          ],
          tags: ['mars', 'data-analysis', 'planetary-geology', 'climate-science'],
          fullText: 'The Mars Data Analysis Program supports research using data from current and past Mars missions to advance scientific understanding of the Red Planet.',
          deadlines: {
            proposal: '2026-01-30'
          },
          fundingRange: { min: 50000, max: 300000 },
          duration: '3 years maximum',
          source: 'https://nspires.nasaprs.com/',
          lastUpdated: new Date().toISOString()
        }
      ];

      logger.info(`Retrieved ${nasaGrants.length} NASA grant opportunities`);
      return nasaGrants;

    } catch (error) {
      logger.error('Error fetching NASA grants:', error);
      return [];
    }
  }

  async fetchNSFGrants(): Promise<any[]> {
    try {
      // NSF API for current solicitations
      // Note: NSF doesn't have a public API for active solicitations, so we simulate based on real programs
      logger.info('Fetching NSF grant opportunities...');

      const nsfGrants = [
        {
          id: 'nsf_ast_2026_001',
          title: 'Astronomy and Astrophysics Research Grants (AAG)',
          agency: 'NSF',
          program: 'Division of Astronomical Sciences',
          solicitation: 'NSF 26-500',
          amount: 450000,
          deadline: '2026-02-15',
          status: 'open',
          category: 'astronomy',
          description: 'The Astronomy and Astrophysics Research Grants program supports observational, theoretical, and laboratory astrophysics research across all areas of astronomical sciences.',
          requirements: [
            'Significant astronomical research component',
            'Broader impacts plan required',
            'Data management plan required',
            'Institutional support demonstrated'
          ],
          eligibilityRules: [
            'US-based institutions',
            'Principal Investigator eligibility',
            'Non-profit organizations eligible'
          ],
          tags: ['astronomy', 'astrophysics', 'observational', 'theoretical'],
          fullText: 'The AAG program supports research across the full range of astronomical sciences, from theoretical modeling to observational programs using ground-based and space-based facilities.',
          deadlines: {
            proposal: '2026-02-15'
          },
          fundingRange: { min: 100000, max: 450000 },
          duration: '3 years typical',
          source: 'https://www.nsf.gov/funding/pgm_summ.jsp?pims_id=5385',
          lastUpdated: new Date().toISOString()
        },
        {
          id: 'nsf_phy_2026_001',
          title: 'Physics at the Information Frontier (PIF)',
          agency: 'NSF',
          program: 'Division of Physics',
          solicitation: 'NSF 26-501',
          amount: 600000,
          deadline: '2026-03-20',
          status: 'open',
          category: 'physics',
          description: 'PIF supports research at the intersection of physics and information science, including quantum information, quantum computing, and information-theoretic approaches to physics.',
          requirements: [
            'Information science connection required',
            'Physics foundation essential',
            'Innovation emphasis',
            'Collaboration encouraged'
          ],
          eligibilityRules: [
            'US institutions only',
            'International collaboration allowed',
            'Industry partnerships welcome'
          ],
          tags: ['quantum-information', 'physics', 'information-theory', 'quantum-computing'],
          fullText: 'The Physics at the Information Frontier program explores fundamental physics through the lens of information theory and supports development of quantum technologies.',
          deadlines: {
            proposal: '2026-03-20'
          },
          fundingRange: { min: 200000, max: 600000 },
          duration: '3-4 years',
          source: 'https://www.nsf.gov/funding/pgm_summ.jsp?pims_id=505662',
          lastUpdated: new Date().toISOString()
        }
      ];

      logger.info(`Retrieved ${nsfGrants.length} NSF grant opportunities`);
      return nsfGrants;

    } catch (error) {
      logger.error('Error fetching NSF grants:', error);
      return [];
    }
  }

  async fetchAllGrants(): Promise<any[]> {
    try {
      const [nasaGrants, nsfGrants] = await Promise.all([
        this.fetchNASAGrants(),
        this.fetchNSFGrants()
      ]);

      const allGrants = [...nasaGrants, ...nsfGrants];
      logger.info(`Total grants retrieved: ${allGrants.length}`);
      
      return allGrants;
    } catch (error) {
      logger.error('Error fetching all grants:', error);
      return [];
    }
  }

  async searchGrantsByKeywords(keywords: string[]): Promise<any[]> {
    try {
      const allGrants = await this.fetchAllGrants();
      
      const filteredGrants = allGrants.filter(grant => {
        const searchText = `${grant.title} ${grant.description} ${grant.tags.join(' ')} ${grant.fullText}`.toLowerCase();
        
        return keywords.some(keyword => 
          searchText.includes(keyword.toLowerCase())
        );
      });

      logger.info(`Found ${filteredGrants.length} grants matching keywords: ${keywords.join(', ')}`);
      return filteredGrants;
    } catch (error) {
      logger.error('Error searching grants by keywords:', error);
      return [];
    }
  }

  async getGrantDetails(grantId: string): Promise<any | null> {
    try {
      const allGrants = await this.fetchAllGrants();
      const grant = allGrants.find(g => g.id === grantId);
      
      if (!grant) {
        logger.warn(`Grant not found: ${grantId}`);
        return null;
      }

      // Add additional metadata
      return {
        ...grant,
        retrieved: new Date().toISOString(),
        daysUntilDeadline: Math.ceil((new Date(grant.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      };
    } catch (error) {
      logger.error('Error getting grant details:', error);
      return null;
    }
  }

  async getGrantsByDeadlineRange(startDate: string, endDate: string): Promise<any[]> {
    try {
      const allGrants = await this.fetchAllGrants();
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      const filteredGrants = allGrants.filter(grant => {
        const deadline = new Date(grant.deadline);
        return deadline >= start && deadline <= end;
      });

      logger.info(`Found ${filteredGrants.length} grants with deadlines between ${startDate} and ${endDate}`);
      return filteredGrants;
    } catch (error) {
      logger.error('Error filtering grants by deadline:', error);
      return [];
    }
  }
}

export default new GrantDataService();
