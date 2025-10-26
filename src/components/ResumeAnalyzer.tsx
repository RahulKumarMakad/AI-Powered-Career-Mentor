import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, XCircle, TrendingUp, BookOpen } from 'lucide-react';
import { parseResumeFile, ParsedResume } from '../utils/resumeParser';
import { extractSkillsFromText, ExtractedSkills, calculateJobFitScore, compareSkills } from '../utils/skillExtractor';
import { useAppContext } from '../context/AppContext';

export function ResumeAnalyzer() {
  const { updateResumeData, addActivity } = useAppContext();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [parsedResume, setParsedResume] = useState<ParsedResume | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResumeFile(file);
      handleResumeUpload(file);
    }
  };

  const handleResumeUpload = async (file: File) => {
    setIsParsing(true);
    try {
      const parsed = await parseResumeFile(file);
      setParsedResume(parsed);
      
      // Update context with resume data
      const resumeText = parsed.rawText || JSON.stringify(parsed);
      updateResumeData(resumeText, parsed.skills);
      
      // Add activity
      addActivity({
        action: `Resume uploaded and parsed - ${parsed.skills.technical.length} technical skills detected`,
        time: 'Just now',
        type: 'resume'
      });
    } catch (error) {
      console.error('Error parsing resume:', error);
    } finally {
      setIsParsing(false);
    }
  };

  const handleAnalyze = async () => {
    if (!parsedResume || !jobDescription.trim()) {
      return;
    }

    setIsAnalyzing(true);
    
    // Extract skills from job description
    const jobSkills = extractSkillsFromText(jobDescription);
    
    // Calculate job fit score using embedding similarity
    const jobFitScore = calculateJobFitScore(parsedResume.skills, jobSkills);
    
    // Compare skills to find matches and gaps
    const { matching, missing } = compareSkills(parsedResume.skills, jobSkills);
    
    setTimeout(() => {
      setAnalysisResult({
        jobFitScore,
        matchingSkills: matching,
        missingSkills: missing,
        resumeImprovements: [
          'Quantify achievements with specific metrics and percentages',
          'Add more technical projects showcasing end-to-end solutions',
          'Include relevant certifications to strengthen credibility',
          'Highlight experience with industry-standard tools and frameworks',
          'Use action verbs to describe accomplishments and impact'
        ],
        recommendedCourses: [
          ...missing.slice(0, 3).map(skill => `${skill} Fundamentals Course`),
          'Advanced Analytics and Visualization',
          'Industry-Specific Domain Knowledge'
        ]
      });
      setIsAnalyzing(false);
    }, 1500);
  };

  const resetAnalysis = () => {
    setAnalysisResult(null);
    setResumeFile(null);
    setParsedResume(null);
    setJobDescription('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Resume Analyzer</h1>
        <p className="text-gray-600 mt-1">Upload your resume and compare it with job requirements</p>
      </div>

      {!analysisResult ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Resume Upload */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Resume</h2>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                onChange={handleFileUpload}
                accept=".pdf,.doc,.docx"
                className="hidden"
                id="resume-upload"
              />
              <label htmlFor="resume-upload" className="cursor-pointer">
                {isParsing ? (
                  <div className="w-12 h-12 mx-auto mb-4 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                )}
                <p className="text-lg font-medium text-gray-700 mb-2">
                  {isParsing ? 'Parsing resume...' : resumeFile ? resumeFile.name : 'Drop your resume here'}
                </p>
                <p className="text-sm text-gray-500">
                  {isParsing ? 'Extracting skills and experience...' : resumeFile ? 'Click to change file' : 'PDF, DOC, or DOCX files accepted'}
                </p>
              </label>
            </div>

            {parsedResume && (
              <div className="mt-4 flex items-center space-x-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">
                  Resume parsed successfully - {parsedResume.skills.technical.length + parsedResume.skills.tools.length} skills detected
                </span>
              </div>
            )}

            {/* Show parsed skills preview */}
            {parsedResume && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Detected Skills:</h4>
                <div className="flex flex-wrap gap-2">
                  {[...parsedResume.skills.technical, ...parsedResume.skills.tools].slice(0, 8).map((skill, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                  {parsedResume.skills.technical.length + parsedResume.skills.tools.length > 8 && (
                    <span className="px-2 py-1 bg-gray-200 text-gray-600 rounded text-xs">
                      +{parsedResume.skills.technical.length + parsedResume.skills.tools.length - 8} more
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Job Description */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
            
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            
            {jobDescription && (
              <div className="mt-4 flex items-center space-x-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Job description added</span>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* Analysis Button */}
      {!analysisResult && (
        <div className="flex justify-center">
          <button
            onClick={handleAnalyze}
            disabled={!parsedResume || !jobDescription.trim() || isAnalyzing || isParsing}
            className={`
              px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200
              ${(!parsedResume || !jobDescription.trim() || isParsing) 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'
              }
            `}
          >
            {isAnalyzing ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Analyzing with AI...</span>
              </div>
            ) : isParsing ? (
              'Parsing Resume...'
            ) : (
              'Analyze with AI'
            )}
          </button>
        </div>
      )}

      {/* Analysis Results */}
      {analysisResult && (
        <div className="space-y-6">
          {/* Job Fit Score */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Job Fit Score</h2>
              <div className="relative inline-flex items-center justify-center w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - analysisResult.jobFitScore / 100)}`}
                    className="text-blue-500 transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-gray-900">{analysisResult.jobFitScore}%</span>
                </div>
              </div>
              <p className="text-gray-600 mt-4">Strong match! You meet most of the requirements.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Matching Skills */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center space-x-2 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-xl font-semibold text-gray-900">Matching Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysisResult.matchingSkills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center space-x-2 mb-4">
                <XCircle className="w-6 h-6 text-red-500" />
                <h3 className="text-xl font-semibold text-gray-900">Missing Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysisResult.missingSkills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Resume Improvements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-500" />
              <h3 className="text-xl font-semibold text-gray-900">Resume Improvement Suggestions</h3>
            </div>
            <ul className="space-y-3">
              {analysisResult.resumeImprovements.map((improvement: string, index: number) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Courses */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="w-6 h-6 text-purple-500" />
              <h3 className="text-xl font-semibold text-gray-900">Recommended Courses</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {analysisResult.recommendedCourses.map((course: string, index: number) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <h4 className="font-medium text-gray-900 mb-2">{course}</h4>
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    View Course →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <div className="text-center">
            <button
              onClick={resetAnalysis}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Analyze Another Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
}