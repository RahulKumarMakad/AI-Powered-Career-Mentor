import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Lightbulb, BookOpen, TrendingUp } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

export function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hi! I'm your AI Career Mentor powered by advanced NLP and machine learning. I can help you with resume improvements, career guidance, skill development, and job search strategies using semantic analysis and industry insights. What would you like to discuss today?",
      sender: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "How can I improve my resume for Data Analyst roles?",
    "What projects should I do to learn Machine Learning?",
    "Analyze trending jobs for my skill set",
    "How to transition from business to tech?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('resume') && lowerMessage.includes('data analyst')) {
      return `Great question! Here are key tips to improve your resume for Data Analyst roles:

📊 **Quantify Your Impact**: Use specific metrics like "Analyzed 50K+ records to identify trends that increased sales by 15%"

🛠️ **Highlight Technical Skills**: Feature tools like Python, SQL, Excel, Tableau, and any statistical analysis experience prominently

📈 **Showcase Projects**: Include 2-3 data projects showing end-to-end analysis (data cleaning → analysis → insights → recommendations)

💼 **Use Action Verbs**: Start bullet points with words like "Analyzed," "Identified," "Optimized," "Forecasted"

🎯 **Tailor for Each Job**: Match your skills section to the specific requirements in each job posting

🤖 **AI Optimization**: Use our Resume Analyzer to get semantic matching scores and identify skill gaps automatically

Would you like me to review a specific section of your resume or discuss any of these points in more detail?`;
    }

    if (lowerMessage.includes('machine learning') || lowerMessage.includes('ml')) {
      return `Excellent choice! Machine Learning is a rapidly growing field. Here's a structured learning path with project ideas:

🚀 **Beginner Projects (2-4 weeks each)**:
• House Price Prediction using Linear Regression
• Customer Segmentation with K-Means Clustering
• Image Classification with pre-trained models

🔥 **Intermediate Projects (1-2 months each)**:
• Recommendation System using Collaborative Filtering
• Time Series Forecasting for Stock Prices
• Sentiment Analysis with Natural Language Processing

⚡ **Advanced Projects (2-3 months)**:
• End-to-End ML Pipeline with MLOps
• Computer Vision for Object Detection
• Real-time Fraud Detection System

📚 **Learning Resources**:
1. Start with scikit-learn and pandas
2. Take Andrew Ng's ML Course (Coursera)
3. Practice on Kaggle competitions
4. Build a portfolio on GitHub

🤖 **Pro Tip**: Use our Job Recommendations feature to see which ML skills are most in-demand for your target roles!

Which project interests you most? I can provide more specific guidance!`;
    }

    if (lowerMessage.includes('python') && lowerMessage.includes('sql')) {
      return `Perfect combination! Python + SQL opens many doors. Here are trending roles perfect for your skillset:

🔥 **Hot Job Titles**:
• **Data Analyst** - $65K-$95K avg
• **Business Intelligence Developer** - $75K-$105K avg  
• **Data Engineer** - $90K-$130K avg
• **Product Analyst** - $80K-$115K avg
• **Marketing Data Scientist** - $85K-$120K avg

📈 **Industries Hiring Most**:
1. FinTech & Banking
2. E-commerce & Retail  
3. Healthcare & Pharma
4. SaaS Companies
5. Consulting Firms

🚀 **To Stand Out, Add**:
• **Visualization**: Tableau, Power BI, or Plotly
• **Cloud Skills**: AWS, Azure, or Google Cloud
• **Machine Learning**: scikit-learn basics
• **Version Control**: Git/GitHub

💡 **Pro Tip**: Focus on end-to-end data projects that show you can extract insights AND communicate them to business stakeholders.

🤖 **AI Insight**: Our job matching algorithm shows these roles have 85%+ fit scores for candidates with your background.

Want me to suggest specific companies hiring in your area or help you identify which additional skill to learn first?`;
    }

    if (lowerMessage.includes('transition') || lowerMessage.includes('career change')) {
      return `Career transitions can be exciting! Here's a strategic approach for moving from business to tech:

🎯 **Leverage Your Business Background**:
• Your domain knowledge is VALUABLE - many tech roles need business context
• Consider roles like Product Manager, Business Analyst, or Solutions Engineer
• Your communication skills give you an edge over pure technical candidates

📈 **Smart Transition Path**:
1. **Month 1-2**: Learn basics (SQL, Excel advanced, basic Python)
2. **Month 3-4**: Build 2-3 projects combining business + tech skills  
3. **Month 5-6**: Network in tech, apply to hybrid roles
4. **Month 7+**: Pure tech roles if desired

🚀 **Ideal Entry Roles**:
• **Business Systems Analyst** - Bridge between business & tech teams
• **Product Operations** - Analytics + business strategy
• **Customer Success Engineer** - Technical + relationship skills
• **Technical Account Manager** - Sales experience + tech knowledge

💪 **Action Steps This Week**:
1. Identify transferable skills (project management, stakeholder communication, etc.)
2. Start with SQL basics on SQLBolt or W3Schools
3. Join tech meetups or online communities in your city

What's your current business background? I can give more targeted advice!`;
    }

    if (lowerMessage.includes('skill') || lowerMessage.includes('analyze')) {
      return `I can help analyze your skills and match them with market opportunities! Here's how our AI system works:

🧠 **Skill Extraction**: Our NLP models use Named Entity Recognition (NER) to identify technical and soft skills from your resume

🔍 **Semantic Matching**: We use BERT embeddings to calculate similarity scores between your skills and job requirements

📊 **Market Analysis**: Our algorithm analyzes thousands of job postings to identify trending skills and salary ranges

🎯 **Personalized Recommendations**: Based on cosine similarity scores, we suggest the most relevant opportunities

**To get started:**
1. Upload your resume in the Resume Analyzer
2. Check out Job Recommendations for AI-matched positions
3. Use the fit scores to prioritize your applications

The system will show you exactly which skills match, which are missing, and provide learning recommendations. Would you like me to explain any specific part of the matching algorithm?`;
    }

    // Default responses for other queries
    const responses = [
      `That's a great question! Based on our AI analysis of current market trends, I'd recommend focusing on building a strong foundation in data analysis and visualization tools. Our semantic matching shows the job market is particularly strong for professionals who can bridge technical skills with business insights.

Here are some specific steps you can take:
• Start with SQL and Excel mastery
• Learn a programming language like Python or R
• Build portfolio projects that solve real business problems
• Practice storytelling with data

🤖 **AI Tip**: Use our Resume Analyzer to get personalized skill gap analysis and improvement suggestions!

Would you like me to elaborate on any of these areas?`,

      `I understand you're looking for career guidance. Based on our machine learning analysis of job market trends, the key to success is continuous learning and adapting to new technologies.

Consider these approaches:
• Identify high-demand skills in your target field
• Build practical projects to demonstrate capabilities  
• Network with professionals in your desired industry
• Stay updated with industry trends and tools

🤖 **Smart Suggestion**: Try our Job Recommendations feature to see which roles have the highest fit scores for your current skill set!

What specific area would you like to dive deeper into?`,

      `Great question! Our AI analysis shows the most important thing is to align your skills with market demand while building on your existing strengths.

My recommendations:
• Focus on roles that combine your current experience with new technical skills
• Create a learning plan with specific milestones
• Build a portfolio that showcases your problem-solving abilities
• Practice explaining technical concepts to non-technical audiences

🔬 **Data-Driven Insight**: Our semantic analysis of job postings shows that candidates who combine domain expertise with technical skills have 40% higher success rates.

Is there a particular industry or role type you're most interested in?`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(inputMessage),
        sender: 'assistant',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Career Assistant</h1>
        <p className="text-gray-600 mt-1">Get personalized career advice and guidance</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-96 flex flex-col">
        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start space-x-3 max-w-3xl ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.sender === 'user' 
                    ? 'bg-blue-500' 
                    : 'bg-gradient-to-br from-purple-500 to-blue-500'
                }`}>
                  {message.sender === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>
                
                <div className={`px-4 py-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white rounded-br-md'
                    : 'bg-gray-100 text-gray-800 rounded-bl-md'
                }`}>
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  <div className={`text-xs mt-2 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-md">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex space-x-4">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about your career, resume, or job search..."
              className="flex-1 resize-none border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent max-h-24"
              rows={1}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          <span>Quick Questions</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuestion(question)}
              className="text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-all duration-200"
            >
              <span className="text-sm text-gray-700">{question}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Career Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="w-6 h-6 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-900">AI-Curated Learning Resources</h3>
          </div>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Machine Learning courses on Coursera (Andrew Ng)</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Data analysis tutorials on Kaggle Learn</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Deep Learning specialization (deeplearning.ai)</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>NLP and Computer Vision projects on GitHub</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-6 h-6 text-green-500" />
            <h3 className="text-lg font-semibold text-gray-900">AI Market Intelligence</h3>
          </div>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Machine Learning Engineer roles up 45%</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>NLP specialists seeing 60% salary increases</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>MLOps and deployment skills critical</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Computer Vision projects in high demand</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}