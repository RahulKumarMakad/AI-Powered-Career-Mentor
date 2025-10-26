import { ExtractedSkills, extractSkillsFromText, calculateJobFitScore, compareSkills } from './skillExtractor';

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  requirements: string;
  postedDate: string;
  url: string;
  skills: ExtractedSkills;
}

export interface JobMatch extends JobPosting {
  fitScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  recommendations: string[];
}

// Simulate LinkedIn job data collection
export function generateJobPostings(): JobPosting[] {
  const jobTemplates = [
    {
      title: "Senior Data Scientist",
      company: "TechFlow Analytics",
      location: "San Francisco, CA",
      salary: "$120k - $160k",
      description: "Join our data science team to build ML models that drive business insights. You'll work with large datasets, develop predictive models, and collaborate with cross-functional teams.",
      requirements: "PhD/MS in Computer Science, Statistics, or related field. 5+ years experience in machine learning, Python, SQL, TensorFlow, AWS. Strong communication skills.",
      skills: {
        technical: ['Machine Learning', 'Python', 'SQL', 'Statistics', 'TensorFlow', 'Deep Learning'],
        tools: ['AWS', 'Git', 'Jupyter'],
        languages: ['Python', 'R', 'SQL'],
        certifications: ['AWS Certified'],
        soft: ['Communication', 'Problem Solving', 'Analytical Thinking']
      }
    },
    {
      title: "Machine Learning Engineer",
      company: "AI Innovations Corp",
      location: "Remote",
      salary: "$100k - $140k",
      description: "Build and deploy ML systems at scale. Work on computer vision, NLP, and recommendation systems serving millions of users.",
      requirements: "BS/MS in Engineering or Computer Science. Experience with PyTorch, Docker, Kubernetes, MLOps. Strong software engineering background.",
      skills: {
        technical: ['Machine Learning', 'Python', 'Computer Vision', 'NLP', 'MLOps'],
        tools: ['PyTorch', 'Docker', 'Kubernetes', 'Git'],
        languages: ['Python', 'Java'],
        certifications: [],
        soft: ['Teamwork', 'Problem Solving', 'Adaptability']
      }
    },
    {
      title: "Data Analyst",
      company: "RetailMax Solutions",
      location: "New York, NY",
      salary: "$70k - $90k",
      description: "Analyze customer data to drive business decisions. Create dashboards, perform statistical analysis, and present insights to stakeholders.",
      requirements: "Bachelor's degree in Analytics, Statistics, or Business. 2+ years experience with SQL, Excel, Tableau. Strong presentation skills.",
      skills: {
        technical: ['Data Analysis', 'Statistics', 'SQL'],
        tools: ['Tableau', 'Excel', 'Power BI'],
        languages: ['SQL', 'Python'],
        certifications: ['Tableau Certified'],
        soft: ['Communication', 'Presentation', 'Analytical Thinking']
      }
    },
    {
      title: "Business Intelligence Developer",
      company: "FinanceFirst Bank",
      location: "Chicago, IL",
      salary: "$85k - $110k",
      description: "Design and maintain BI solutions for financial reporting. Build ETL pipelines, create data warehouses, and develop executive dashboards.",
      requirements: "BS in Computer Science or related field. Experience with SQL Server, SSIS, Power BI, data warehousing concepts.",
      skills: {
        technical: ['Data Analysis', 'SQL', 'ETL', 'Data Warehousing'],
        tools: ['Power BI', 'SQL Server', 'SSIS'],
        languages: ['SQL', 'Python'],
        certifications: ['Microsoft Certified'],
        soft: ['Problem Solving', 'Attention to Detail', 'Project Management']
      }
    },
    {
      title: "AI Research Scientist",
      company: "DeepMind Labs",
      location: "Boston, MA",
      salary: "$140k - $180k",
      description: "Conduct cutting-edge research in artificial intelligence. Publish papers, develop novel algorithms, and push the boundaries of AI.",
      requirements: "PhD in AI, ML, or related field. Publications in top-tier conferences. Experience with deep learning, reinforcement learning, research methodology.",
      skills: {
        technical: ['Deep Learning', 'Machine Learning', 'AI', 'Research', 'Reinforcement Learning'],
        tools: ['TensorFlow', 'PyTorch', 'Git'],
        languages: ['Python', 'C++'],
        certifications: [],
        soft: ['Critical Thinking', 'Creativity', 'Communication']
      }
    },
    {
      title: "Product Data Analyst",
      company: "SocialConnect Inc",
      location: "Seattle, WA",
      salary: "$80k - $105k",
      description: "Drive product decisions through data analysis. Work with product managers to define metrics, run A/B tests, and measure feature impact.",
      requirements: "Bachelor's in Analytics or related field. Experience with A/B testing, product analytics, SQL, Python. Understanding of statistical methods.",
      skills: {
        technical: ['Data Analysis', 'Statistics', 'A/B Testing', 'Product Analytics'],
        tools: ['SQL', 'Python', 'Tableau', 'Git'],
        languages: ['SQL', 'Python', 'R'],
        certifications: [],
        soft: ['Analytical Thinking', 'Communication', 'Collaboration']
      }
    }
  ];

  return jobTemplates.map((template, index) => ({
    id: `job_${index + 1}`,
    ...template,
    postedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    url: `https://linkedin.com/jobs/${1000 + index}`
  }));
}

// Match candidate skills against job postings
export function matchJobsToCandidate(
  candidateSkills: ExtractedSkills,
  jobPostings: JobPosting[]
): JobMatch[] {
  const matches: JobMatch[] = jobPostings.map(job => {
    const fitScore = calculateJobFitScore(candidateSkills, job.skills);
    const { matching, missing } = compareSkills(candidateSkills, job.skills);
    
    // Generate recommendations based on missing skills
    const recommendations = generateRecommendations(missing, job.title);
    
    return {
      ...job,
      fitScore,
      matchingSkills: matching,
      missingSkills: missing,
      recommendations
    };
  });

  // Sort by fit score (highest first)
  return matches.sort((a, b) => b.fitScore - a.fitScore);
}

function generateRecommendations(missingSkills: string[], jobTitle: string): string[] {
  const recommendations: string[] = [];
  
  const skillRecommendations: { [key: string]: string } = {
    'TensorFlow': 'Complete the TensorFlow Developer Certificate course',
    'PyTorch': 'Take the Deep Learning with PyTorch specialization',
    'AWS': 'Get AWS Cloud Practitioner certification',
    'Docker': 'Learn containerization with Docker fundamentals course',
    'Kubernetes': 'Study Kubernetes basics for container orchestration',
    'Tableau': 'Earn Tableau Desktop Specialist certification',
    'Power BI': 'Complete Microsoft Power BI Data Analyst certification',
    'Deep Learning': 'Take Andrew Ng\'s Deep Learning specialization',
    'Computer Vision': 'Study OpenCV and computer vision fundamentals',
    'NLP': 'Learn natural language processing with spaCy and NLTK',
    'MLOps': 'Study ML deployment and MLOps best practices',
    'Statistics': 'Strengthen statistical foundations with Khan Academy',
    'R': 'Learn R programming for statistical analysis'
  };
  
  for (const skill of missingSkills.slice(0, 3)) { // Top 3 missing skills
    if (skillRecommendations[skill]) {
      recommendations.push(skillRecommendations[skill]);
    } else {
      recommendations.push(`Study ${skill} fundamentals and best practices`);
    }
  }
  
  // Add role-specific recommendations
  if (jobTitle.toLowerCase().includes('senior') || jobTitle.toLowerCase().includes('lead')) {
    recommendations.push('Develop leadership and mentoring skills');
  }
  
  if (jobTitle.toLowerCase().includes('research')) {
    recommendations.push('Build a portfolio of research projects and publications');
  }
  
  return recommendations;
}

// Simulate real-time job fetching
export async function fetchJobRecommendations(candidateSkills: ExtractedSkills): Promise<JobMatch[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const jobPostings = generateJobPostings();
  return matchJobsToCandidate(candidateSkills, jobPostings);
}