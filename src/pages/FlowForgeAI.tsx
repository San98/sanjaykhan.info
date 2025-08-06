import { useState } from 'react';
import { ArrowLeft, Star, CheckCircle, Users, BookOpen, Zap, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import RetellChatAgent from '@/components/RetellChatAgent';
import { Link } from 'react-router-dom';

const FlowForgeAI = () => {
  const { toast } = useToast();
  const [currentView, setCurrentView] = useState<'main' | 'basic' | 'intermediate' | 'advanced'>('main');

  const courses = [
    {
      id: 'basic',
      level: 'Basic',
      title: 'GenAI Foundations',
      price: '199 SAR',
      description: 'Perfect for beginners. Understand the core concepts of Generative AI and learn about the powerful tools that are shaping our world.',
      topics: [
        'The history and core principles of Generative AI',
        'Effective prompting techniques for tools like ChatGPT',
        'How to automate simple tasks by connecting apps with Zapier or n8n',
        'Understanding the landscape of modern AI tools and their uses'
      ],
      tools: ['ChatGPT', 'Zapier', 'Basic AI Tools'],
      audience: 'Absolute beginners, students, professionals, or anyone curious about AI with no prior technical experience.'
    },
    {
      id: 'intermediate',
      level: 'Intermediate',
      title: 'AI Automation Deep Dive',
      price: '299 SAR',
      description: 'Go beyond the basics. Connect different AI tools and build powerful, automated workflows to streamline tasks and boost productivity.',
      topics: [
        'Advanced prompt engineering for nuanced and controlled outputs',
        'Building workflows with conditional logic (paths, filters)',
        'Connecting to APIs to pull and push data within your automations',
        'Practical projects like building a content creation pipeline or an automated research assistant'
      ],
      tools: ['ChatGPT', 'Claude', 'n8n', 'Zapier', 'APIs'],
      audience: 'Learners who have completed the basic course or have some experience with AI tools and want to build practical applications.'
    },
    {
      id: 'advanced',
      level: 'Advanced',
      title: 'Building AI Agents',
      price: '399 SAR',
      description: 'The final frontier. Learn to design, build, and deploy autonomous AI agents that can perform complex tasks and make decisions.',
      topics: [
        'Core concepts of AI agent loops (e.g., ReAct framework)',
        'Giving agents access to tools (like web search, calculators)',
        'Memory and state management for long-running tasks',
        'A capstone project where you design and build a custom AI agent to solve a specific problem'
      ],
      tools: ['ChatGPT', 'Claude', 'Gemini', 'n8n', 'Relay', 'Advanced APIs'],
      audience: 'Developers, advanced users, and business leaders who want to understand and build the next generation of AI applications.'
    }
  ];

  const helpSections = [
    {
      icon: BookOpen,
      title: 'Learn AI Fundamentals',
      description: 'Start your AI journey with our comprehensive beginner courses covering the basics of generative AI and practical applications.'
    },
    {
      icon: Zap,
      title: 'Build Automation Workflows',
      description: 'Create powerful automated systems that streamline your business processes and boost productivity using AI tools.'
    },
    {
      icon: Users,
      title: 'Custom AI Solutions',
      description: 'Get tailored AI agents and automation workflows designed specifically for your business needs and requirements.'
    },
    {
      icon: CheckCircle,
      title: 'Professional CV Enhancement',
      description: 'Transform your resume with our AI-powered CV analyzer and professional enhancement services to land your dream job.'
    }
  ];

  if (currentView !== 'main') {
    const course = courses.find(c => c.id === currentView);
    return (
      <div className="min-h-screen" style={{
        background: 'linear-gradient(135deg, #dbeafe, #ffffff)',
        fontFamily: 'Inter, sans-serif'
      }}>
        <Navigation />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => setCurrentView('main')}
              className="mb-12" 
              style={{ color: '#374151' }}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to All Courses
            </Button>
            
            {course && (
              <>
                <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#1f2937' }}>{course.title}</h1>
                <p className="text-3xl font-bold mb-8" style={{ color: '#2563eb' }}>{course.price}</p>
                
                <div className="space-y-8 text-lg" style={{ color: '#6b7280' }}>
                  <p>{course.description}</p>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#1f2937' }}>What You'll Learn:</h3>
                    <ul className="space-y-2">
                      {course.topics.map((topic, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 mr-3 mt-1 flex-shrink-0" style={{ color: '#2563eb' }} />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#1f2937' }}>Who is this for?</h3>
                    <p>{course.audience}</p>
                  </div>
                </div>
                
                <Button 
                  className="mt-10 px-8 py-4 text-lg font-semibold rounded-lg transition-all"
                  style={{ 
                    backgroundColor: '#2563eb', 
                    color: '#ffffff',
                    boxShadow: '0 4px 20px -5px rgba(37, 99, 235, 0.3)'
                  }}
                  onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSe-8aFE8lN3dKSwBRJeTFz7CYbQepxIPYcHEXn-BjLC42v8gg/viewform?usp=header', '_blank')}
                >
                  Register for {course.level} Course
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #dbeafe, #ffffff)',
      fontFamily: 'Inter, sans-serif',
      minHeight: '100vh'
    }}>
      <Navigation />
      
      {/* Hero Section */}
      <main className="container mx-auto px-4 sm:px-6 pt-20 sm:pt-24 pb-8 sm:pb-12">
        <header className="flex justify-center sm:justify-between items-center mb-8 sm:mb-16 mt-4 sm:mt-8">
          <div className="flex items-center space-x-2">
            <span className="material-icons text-2xl sm:text-3xl" style={{ color: '#2563eb', fontSize: '24px' }}>auto_awesome</span>
            <span className="text-xl sm:text-2xl font-bold" style={{ color: '#1f2937' }}>FlowForgeAI-CVPro</span>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center font-semibold px-3 sm:px-4 py-2 rounded-full text-sm sm:text-base" style={{ 
              backgroundColor: '#dbeafe', 
              color: '#1d4ed8' 
            }}>
              <span className="material-icons mr-2 text-sm sm:text-base">spark</span>
              AI-Powered Analysis
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight" style={{ color: '#1f2937' }}>
              AI-Powered<br />
              <span style={{ color: '#2563eb' }}>GenAI Training</span><br />
              and Solutions
            </h1>
            <p className="text-base sm:text-lg px-4 sm:px-0" style={{ color: '#6b7280' }}>
              Master AI with our comprehensive courses. From beginner foundations to advanced agent development, 
              we provide the tools and expertise to transform your workflow.
            </p>
            <div className="flex flex-wrap gap-4 pt-4 justify-center lg:justify-start">
              <Button 
                className="font-semibold px-6 sm:px-8 py-3 rounded-lg shadow-md transition-all"
                style={{ 
                  backgroundColor: '#2563eb', 
                  color: '#ffffff'
                }}
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Courses
              </Button>
            </div>
          </div>

          {/* CV-Pro Quick Access Card - Mobile Optimized */}
          <div className="p-4 sm:p-6 lg:p-8 rounded-2xl border-2 relative mx-4 sm:mx-0" style={{ 
            backgroundColor: '#ffffff', 
            boxShadow: '0 20px 40px -12px rgba(37, 99, 235, 0.3)',
            borderColor: '#2563eb'
          }}>
            {/* Highlight Badge */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold" style={{ 
                backgroundColor: '#2563eb', 
                color: '#ffffff'
              }}>
                ⭐ Try Our Popular CV Analyzer
              </span>
            </div>
            <div className="rounded-xl p-4 sm:p-6 text-center pt-6 sm:pt-8">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6" style={{ color: '#1f2937' }}>Quick Access: CV-Pro</h2>
              <div className="space-y-4">
                <div className="border-2 border-dashed rounded-xl p-4 sm:p-6 text-center" style={{ 
                  borderColor: '#2563eb',
                  backgroundColor: '#f0f9ff'
                }}>
                  <div className="flex justify-center items-center mb-3 sm:mb-4">
                    <Upload className="w-8 sm:w-12 h-8 sm:h-12" style={{ color: '#2563eb' }} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold" style={{ color: '#1f2937' }}>AI CV Analyzer</h3>
                  <p className="mt-1 mb-3 sm:mb-4 text-sm" style={{ color: '#6b7280' }}>Get instant feedback on your resume</p>
                </div>
                <Link to="/cv-analyzer">
                  <Button className="w-full font-bold px-4 sm:px-6 py-3 sm:py-4 rounded-lg transition-all text-base sm:text-lg shadow-lg" style={{ 
                    backgroundColor: '#2563eb', 
                    color: '#ffffff'
                  }}>
                    🚀 Analyze My CV Now - FREE
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Courses Section */}
      <section id="courses" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: '#1f2937' }}>Unlock the Power of GenAI</h2>
            <p className="mt-4 text-base sm:text-lg" style={{ color: '#6b7280' }}>Weekend Courses for Every Skill Level</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {courses.map((course, index) => (
              <div 
                key={course.id} 
                className={`border-2 rounded-2xl p-6 sm:p-8 flex flex-col text-center transition-all duration-300 hover:-translate-y-2 ${
                  index === 1 ? 'lg:scale-105' : ''
                }`}
                style={{ 
                  backgroundColor: '#ffffff',
                  borderColor: index === 1 ? '#2563eb' : '#e5e7eb',
                  boxShadow: '0 4px 20px -5px rgba(37, 99, 235, 0.15)'
                }}
              >
                <h3 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: '#2563eb' }}>{course.level}</h3>
                <p className="mb-4 sm:mb-6 text-sm sm:text-base" style={{ color: '#6b7280' }}>{course.title}</p>
                <div className="my-4 sm:my-6">
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-black" style={{ color: '#1f2937' }}>
                    {course.price.split(' ')[0]} 
                    <span className="text-lg sm:text-xl lg:text-2xl font-bold ml-2" style={{ color: '#6b7280' }}>
                      {course.price.split(' ')[1]}
                    </span>
                  </p>
                </div>
                
                <div className="mb-4 sm:mb-6">
                  <h4 className="text-base sm:text-lg font-bold mb-3" style={{ color: '#2563eb' }}>Tools You'll Master:</h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {course.tools.map((tool, toolIndex) => (
                      <span key={toolIndex} className="text-xs font-semibold px-2 sm:px-3 py-1 rounded-full" style={{ 
                        backgroundColor: '#dbeafe', 
                        color: '#2563eb' 
                      }}>
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                
                <ul className="text-left space-y-2 sm:space-y-3 flex-grow text-sm" style={{ color: '#6b7280' }}>
                  {course.topics.slice(0, 3).map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start">
                      <CheckCircle className="w-4 h-4 mr-3 mt-0.5 flex-shrink-0" style={{ color: '#2563eb' }} />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="mt-6 sm:mt-8 w-full py-3 text-base sm:text-lg font-bold shadow-lg transition-all duration-300"
                  style={{ 
                    backgroundColor: '#2563eb', 
                    color: '#ffffff'
                  }}
                  onClick={() => setCurrentView(course.id as any)}
                >
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Can Help Section */}
      <section className="py-12 sm:py-16" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: '#1f2937' }}>How We Can Help?</h2>
            <p className="mt-4 text-base sm:text-lg px-4 sm:px-0" style={{ color: '#6b7280' }}>Discover the ways we can transform your AI journey and business processes.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {helpSections.map((section, index) => (
              <div key={index} className="p-4 sm:p-6 rounded-xl text-center transition-all hover:-translate-y-2" style={{ 
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 20px -5px rgba(37, 99, 235, 0.15)'
              }}>
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full" style={{ backgroundColor: '#dbeafe' }}>
                    <section.icon className="w-6 sm:w-8 h-6 sm:h-8" style={{ color: '#2563eb' }} />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-3" style={{ color: '#1f2937' }}>{section.title}</h3>
                <p className="text-sm" style={{ color: '#6b7280' }}>{section.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions Section */}
      <section id="solutions" className="py-20 px-6" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-4xl font-bold" style={{ color: '#1f2937' }}>Custom AI & Automation Solutions</h2>
            <p className="mt-2 text-lg" style={{ color: '#6b7280' }}>Let us build it for you.</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-lg mb-8" style={{ color: '#6b7280' }}>
              Beyond our courses, we offer bespoke development services. We partner with you to understand your business processes (BPM) in detail and build custom AI agents and automation workflows tailored to your exact needs.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {[
                { icon: BookOpen, text: 'Detailed BPM Analysis' },
                { icon: Zap, text: 'Custom AI Agent Development' },
                { icon: Users, text: 'End-to-End Workflow Automation' },
                { icon: CheckCircle, text: 'Integration With Your Existing Tools' }
              ].map((item, index) => (
                <div key={index} className="flex items-center p-4 rounded-lg" style={{ backgroundColor: '#f8fafc' }}>
                  <item.icon className="w-6 h-6 mr-3" style={{ color: '#2563eb' }} />
                  <span style={{ color: '#374151' }}>{item.text}</span>
                </div>
              ))}
            </div>
            
            <Button 
              className="px-8 py-4 text-lg"
              style={{ 
                backgroundColor: '#2563eb', 
                color: '#ffffff'
              }}
              onClick={() => window.open('mailto:sanjay.khan@example.com?subject=Custom AI Solution Inquiry', '_blank')}
            >
              Book a Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6" style={{ 
        background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
        color: '#ffffff'
      }}>
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-semibold">&copy; 2024 FlowForgeAI. All Rights Reserved.</p>
          <p className="text-sm mt-2 opacity-80">Your journey into AI starts here.</p>
        </div>
      </footer>

      {/* Retell AI Chat Agent */}
      <RetellChatAgent 
        publicKey="public_key_936f7263a879a8c8b42e7"
        agentId="agent_069444d625e0163e8dcaeca303"
      />
    </div>
  );
};

export default FlowForgeAI;