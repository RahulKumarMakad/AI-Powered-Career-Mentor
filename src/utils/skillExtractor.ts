// Skill extraction utilities using NLP techniques
export interface ExtractedSkills {
  technical: string[];
  soft: string[];
  certifications: string[];
  tools: string[];
  languages: string[];
}

export interface SkillMatch {
  skill: string;
  confidence: number;
  category: 'technical' | 'soft' | 'certification' | 'tool' | 'language';
}

// Common skill databases for matching
const TECHNICAL_SKILLS = [
  'Python', 'JavaScript', 'Java', 'C++', 'SQL', 'R', 'MATLAB', 'Scala',
  'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'AI',
  'Data Analysis', 'Statistics', 'Linear Algebra', 'Calculus',
  'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy',
  'React', 'Angular', 'Vue.js', 'Node.js', 'Express', 'Django', 'Flask',
  'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Git',
  'Tableau', 'Power BI', 'Excel', 'SPSS', 'SAS', 'Apache Spark',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch'
];

const SOFT_SKILLS = [
  'Leadership', 'Communication', 'Teamwork', 'Problem Solving',
  'Critical Thinking', 'Project Management', 'Time Management',
  'Adaptability', 'Creativity', 'Analytical Thinking', 'Collaboration',
  'Presentation', 'Negotiation', 'Strategic Planning', 'Decision Making'
];

const CERTIFICATIONS = [
  'AWS Certified', 'Google Cloud Certified', 'Microsoft Certified',
  'PMP', 'Scrum Master', 'Six Sigma', 'CISSP', 'CompTIA',
  'Tableau Certified', 'Salesforce Certified', 'Oracle Certified'
];

// Simulate NER and skill extraction from resume text
export function extractSkillsFromText(text: string): ExtractedSkills {
  const normalizedText = text.toLowerCase();
  
  const technical = TECHNICAL_SKILLS.filter(skill => 
    normalizedText.includes(skill.toLowerCase())
  );
  
  const soft = SOFT_SKILLS.filter(skill => 
    normalizedText.includes(skill.toLowerCase())
  );
  
  const certifications = CERTIFICATIONS.filter(cert => 
    normalizedText.includes(cert.toLowerCase())
  );
  
  // Extract programming languages
  const languages = ['Python', 'JavaScript', 'Java', 'C++', 'R', 'SQL', 'MATLAB']
    .filter(lang => normalizedText.includes(lang.toLowerCase()));
  
  // Extract tools
  const tools = ['Tableau', 'Excel', 'Power BI', 'Git', 'Docker', 'AWS', 'Azure']
    .filter(tool => normalizedText.includes(tool.toLowerCase()));
  
  return {
    technical: [...new Set(technical)],
    soft: [...new Set(soft)],
    certifications: [...new Set(certifications)],
    tools: [...new Set(tools)],
    languages: [...new Set(languages)]
  };
}

// Simulate BERT/SBERT embedding similarity
export function calculateSkillSimilarity(skill1: string, skill2: string): number {
  // Simplified similarity calculation
  const s1 = skill1.toLowerCase();
  const s2 = skill2.toLowerCase();
  
  if (s1 === s2) return 1.0;
  
  // Check for partial matches and synonyms
  const synonyms: { [key: string]: string[] } = {
    'python': ['py', 'python3'],
    'javascript': ['js', 'node.js', 'nodejs'],
    'machine learning': ['ml', 'artificial intelligence', 'ai'],
    'data analysis': ['data analytics', 'analytics'],
    'sql': ['database', 'mysql', 'postgresql'],
    'tableau': ['data visualization', 'dataviz'],
    'aws': ['amazon web services', 'cloud computing'],
    'react': ['reactjs', 'react.js']
  };
  
  // Check synonyms
  for (const [key, values] of Object.entries(synonyms)) {
    if ((s1.includes(key) && values.some(v => s2.includes(v))) ||
        (s2.includes(key) && values.some(v => s1.includes(v)))) {
      return 0.8;
    }
  }
  
  // Jaccard similarity for partial matches
  const words1 = s1.split(' ');
  const words2 = s2.split(' ');
  const intersection = words1.filter(w => words2.includes(w));
  const union = [...new Set([...words1, ...words2])];
  
  return intersection.length / union.length;
}

// Calculate job fit score using cosine similarity approach
export function calculateJobFitScore(
  candidateSkills: ExtractedSkills,
  jobSkills: ExtractedSkills
): number {
  const allCandidateSkills = [
    ...candidateSkills.technical,
    ...candidateSkills.tools,
    ...candidateSkills.languages,
    ...candidateSkills.certifications
  ];
  
  const allJobSkills = [
    ...jobSkills.technical,
    ...jobSkills.tools,
    ...jobSkills.languages,
    ...jobSkills.certifications
  ];
  
  if (allJobSkills.length === 0) return 0;
  
  let totalSimilarity = 0;
  let matchCount = 0;
  
  for (const jobSkill of allJobSkills) {
    let maxSimilarity = 0;
    
    for (const candidateSkill of allCandidateSkills) {
      const similarity = calculateSkillSimilarity(jobSkill, candidateSkill);
      maxSimilarity = Math.max(maxSimilarity, similarity);
    }
    
    totalSimilarity += maxSimilarity;
    if (maxSimilarity > 0.7) matchCount++;
  }
  
  // Weighted score: 70% based on average similarity, 30% on match percentage
  const avgSimilarity = totalSimilarity / allJobSkills.length;
  const matchPercentage = matchCount / allJobSkills.length;
  
  return Math.round((avgSimilarity * 0.7 + matchPercentage * 0.3) * 100);
}

// Find matching and missing skills
export function compareSkills(
  candidateSkills: ExtractedSkills,
  jobSkills: ExtractedSkills
) {
  const allCandidateSkills = [
    ...candidateSkills.technical,
    ...candidateSkills.tools,
    ...candidateSkills.languages,
    ...candidateSkills.certifications
  ];
  
  const allJobSkills = [
    ...jobSkills.technical,
    ...jobSkills.tools,
    ...jobSkills.languages,
    ...jobSkills.certifications
  ];
  
  const matching: string[] = [];
  const missing: string[] = [];
  
  for (const jobSkill of allJobSkills) {
    let found = false;
    
    for (const candidateSkill of allCandidateSkills) {
      if (calculateSkillSimilarity(jobSkill, candidateSkill) > 0.7) {
        matching.push(jobSkill);
        found = true;
        break;
      }
    }
    
    if (!found) {
      missing.push(jobSkill);
    }
  }
  
  return {
    matching: [...new Set(matching)],
    missing: [...new Set(missing)]
  };
}