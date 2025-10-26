import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ResumeAnalyzer } from './components/ResumeAnalyzer';
import { JobRecommendations } from './components/JobRecommendations';
import { ChatAssistant } from './components/ChatAssistant';

type ActiveView = 'dashboard' | 'analyzer' | 'jobs' | 'chat';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'analyzer':
        return <ResumeAnalyzer />;
      case 'jobs':
        return <JobRecommendations />;
      case 'chat':
        return <ChatAssistant />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex">
          <Sidebar 
            activeView={activeView} 
            onViewChange={setActiveView}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          
          <main className="flex-1 lg:ml-64">
            <div className="p-4 lg:p-8">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;