import { ExtractedSkills, extractSkillsFromText } from './skillExtractor';

export interface ParsedResume {
  personalInfo: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
  };
  summary?: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: ExtractedSkills;
  projects: ProjectItem[];
  rawText: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  gpa?: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  technologies: string[];
  url?: string;
}

// Simulate PDF parsing with pyresparser/spaCy
export function parseResumeFile(file: File): Promise<ParsedResume> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      // Simulate parsing delay
      setTimeout(() => {
        const mockResumeText = generateMockResumeText(file.name);
        const parsedResume = parseResumeText(mockResumeText);
        resolve(parsedResume);
      }, 1500);
    };
    
    reader.readAsText(file);
  });
}

function generateMockResumeText(filename: string): string {
  // Generate realistic resume text based on filename or random selection
  const mockResumes = [
    `
    John Smith
    Data Scientist
    john.smith@email.com | (555) 123-4567 | San Francisco, CA
    
    PROFESSIONAL SUMMARY
    Experienced Data Scientist with 5+ years in machine learning, statistical analysis, and data visualization. 
    Proven track record of building predictive models that increased revenue by 25% and reduced costs by 15%.
    
    EXPERIENCE
    Senior Data Scientist | TechCorp Inc | 2021 - Present
    • Developed machine learning models using Python, scikit-learn, and TensorFlow
    • Built recommendation systems serving 1M+ users with 95% accuracy
    • Led cross-functional team of 5 engineers and analysts
    • Implemented A/B testing framework reducing experiment time by 40%
    
    Data Analyst | StartupXYZ | 2019 - 2021
    • Analyzed customer behavior data using SQL and Python
    • Created Tableau dashboards for executive reporting
    • Performed statistical analysis to identify growth opportunities
    • Collaborated with product team to define KPIs and metrics
    
    EDUCATION
    Master of Science in Data Science | Stanford University | 2019
    Bachelor of Science in Computer Science | UC Berkeley | 2017
    
    TECHNICAL SKILLS
    Programming: Python, R, SQL, JavaScript
    Machine Learning: scikit-learn, TensorFlow, PyTorch, XGBoost
    Data Visualization: Tableau, matplotlib, seaborn, D3.js
    Databases: PostgreSQL, MongoDB, Redis
    Cloud: AWS (S3, EC2, Lambda), Google Cloud Platform
    Tools: Git, Docker, Jupyter, Apache Spark
    
    PROJECTS
    Customer Churn Prediction Model
    • Built ensemble model achieving 92% accuracy in predicting customer churn
    • Technologies: Python, XGBoost, feature engineering, cross-validation
    
    Real-time Recommendation Engine
    • Developed collaborative filtering system for e-commerce platform
    • Technologies: Python, Apache Spark, Redis, microservices architecture
    `,
    `
    Sarah Johnson
    Machine Learning Engineer
    sarah.johnson@email.com | (555) 987-6543 | Seattle, WA
    
    PROFESSIONAL SUMMARY
    Machine Learning Engineer with expertise in deep learning, computer vision, and MLOps.
    Experience deploying ML models at scale serving millions of requests per day.
    
    EXPERIENCE
    ML Engineer | AI Innovations | 2020 - Present
    • Deployed computer vision models using PyTorch and Docker
    • Built MLOps pipeline with Kubernetes and CI/CD
    • Optimized model inference reducing latency by 60%
    • Mentored junior engineers on ML best practices
    
    Software Engineer | DataFlow Corp | 2018 - 2020
    • Developed data processing pipelines using Apache Spark
    • Built REST APIs with Python Flask and FastAPI
    • Implemented monitoring and logging for production systems
    
    EDUCATION
    Master of Science in Computer Science | University of Washington | 2018
    Bachelor of Engineering in Software Engineering | Georgia Tech | 2016
    
    TECHNICAL SKILLS
    Programming: Python, Java, C++, Go
    ML Frameworks: PyTorch, TensorFlow, Hugging Face
    MLOps: Docker, Kubernetes, MLflow, Airflow
    Cloud: AWS, Azure, Google Cloud
    Databases: PostgreSQL, MongoDB, Elasticsearch
    
    CERTIFICATIONS
    AWS Certified Machine Learning - Specialty
    Google Cloud Professional ML Engineer
    
    PROJECTS
    Object Detection System
    • Built YOLO-based detection system for autonomous vehicles
    • Technologies: PyTorch, OpenCV, CUDA, model optimization
    
    NLP Chatbot Platform
    • Developed conversational AI using transformer models
    • Technologies: Hugging Face, BERT, FastAPI, Redis
    `
  ];
  
  return mockResumes[Math.floor(Math.random() * mockResumes.length)];
}

function parseResumeText(text: string): ParsedResume {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  
  // Extract personal information
  const personalInfo = extractPersonalInfo(lines);
  
  // Extract sections
  const sections = extractSections(text);
  
  // Extract skills using NLP
  const skills = extractSkillsFromText(text);
  
  // Parse experience
  const experience = parseExperience(sections.experience || '');
  
  // Parse education
  const education = parseEducation(sections.education || '');
  
  // Parse projects
  const projects = parseProjects(sections.projects || '');
  
  return {
    personalInfo,
    summary: sections.summary,
    experience,
    education,
    skills,
    projects,
    rawText: text
  };
}

function extractPersonalInfo(lines: string[]) {
  const personalInfo: any = {};
  
  // Extract name (usually first non-empty line)
  if (lines.length > 0) {
    personalInfo.name = lines[0];
  }
  
  // Extract email
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
  const emailMatch = lines.join(' ').match(emailRegex);
  if (emailMatch) {
    personalInfo.email = emailMatch[0];
  }
  
  // Extract phone
  const phoneRegex = /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const phoneMatch = lines.join(' ').match(phoneRegex);
  if (phoneMatch) {
    personalInfo.phone = phoneMatch[0];
  }
  
  return personalInfo;
}

function extractSections(text: string) {
  const sections: any = {};
  
  const sectionRegex = /(PROFESSIONAL SUMMARY|SUMMARY|EXPERIENCE|EDUCATION|TECHNICAL SKILLS|SKILLS|PROJECTS|CERTIFICATIONS)/gi;
  const matches = [...text.matchAll(sectionRegex)];
  
  for (let i = 0; i < matches.length; i++) {
    const currentMatch = matches[i];
    const nextMatch = matches[i + 1];
    
    const sectionName = currentMatch[1].toLowerCase().replace(/\s+/g, '_');
    const startIndex = currentMatch.index! + currentMatch[0].length;
    const endIndex = nextMatch ? nextMatch.index! : text.length;
    
    sections[sectionName] = text.substring(startIndex, endIndex).trim();
  }
  
  return sections;
}

function parseExperience(experienceText: string): ExperienceItem[] {
  if (!experienceText) return [];
  
  const experiences: ExperienceItem[] = [];
  const jobBlocks = experienceText.split(/(?=\w+.*\|.*\|)/);
  
  for (const block of jobBlocks) {
    if (block.trim()) {
      const lines = block.split('\n').map(l => l.trim()).filter(l => l);
      if (lines.length > 0) {
        const headerParts = lines[0].split('|').map(p => p.trim());
        if (headerParts.length >= 3) {
          const achievements = lines.slice(1)
            .filter(line => line.startsWith('•'))
            .map(line => line.substring(1).trim());
          
          experiences.push({
            title: headerParts[0],
            company: headerParts[1],
            duration: headerParts[2],
            description: lines.slice(1).join(' '),
            achievements
          });
        }
      }
    }
  }
  
  return experiences;
}

function parseEducation(educationText: string): EducationItem[] {
  if (!educationText) return [];
  
  const education: EducationItem[] = [];
  const lines = educationText.split('\n').map(l => l.trim()).filter(l => l);
  
  for (const line of lines) {
    const parts = line.split('|').map(p => p.trim());
    if (parts.length >= 3) {
      education.push({
        degree: parts[0],
        institution: parts[1],
        year: parts[2]
      });
    }
  }
  
  return education;
}

function parseProjects(projectsText: string): ProjectItem[] {
  if (!projectsText) return [];
  
  const projects: ProjectItem[] = [];
  const projectBlocks = projectsText.split(/(?=\w+.*\n•)/);
  
  for (const block of projectBlocks) {
    if (block.trim()) {
      const lines = block.split('\n').map(l => l.trim()).filter(l => l);
      if (lines.length > 0) {
        const name = lines[0];
        const description = lines.slice(1).join(' ');
        
        // Extract technologies from description
        const techMatch = description.match(/Technologies?:\s*([^•\n]+)/i);
        const technologies = techMatch 
          ? techMatch[1].split(',').map(t => t.trim())
          : [];
        
        projects.push({
          name,
          description,
          technologies
        });
      }
    }
  }
  
  return projects;
}