import { ResearchDomain } from './enums';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const getDaysUntilDeadline = (deadline: Date): number => {
  const now = new Date();
  const diffTime = deadline.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const getResearchDomainColor = (domain: ResearchDomain): string => {
  const colors: Record<ResearchDomain, string> = {
    [ResearchDomain.SPACE]: '#1a365d',
    [ResearchDomain.AEROSPACE]: '#2d3748',
    [ResearchDomain.MATERIALS]: '#744210',
    [ResearchDomain.CHEMISTRY]: '#553c9a',
    [ResearchDomain.PHYSICS]: '#2b6cb0',
    [ResearchDomain.MANUFACTURING]: '#c53030',
    [ResearchDomain.PHARMACEUTICALS]: '#38a169',
    [ResearchDomain.ENGINEERING]: '#d69e2e'
  };
  return colors[domain] || '#4a5568';
};

export const calculateMatchScore = (
  userDomains: ResearchDomain[],
  userKeywords: string[],
  grantDomain: ResearchDomain,
  grantDescription: string
): number => {
  let score = 0;
  
  // Domain match (40% weight)
  if (userDomains.includes(grantDomain)) {
    score += 0.4;
  }
  
  // Keyword match (60% weight)
  const descriptionLower = grantDescription.toLowerCase();
  const matchingKeywords = userKeywords.filter(keyword => 
    descriptionLower.includes(keyword.toLowerCase())
  );
  
  if (userKeywords.length > 0) {
    score += (matchingKeywords.length / userKeywords.length) * 0.6;
  }
  
  return Math.min(score, 1);
};

export const generateProjectCode = (
  organizationName: string,
  projectTitle: string,
  domain: ResearchDomain
): string => {
  const orgCode = organizationName.substring(0, 3).toUpperCase();
  const domainCode = domain.substring(0, 3).toUpperCase();
  const titleCode = projectTitle
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .substring(0, 3)
    .toUpperCase();
  
  const timestamp = Date.now().toString().slice(-4);
  
  return `${orgCode}-${domainCode}-${titleCode}-${timestamp}`;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};
