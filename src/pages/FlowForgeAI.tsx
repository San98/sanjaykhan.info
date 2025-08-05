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

  const testimonials = [
    {
      name: 'Sarah L.',
      role: 'Marketing Manager',
      text: 'FlowForgeAI\'s analysis was a game-changer. It highlighted keywords I was missing and helped me tailor my CV for the jobs I actually wanted. I got three interviews within a week!',
      avatar: '/lovable-uploads/0a88c07a-ad14-4d27-afdc-c3da2c9b1b30.png'
    },
    {
      name: 'David C.',
      role: 'Software Engineer',
      text: 'As a developer, I\'m great at coding but not at writing resumes. FlowForgeAI gave me concrete, actionable advice that made my experience shine. Highly recommended.',
      avatar: '/lovable-uploads/0bc3f295-8751-480a-8e19-371c49fa85b2.png'
    },
    {
      name: 'Jessica M.',
      role: 'Recent Graduate',
      text: 'I was struggling to get my foot in the door. FlowForgeAI helped me transform my academic project experience into compelling professional achievements. I finally landed my first internship!',
      avatar: '/lovable-uploads/21fcc2e6-bcf3-4c48-bbb0-90ece3de4286.png'
    }
  ];

  if (currentView !== 'main') {
    const course = courses.find(c => c.id === currentView);
    return (
      <div className="min-h-screen" style={{
        background: 'linear-gradient(135deg, hsl(214 100% 90%), hsl(0 0% 100%))',
        fontFamily: 'Inter, sans-serif'
      }}>
        <Navigation />
        <div className="pt-24 pb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => setCurrentView('main')}
              className="mb-12" 
              style={{ color: 'hsl(220 30% 15%)' }}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to All Courses
            </Button>
            
            {course && (
              <>
                <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'hsl(220 30% 15%)' }}>{course.title}</h1>
                <p className="text-3xl font-bold mb-8" style={{ color: 'hsl(214 100% 60%)' }}>{course.price}</p>
                
                <div className="space-y-8 text-lg" style={{ color: 'hsl(220 20% 45%)' }}>
                  <p>{course.description}</p>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: 'hsl(220 30% 15%)' }}>What You'll Learn:</h3>
                    <ul className="space-y-2">
                      {course.topics.map((topic, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 mr-3 mt-1 flex-shrink-0" style={{ color: 'hsl(214 100% 60%)' }} />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: 'hsl(220 30% 15%)' }}>Who is this for?</h3>
                    <p>{course.audience}</p>
                  </div>
                </div>
                
                <Button 
                  className="mt-10 px-8 py-4 text-lg font-semibold rounded-lg transition-all"
                  style={{ 
                    backgroundColor: 'hsl(214 100% 60%)', 
                    color: 'hsl(0 0% 100%)',
                    boxShadow: '0 4px 20px -5px hsl(214 100% 60% / 0.3)'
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
      <main className="container mx-auto px-4 py-12">
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center space-x-2">
            <span className="material-icons text-3xl" style={{ color: '#2563eb', fontSize: '32px' }}>auto_awesome</span>
            <span className="text-2xl font-bold" style={{ color: '#1f2937' }}>FlowForgeAI</span>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center font-semibold px-4 py-2 rounded-full" style={{ 
              backgroundColor: '#dbeafe', 
              color: '#1d4ed8' 
            }}>
              <span className="material-icons mr-2">spark</span>
              AI-Powered Analysis
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight" style={{ color: '#1f2937' }}>
              AI-Powered
              <span style={{ color: '#2563eb' }}> GenAI Training</span>
              and Solutions
            </h1>
            <p className="text-lg" style={{ color: '#6b7280' }}>
              Master AI with our comprehensive courses. From beginner foundations to advanced agent development, 
              we provide the tools and expertise to transform your workflow.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                className="font-semibold px-8 py-3 rounded-lg shadow-md transition-all"
                style={{ 
                  backgroundColor: '#2563eb', 
                  color: '#ffffff'
                }}
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Courses
              </Button>
              <Link to="/cv-analyzer">
                <Button 
                  variant="outline"
                  className="font-semibold px-8 py-3 rounded-lg transition-all"
                  style={{ 
                    backgroundColor: '#ffffff', 
                    color: '#374151', 
                    borderColor: '#d1d5db'
                  }}
                >
                  Try CV-Pro
                </Button>
              </Link>
            </div>
          </div>

          {/* CV-Pro Quick Access Card */}
          <div className="p-6 rounded-2xl" style={{ 
            backgroundColor: '#ffffff', 
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <div className="rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#1f2937' }}>Quick Access: CV-Pro</h2>
              <div className="space-y-4">
                <div className="border-2 border-dashed rounded-xl p-6 text-center" style={{ 
                  borderColor: '#d1d5db'
                }}>
                  <div className="flex justify-center items-center mb-4">
                    <Upload className="w-12 h-12" style={{ color: '#9ca3af', fontSize: '48px' }} />
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: '#1f2937' }}>AI CV Analyzer</h3>
                  <p className="mt-1 mb-4 text-sm" style={{ color: '#6b7280' }}>Get instant feedback on your resume</p>
                </div>
                <Link to="/cv-analyzer">
                  <Button className="w-full font-semibold px-6 py-3 rounded-lg transition-all" style={{ 
                    backgroundColor: '#2563eb', 
                    color: '#ffffff'
                  }}>
                    Analyze My CV Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-6" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold" style={{ color: '#1f2937' }}>Unlock the Power of GenAI</h2>
            <p className="mt-4 text-lg" style={{ color: '#6b7280' }}>Weekend Courses for Every Skill Level</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div 
                key={course.id} 
                className={`bg-card border-2 rounded-2xl p-8 flex flex-col text-center transition-all duration-300 hover:-translate-y-2 shadow-[var(--shadow-card)] ${
                  index === 1 ? 'border-primary scale-105' : 'border-border'
                }`}
              >
                <h3 className="text-3xl font-bold text-primary mb-2">{course.level}</h3>
                <p className="text-muted-foreground mb-6">{course.title}</p>
                <div className="my-6">
                  <p className="text-5xl font-black text-foreground">
                    {course.price.split(' ')[0]} 
                    <span className="text-2xl font-bold text-muted-foreground ml-2">
                      {course.price.split(' ')[1]}
                    </span>
                  </p>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-primary mb-3">Tools You'll Master:</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.tools.map((tool, toolIndex) => (
                      <span key={toolIndex} className="bg-secondary text-primary text-xs font-semibold px-3 py-1 rounded-full">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                
                <ul className="text-left space-y-3 text-muted-foreground flex-grow text-sm">
                  {course.topics.slice(0, 3).map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="mt-8 w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 text-lg font-bold shadow-lg transition-all duration-300"
                  onClick={() => setCurrentView(course.id as any)}
                >
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-foreground">What Our Users Say</h2>
            <p className="mt-4 text-lg text-muted-foreground">Thousands of job seekers have trusted FlowForgeAI to improve their resumes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-secondary p-8 rounded-xl shadow-[var(--shadow-card)]">
                <div className="flex items-center mb-4">
                  <img 
                    alt="User avatar" 
                    className="w-12 h-12 rounded-full mr-4" 
                    src={testimonial.avatar}
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions Section */}
      <section id="solutions" className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-foreground">Custom AI & Automation Solutions</h2>
            <p className="mt-2 text-lg text-muted-foreground">Let us build it for you.</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-muted-foreground mb-8">
              Beyond our courses, we offer bespoke development services. We partner with you to understand your business processes (BPM) in detail and build custom AI agents and automation workflows tailored to your exact needs.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {[
                { icon: BookOpen, text: 'Detailed BPM Analysis' },
                { icon: Zap, text: 'Custom AI Agent Development' },
                { icon: Users, text: 'End-to-End Workflow Automation' },
                { icon: CheckCircle, text: 'Integration With Your Existing Tools' }
              ].map((item, index) => (
                <div key={index} className="flex items-center p-4 rounded-lg bg-secondary">
                  <item.icon className="w-6 h-6 text-primary mr-3" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
            
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg"
              onClick={() => window.open('mailto:sanjay.khan@example.com?subject=Custom AI Solution Inquiry', '_blank')}
            >
              Book a Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-[var(--gradient-hero)] text-primary-foreground">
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