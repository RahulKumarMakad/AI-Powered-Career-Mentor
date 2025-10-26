import { ExtractedSkills, compareSkills, calculateJobFitScore } from '../utils/skillExtractor';
import { saveJobPostings, getJobPostings, getJobStatistics, JobPostingData } from './jobStorage';

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || '';
const RAPIDAPI_HOST = 'jsearch.p.rapidapi.com';

export interface ProcessedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  postedDate: string;
  url: string;
  employmentType: string;
  fitScore?: number;
  matchingSkills?: string[];
  missingSkills?: string[];
  recommendations?: string[];
  skills?: any;
}

export async function fetchJobsFromAPI(query: string = 'software engineer', page: number = 1): Promise<JobPostingData[]> {
  try {
    const response = await fetch(
      `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(query)}&num_pages=${page}`,
      {
        headers: {
          'X-RapidAPI-Key': RAPIDAPI_KEY,
          'X-RapidAPI-Host': RAPIDAPI_HOST,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const jobs: JobPostingData[] = data.data || [];
    
    return jobs;
  } catch (error) {
    console.error('Error fetching jobs from API:', error);
    throw error;
  }
}

function formatSalary(minSalary: number | null, maxSalary: number | null, currency: string = 'INR', period: string = 'year'): string {
  if (!minSalary && !maxSalary) {
    return 'Not specified';
  }
  
  const toRupees = (amount: number) => {
    if (currency === 'USD') {
      return amount * 83; // Approximate USD to INR conversion
    }
    return amount;
  };
  
  const formatAmount = (amount: number) => {
    if (amount >= 100000) {
      return `${(amount / 100000).toFixed(1)}L`;
    }
    if (amount >= 1000) {
      return `${(amount / 1000).toFixed(0)}K`;
    }
    return amount.toString();
  };
  
  if (minSalary && maxSalary) {
    return `₹${formatAmount(toRupees(minSalary))} - ₹${formatAmount(toRupees(maxSalary))} / ${period}`;
  } else if (minSalary) {
    return `₹${formatAmount(toRupees(minSalary))}+ / ${period}`;
  } else if (maxSalary) {
    return `Up to ₹${formatAmount(toRupees(maxSalary))} / ${period}`;
  }
  
  return 'Not specified';
}

export function processJobData(job: JobPostingData, candidateSkills?: ExtractedSkills): ProcessedJob {
  const salary = formatSalary(
    job.job_min_salary || null,
    job.job_max_salary || null,
    job.job_salary_currency || 'INR',
    job.job_salary_period || 'year'
  );
  
  const postedDate = job.job_posted_at_timestamp 
    ? new Date(job.job_posted_at_timestamp * 1000).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    : 'Recently posted';
  
  const location = job.location || 'India';
  
  const processedJob: ProcessedJob = {
    id: job.job_id,
    title: job.title,
    company: job.company_name,
    location,
    salary,
    description: job.job_description || '',
    postedDate,
    url: job.job_apply_link || '#',
    employmentType: job.job_employment_type || 'Full-time'
  };
  
  if (candidateSkills && job.job_required_skills) {
    // Extract skills from job description and required skills
    const jobSkills = {
      technical: job.job_required_skills.map(skill => skill.toLowerCase()),
      tools: [],
      languages: [],
      certifications: [],
      soft: []
    };
    
    const fitScore = calculateJobFitScore(candidateSkills, jobSkills);
    const { matching, missing } = compareSkills(candidateSkills, jobSkills);
    
    processedJob.fitScore = fitScore;
    processedJob.matchingSkills = matching;
    processedJob.missingSkills = missing;
    processedJob.recommendations = generateRecommendations(missing, job.title);
  }
  
  return processedJob;
}

function generateRecommendations(missingSkills: string[], jobTitle: string): string[] {
  const recommendations: string[] = [];
  
  const skillRecommendations: { [key: string]: string } = {
    'javascript': 'Complete JavaScript certification on freeCodeCamp or Coursera',
    'python': 'Take Python for Everybody specialization on Coursera',
    'react': 'Build a portfolio project using React',
    'node.js': 'Study Node.js fundamentals and build REST APIs',
    'sql': 'Practice SQL on LeetCode or HackerRank',
    'machine learning': 'Complete Machine Learning course by Andrew Ng',
    'aws': 'Get AWS Cloud Practitioner certification',
    'docker': 'Learn containerization with Docker fundamentals',
    'git': 'Master Git version control with GitHub',
    'mongodb': 'Complete MongoDB University courses',
    'java': 'Learn Java fundamentals and Spring framework',
    'data analysis': 'Complete Data Analysis with Python course'
  };
  
  for (const skill of missingSkills.slice(0, 3)) {
    const skillLower = skill.toLowerCase();
    if (skillRecommendations[skillLower]) {
      recommendations.push(skillRecommendations[skillLower]);
    } else {
      recommendations.push(`Study ${skill} fundamentals and best practices`);
    }
  }
  
  return recommendations;
}

export async function fetchAndStoreJobs(query: string = 'software engineer intern', maxPages: number = 2) {
  try {
    const jobs: JobPostingData[] = [];
    
    for (let page = 1; page <= maxPages; page++) {
      const jobsPage = await fetchJobsFromAPI(query, page);
      jobs.push(...jobsPage);
    }
    
    // Save to localStorage
    saveJobPostings(jobs);
    
    return jobs;
  } catch (error) {
    console.error('Error fetching and storing jobs:', error);
    throw error;
  }
}

export async function getStoredJobs(candidateSkills?: ExtractedSkills, limit: number = 20): Promise<ProcessedJob[]> {
  try {
    const jobs = getJobPostings({ limit, sortBy: 'recent' });
    
    return jobs.map(job => processJobData(job, candidateSkills));
  } catch (error) {
    console.error('Error getting stored jobs:', error);
    throw error;
  }
}

export async function getDashboardStats() {
  try {
    const stats = getJobStatistics();
    return stats;
  } catch (error) {
    console.error('Error getting dashboard stats:', error);
    throw error;
  }
}
