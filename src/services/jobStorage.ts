// Client-side storage for jobs (using localStorage)
// In production, replace this with actual backend API calls

export interface JobPostingData {
  job_id: string;
  title: string;
  company_name: string;
  location: string;
  job_employment_type: string;
  job_apply_link: string;
  job_description: string;
  job_posted_at_timestamp: number;
  job_salary_currency: string;
  job_salary_period: string;
  job_min_salary: number;
  job_max_salary: number;
  job_required_skills?: string[];
  job_required_experience?: {
    no_experience_required: boolean;
    experience_mentioned: number;
    experience_preferred: number;
    no_mention_experience: boolean;
  };
  job_highlights: {
    Qualifications?: string[];
    Responsibilities?: string[];
    Benefits?: string[];
  };
  fitScore?: number;
  matchingSkills?: string[];
  missingSkills?: string[];
  recommendations?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const STORAGE_KEY = 'job_postings_data';

export function saveJobPostings(jobs: JobPostingData[]) {
  try {
    const existingJobs: JobPostingData[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const jobMap = new Map(existingJobs.map(job => [job.job_id, job]));
    
    // Update or add new jobs
    for (const job of jobs) {
      jobMap.set(job.job_id, {
        ...job,
        updatedAt: new Date()
      });
    }
    
    const allJobs = Array.from(jobMap.values());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allJobs));
    
    console.log(`Saved ${jobs.length} job postings to localStorage`);
    return allJobs;
  } catch (error) {
    console.error('Error saving job postings:', error);
    throw error;
  }
}

export function getJobPostings(filters?: {
  limit?: number;
  sortBy?: string;
  experienceLevel?: string;
}): JobPostingData[] {
  try {
    const jobs: JobPostingData[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    
    let filtered = [...jobs];
    
    if (filters?.experienceLevel) {
      // Add experience level filtering logic
      filtered = filtered.filter(job => {
        if (!job.job_required_experience) return true;
        const experience = job.job_required_experience.experience_mentioned || 0;
        return experience <= parseInt(filters.experienceLevel);
      });
    }
    
    if (filters?.sortBy === 'recent') {
      filtered.sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();
        return dateB - dateA;
      });
    }
    
    if (filters?.limit) {
      filtered = filtered.slice(0, filters.limit);
    }
    
    return filtered;
  } catch (error) {
    console.error('Error fetching job postings:', error);
    return [];
  }
}

export function getJobStatistics() {
  try {
    const jobs: JobPostingData[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    
    const totalJobs = jobs.length;
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    
    const recentJobs = jobs.filter(job => {
      const createdAt = new Date(job.createdAt || 0).getTime();
      return createdAt >= weekAgo;
    }).length;
    
    const fullTimeJobs = jobs.filter(job => 
      job.job_employment_type?.toUpperCase().includes('FULLTIME')
    ).length;
    
    const remoteJobs = jobs.filter(job => 
      job.location?.toLowerCase().includes('remote')
    ).length;
    
    return {
      totalJobs,
      recentJobs,
      fullTimeJobs,
      remoteJobs
    };
  } catch (error) {
    console.error('Error fetching job statistics:', error);
    return {
      totalJobs: 0,
      recentJobs: 0,
      fullTimeJobs: 0,
      remoteJobs: 0
    };
  }
}

