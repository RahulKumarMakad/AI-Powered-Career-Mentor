import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ExtractedSkills } from '../utils/skillExtractor';

interface AppState {
  resumeText: string;
  extractedSkills: ExtractedSkills | null;
  resumeAnalysisComplete: boolean;
  jobMatchesCount: number;
  recentActivity: Array<{
    action: string;
    time: string;
    type: string;
  }>;
}

interface AppContextType {
  state: AppState;
  updateResumeData: (text: string, skills: ExtractedSkills) => void;
  updateJobMatches: (count: number) => void;
  addActivity: (activity: AppState['recentActivity'][0]) => void;
  resetApp: () => void;
}

const defaultSkills: ExtractedSkills = {
  technical: [],
  tools: [],
  languages: [],
  certifications: [],
  soft: []
};

const initialState: AppState = {
  resumeText: '',
  extractedSkills: null,
  resumeAnalysisComplete: false,
  jobMatchesCount: 0,
  recentActivity: [
    { action: 'Welcome! Upload your resume to get started', time: 'Just now', type: 'welcome' }
  ]
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const updateResumeData = (text: string, skills: ExtractedSkills) => {
    setState(prev => ({
      ...prev,
      resumeText: text,
      extractedSkills: skills,
      resumeAnalysisComplete: true
    }));
    
    // Add activity
    const activity = {
      action: `Resume analyzed successfully - Found ${skills.technical.length} technical skills`,
      time: 'Just now',
      type: 'analysis'
    };
    addActivity(activity);
  };

  const updateJobMatches = (count: number) => {
    setState(prev => ({
      ...prev,
      jobMatchesCount: count
    }));
  };

  const addActivity = (activity: AppState['recentActivity'][0]) => {
    setState(prev => ({
      ...prev,
      recentActivity: [activity, ...prev.recentActivity.slice(0, 4)] // Keep last 5 activities
    }));
  };

  const resetApp = () => {
    setState(initialState);
  };

  return (
    <AppContext.Provider
      value={{
        state,
        updateResumeData,
        updateJobMatches,
        addActivity,
        resetApp
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

