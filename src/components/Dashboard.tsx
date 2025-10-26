import React, { useState, useEffect } from 'react';
import { TrendingUp, FileText, Target, BookOpen, Award } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function Dashboard() {
  const { state, addActivity } = useAppContext();
  const [stats, setStats] = useState([
    { label: 'Total Jobs', value: '0', icon: FileText, color: 'bg-green-500' },
    { label: 'Job Matches', value: '0', icon: TrendingUp, color: 'bg-blue-500' },
    { label: 'Skills Detected', value: '0', icon: Target, color: 'bg-orange-500' },
    { label: 'Resume Analysis', value: 'Pending', icon: BookOpen, color: 'bg-purple-500' },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { getDashboardStats } = await import('../services/jobService');
        const jobStats = await getDashboardStats();
        
        // Calculate skills count from context
        const skillsCount = state.extractedSkills 
          ? state.extractedSkills.technical.length + 
            state.extractedSkills.tools.length + 
            state.extractedSkills.languages.length
          : 0;
        
        setStats([
          { label: 'Total Jobs', value: jobStats.totalJobs.toString(), icon: FileText, color: 'bg-green-500' },
          { label: 'Job Matches', value: state.jobMatchesCount.toString(), icon: TrendingUp, color: 'bg-blue-500' },
          { label: 'Skills Detected', value: skillsCount.toString(), icon: Target, color: 'bg-orange-500' },
          { label: 'Resume Analysis', value: state.resumeAnalysisComplete ? 'Complete' : 'Pending', icon: BookOpen, color: 'bg-purple-500' },
        ]);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      }
    };

    fetchStats();
  }, [state.jobMatchesCount, state.extractedSkills, state.resumeAnalysisComplete]);

  // Dynamic skill progress based on detected skills
  const getSkillProgress = () => {
    if (!state.extractedSkills || state.extractedSkills.technical.length === 0) {
      return [
        { skill: 'Upload resume to see your skills', progress: 0 }
      ];
    }
    
    // Show detected technical skills with assumed proficiency
    const technicalSkills = state.extractedSkills.technical.slice(0, 4);
    return technicalSkills.map(skill => {
      // Assign random progress for demo (in real app, this would be from user input or historical data)
      const progress = 60 + Math.floor(Math.random() * 30);
      return { skill, progress };
    });
  };

  const skillProgress = getSkillProgress();
  const recentActivity = state.recentActivity;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Track your career progress and get personalized recommendations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} rounded-lg p-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Progress */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Skill Development</h2>
          <div className="space-y-4">
            {skillProgress.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{item.skill}</span>
                  <span className="text-gray-500">{item.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`
                  w-2 h-2 rounded-full mt-2 flex-shrink-0
                  ${activity.type === 'analysis' ? 'bg-blue-500' : 
                    activity.type === 'jobs' ? 'bg-green-500' :
                    activity.type === 'learning' ? 'bg-purple-500' : 'bg-orange-500'}
                `} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <FileText className="w-6 h-6 text-blue-500" />
            <span className="font-medium text-gray-700">Analyze New Resume</span>
          </button>
          <button className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <Target className="w-6 h-6 text-green-500" />
            <span className="font-medium text-gray-700">Find Job Matches</span>
          </button>
          <button className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <Award className="w-6 h-6 text-purple-500" />
            <span className="font-medium text-gray-700">Get Career Advice</span>
          </button>
        </div>
      </div>
    </div>
  );
}