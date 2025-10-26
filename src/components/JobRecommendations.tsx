import React, { useState, useEffect } from 'react';
import { Search, MapPin, Clock, DollarSign, ExternalLink, Star, TrendingUp, Filter, X } from 'lucide-react';
import { fetchJobRecommendations } from '../utils/jobMatcher';
import { ExtractedSkills } from '../utils/skillExtractor';
import { ProcessedJob } from '../services/jobService';
import { useAppContext } from '../context/AppContext';

interface JobFilters {
  location: string;
  salaryRange: string;
  experienceLevel: string;
  jobType: string;
  skills: string[];
  company: string;
}

export function JobRecommendations() {
  const { state, updateJobMatches, addActivity } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [jobs, setJobs] = useState<ProcessedJob[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<ProcessedJob[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<JobFilters>({
    location: '',
    salaryRange: '',
    experienceLevel: '',
    jobType: '',
    skills: [],
    company: ''
  });

  // Use detected skills from context, or fallback to mock
  const candidateSkills: ExtractedSkills = state.extractedSkills || {
    technical: ['Python', 'Machine Learning', 'Data Analysis', 'Statistics', 'SQL'],
    tools: ['Git', 'Jupyter', 'Excel'],
    languages: ['Python', 'SQL', 'R'],
    certifications: [],
    soft: ['Communication', 'Problem Solving', 'Analytical Thinking']
  };

  const locationOptions = [
    'All Locations',
    'Remote',
    'Bangalore, Karnataka',
    'Mumbai, Maharashtra',
    'Delhi / NCR',
    'Hyderabad, Telangana',
    'Pune, Maharashtra',
    'Chennai, Tamil Nadu',
    'Kolkata, West Bengal',
    'Ahmedabad, Gujarat',
    'Noida, Uttar Pradesh',
    'Gurgaon, Haryana'
  ];

  const salaryRanges = [
    'All Salaries',
    '₹1L - ₹3L',
    '₹3L - ₹5L',
    '₹5L - ₹8L',
    '₹8L - ₹12L',
    '₹12L - ₹20L',
    '₹20L+'
  ];

  const experienceLevels = [
    'All Levels',
    'Entry Level (0-2 years)',
    'Mid Level (2-5 years)',
    'Senior Level (5-8 years)',
    'Lead/Principal (8+ years)'
  ];

  const jobTypes = [
    'All Types',
    'Full-time',
    'Part-time',
    'Contract',
    'Internship',
    'Remote'
  ];

  const popularSkills = [
    'Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'Machine Learning',
    'Data Analysis', 'AWS', 'Docker', 'Kubernetes', 'TensorFlow', 'PyTorch',
    'Tableau', 'Power BI', 'Java', 'C++', 'Git', 'MongoDB', 'PostgreSQL'
  ];

  const handleSearch = async () => {
    setIsLoading(true);
    setHasSearched(false);
    
    try {
      // Fetch job recommendations using real API data
      const { fetchAndStoreJobs, getStoredJobs } = await import('../services/jobService');
      
      // Fetch and store new jobs
      await fetchAndStoreJobs('software engineer intern india', 1);
      
      // Get stored jobs with AI matching using detected skills
      const storedJobs = await getStoredJobs(candidateSkills, 50);
      
      // Update context with job matches count
      updateJobMatches(storedJobs.length);
      
      // Add activity
      addActivity({
        action: `Found ${storedJobs.length} job matches based on your skills`,
        time: 'Just now',
        type: 'jobs'
      });
      
      setJobs(storedJobs);
      setFilteredJobs(storedJobs);
      setIsLoading(false);
      setHasSearched(true);
    } catch (error) {
      console.error('Error fetching job recommendations:', error);
      
      // Fallback to mock data if API fails
      try {
        console.log('Falling back to mock job data...');
        const jobMatches = await fetchJobRecommendations(candidateSkills);
        setJobs(jobMatches);
        setFilteredJobs(jobMatches);
        updateJobMatches(jobMatches.length);
        
        // Show notification about using mock data
        addActivity({
          action: 'Using mock job data (API key not configured)',
          time: 'Just now',
          type: 'jobs'
        });
      } catch (fallbackError) {
        console.error('Fallback also failed:', fallbackError);
        
        // Show error message
        addActivity({
          action: 'Failed to load jobs. Please check your configuration.',
          time: 'Just now',
          type: 'jobs'
        });
      }
      
      setIsLoading(false);
      setHasSearched(true);
    }
  };

  const applyFilters = () => {
    let filtered = [...jobs];

    // Location filter
    if (filters.location && filters.location !== 'All Locations') {
      filtered = filtered.filter(job => 
        job.location.toLowerCase().includes(filters.location.toLowerCase()) ||
        (filters.location === 'Remote' && job.location.toLowerCase().includes('remote'))
      );
    }

    // Salary filter
    if (filters.salaryRange && filters.salaryRange !== 'All Salaries') {
      const rangeStr = filters.salaryRange.replace(/[₹L,+]/g, '').trim();
      const [minStr, maxStr] = rangeStr.includes(' - ') ? rangeStr.split(' - ') : [rangeStr.split(' - ')[0], 'inf'];
      
      const minSalary = parseFloat(minStr) * 100000; // Convert Lakhs to actual amount
      const maxSalary = maxStr === '+' || maxStr === 'inf' ? Infinity : parseFloat(maxStr) * 100000;
      
      filtered = filtered.filter(job => {
        const jobSalaryStr = job.salary.replace(/[₹,\s]/g, '');
        const jobSalaryMatch = jobSalaryStr.match(/([\d.]+)(L|K)/g);
        
        if (jobSalaryMatch && jobSalaryMatch.length > 0) {
          const salaryValueStr = jobSalaryMatch[0].replace(/[LK]/g, '');
          const salaryValue = parseFloat(salaryValueStr);
          const multiplier = jobSalaryMatch[0].includes('L') ? 100000 : 1000;
          const jobMinSalary = salaryValue * multiplier;
          return jobMinSalary >= minSalary && (maxSalary === Infinity || jobMinSalary <= maxSalary);
        }
        return true;
      });
    }

    // Experience level filter
    if (filters.experienceLevel && filters.experienceLevel !== 'All Levels') {
      filtered = filtered.filter(job => {
        const title = job.title.toLowerCase();
        const description = job.description.toLowerCase();
        
        if (filters.experienceLevel.includes('Entry')) {
          return title.includes('junior') || title.includes('entry') || description.includes('0-2 years');
        } else if (filters.experienceLevel.includes('Mid')) {
          return !title.includes('senior') && !title.includes('lead') && !title.includes('principal');
        } else if (filters.experienceLevel.includes('Senior')) {
          return title.includes('senior') || description.includes('5+ years');
        } else if (filters.experienceLevel.includes('Lead')) {
          return title.includes('lead') || title.includes('principal') || title.includes('staff');
        }
        return true;
      });
    }

    // Company filter
    if (filters.company) {
      filtered = filtered.filter(job => 
        job.company.toLowerCase().includes(filters.company.toLowerCase())
      );
    }

    // Skills filter
    if (filters.skills.length > 0) {
      filtered = filtered.filter(job => {
        const allJobSkills = [
          ...job.skills.technical,
          ...job.skills.tools,
          ...job.skills.languages
        ].map(skill => skill.toLowerCase());
        
        return filters.skills.some(filterSkill => 
          allJobSkills.some(jobSkill => 
            jobSkill.includes(filterSkill.toLowerCase())
          )
        );
      });
    }

    setFilteredJobs(filtered);
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      salaryRange: '',
      experienceLevel: '',
      jobType: '',
      skills: [],
      company: ''
    });
    setFilteredJobs(jobs);
  };

  const toggleSkillFilter = (skill: string) => {
    setFilters(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  useEffect(() => {
    if (jobs.length > 0) {
      applyFilters();
    }
  }, [filters, jobs]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreText = (score: number) => {
    if (score >= 80) return 'Great match!';
    if (score >= 60) return 'Good fit';
    return 'Needs development';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Job Recommendations</h1>
        <p className="text-gray-600 mt-1">Find jobs that match your skills and experience</p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Find Your Perfect Job Match
          </h2>
          <p className="text-gray-600 mb-6">
            We'll analyze your resume and find the best job opportunities for you
          </p>
          
          {!hasSearched && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-blue-800">
                  📝 <strong>Note:</strong> To fetch real jobs from JSearch API, add your RapidAPI key to .env file.
                  <br />
                  Without it, the app will use mock job data for demonstration.
                </p>
              </div>
              {!state.resumeAnalysisComplete && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-yellow-800">
                    💡 <strong>Tip:</strong> Upload your resume first for better job matching results!
                  </p>
                </div>
              )}
              {state.resumeAnalysisComplete && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-green-800">
                    ✅ Using your resume skills ({state.extractedSkills?.technical.length || 0} detected) for matching!
                  </p>
                </div>
              )}
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>AI matching jobs...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Search className="w-5 h-5" />
                    <span>Find AI-Matched Jobs</span>
                  </div>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filters Section */}
      {hasSearched && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Filter Jobs</span>
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {filteredJobs.length} of {jobs.length} jobs
              </span>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Location Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <select
                    value={filters.location}
                    onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {locationOptions.map(location => (
                      <option key={location} value={location === 'All Locations' ? '' : location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Salary Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Salary Range
                  </label>
                  <select
                    value={filters.salaryRange}
                    onChange={(e) => setFilters(prev => ({ ...prev, salaryRange: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {salaryRanges.map(range => (
                      <option key={range} value={range === 'All Salaries' ? '' : range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Experience Level Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience Level
                  </label>
                  <select
                    value={filters.experienceLevel}
                    onChange={(e) => setFilters(prev => ({ ...prev, experienceLevel: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {experienceLevels.map(level => (
                      <option key={level} value={level === 'All Levels' ? '' : level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Company Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    value={filters.company}
                    onChange={(e) => setFilters(prev => ({ ...prev, company: e.target.value }))}
                    placeholder="Search companies..."
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Skills Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Required Skills
                </label>
                <div className="flex flex-wrap gap-2">
                  {popularSkills.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleSkillFilter(skill)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        filters.skills.includes(skill)
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                {filters.skills.length > 0 && (
                  <div className="mt-2 flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Selected:</span>
                    {filters.skills.map(skill => (
                      <span
                        key={skill}
                        className="inline-flex items-center space-x-1 px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                      >
                        <span>{skill}</span>
                        <button
                          onClick={() => toggleSkillFilter(skill)}
                          className="hover:bg-blue-200 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Clear Filters Button */}
              <div className="flex justify-end">
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Job Results */}
      {hasSearched && filteredJobs.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-900">
              AI-Matched Jobs ({filteredJobs.length})
            </h2>
            <div className="text-sm text-gray-500">
              Ranked by AI similarity score
            </div>
          </div>

          <div className="space-y-4">
            {filteredJobs.map((job, index) => (
              <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                  {/* Job Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {job.title}
                        </h3>
                        <p className="text-lg text-gray-700 mb-2">{job.company}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${getScoreColor(job.fitScore)}`}>
                          {job.fitScore}% Match
                        </span>
                        {index < 3 && (
                          <Star className="w-5 h-5 text-yellow-500 fill-current" />
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{job.postedDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-gray-500">{job.employmentType}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">{job.description.substring(0, 300)}...</p>

                      {/* Skills */}
                      {job.matchingSkills && job.matchingSkills.length > 0 && (
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-2">Matching Skills:</h4>
                            <div className="flex flex-wrap gap-2">
                              {job.matchingSkills.slice(0, 5).map((skill: string, i: number) => (
                                <span
                                  key={i}
                                  className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {job.missingSkills && job.missingSkills.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 mb-2">Skills to Develop:</h4>
                              <div className="flex flex-wrap gap-2">
                                {job.missingSkills.slice(0, 3).map((skill: string, i: number) => (
                                  <span
                                    key={i}
                                    className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* AI Recommendations */}
                          {job.recommendations && job.recommendations.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 mb-2">AI Recommendations:</h4>
                              <ul className="space-y-1">
                                {job.recommendations.slice(0, 2).map((rec: string, i: number) => (
                                  <li key={i} className="text-xs text-gray-600 flex items-start space-x-2">
                                    <div className="w-1 h-1 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                                    <span>{rec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        {job.fitScore !== undefined && (
                          <span className={`text-sm font-medium ${job.fitScore >= 80 ? 'text-green-600' : job.fitScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {getScoreText(job.fitScore)}
                          </span>
                        )}
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
                        >
                          <span>View Job</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Career Roadmap Suggestion */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 rounded-lg p-3">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  AI-Generated Career Roadmap
                </h3>
                <p className="text-gray-700 mb-4">
                  Based on semantic analysis of your skills and top job matches, here's your personalized roadmap:
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">
                      <strong>Short term (1-3 months):</strong> Focus on {filteredJobs.length > 0 ? filteredJobs[0].missingSkills[0] || 'core technical skills' : 'foundational skills'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">
                      <strong>Medium term (3-6 months):</strong> Build portfolio projects demonstrating expertise
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">
                      <strong>Long term (6-12 months):</strong> Pursue advanced certifications and specializations
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* No Results Message */}
      {hasSearched && filteredJobs.length === 0 && jobs.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs match your filters</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your filters or clearing them to see more results.
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}