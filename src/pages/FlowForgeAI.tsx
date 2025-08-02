import { useState } from 'react';
import { ArrowLeft, Star, CheckCircle, Users, BookOpen, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';

const FlowForgeAI = () => {
  const { toast } = useToast();
  const [currentView, setCurrentView] = useState<'main' | 'basic' | 'intermediate' | 'advanced'>('main');
  const [cvForm, setCvForm] = useState({ name: '', email: '', cv: null as File | null });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const handleCVSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cvForm.name || !cvForm.email || !cvForm.cv) {
      toast({
        title: "Error",
        description: "Please fill in all fields and upload a CV",
        variant: "destructive",
      });
      return;
    }

    if (cvForm.cv.type !== 'application/pdf') {
      toast({
        title: "Error", 
        description: "Please upload a PDF file only",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    setResponseMessage('');

    const formData = new FormData();
    formData.append('Name', cvForm.name);
    formData.append('Email', cvForm.email);
    formData.append('CV', cvForm.cv);

    // Debug logging
    console.log('Form data being sent:', {
      name: cvForm.name,
      email: cvForm.email,
      cvFile: cvForm.cv?.name,
      cvType: cvForm.cv?.type,
      cvSize: cvForm.cv?.size
    });

    const webhookUrl = 'https://sanjay98sa.app.n8n.cloud/webhook/4c4cae2f-d6ff-43f2-837e-e3fd30fcf575';

    try {
      console.log('Sending request to:', webhookUrl);
      const response = await fetch(webhookUrl, {
        method: 'POST',
        body: formData,
        mode: 'cors',
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (response.ok) {
        toast({
          title: "Success!",
          description: "CV submitted successfully. You'll receive an analysis via email shortly.",
        });
        setResponseMessage('CV submitted successfully! Check your email for the analysis.');
        setCvForm({ name: '', email: '', cv: null });
        
        // Reset file input
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        const errorText = await response.text().catch(() => 'Unknown error');
        console.log('Error response body:', errorText);
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }
    } catch (error) {
      console.error('CV submission error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Submission failed. Please try again.';
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
      setResponseMessage('Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
      audience: 'Developers, advanced users, and business leaders who want to understand and build the next generation of AI applications.'
    }
  ];

  const testimonials = [
    {
      name: 'Ahmed Al-Fahad',
      text: 'The Foundations course was the perfect entry into AI. The instructors made complex topics feel simple and exciting. Highly recommended!'
    },
    {
      name: 'Fatima Khan',
      text: 'I came in with some basic knowledge, but the Intermediate course really connected the dots for me. Building actual automation workflows was a game-changer.'
    },
    {
      name: 'Yousef Al-Mutairi',
      text: 'The Advanced course on AI Agents was mind-blowing. I\'m now building tools for my own business that I never thought possible.'
    }
  ];

  const faqs = [
    {
      question: 'What happens after I register and pay?',
      answer: 'Once you register via the Google Form and complete the payment, you will receive a confirmation email within 24 hours. This email will contain the Zoom link for the course, a detailed schedule, and links to any required materials.'
    },
    {
      question: 'Do I need any special software?',
      answer: 'No special paid software is required! All you need is a computer with a stable internet connection, a modern web browser, and a Zoom account. We will be using free tiers of services like ChatGPT, Zapier, and n8n.'
    },
    {
      question: 'Will the sessions be recorded?',
      answer: 'Yes, all sessions will be recorded. If you miss a live session or want to review the material, you will have access to the recordings for 30 days after the course concludes.'
    },
    {
      question: 'Is there a certificate upon completion?',
      answer: 'Yes, upon successful completion of the course, you will receive a digital certificate of completion from FlowForgeAI, which you can share on your LinkedIn profile and resume.'
    }
  ];

  if (currentView !== 'main') {
    const course = courses.find(c => c.id === currentView);
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-24 pb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => setCurrentView('main')}
              className="mb-12 text-accent hover:text-accent/80"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to All Courses
            </Button>
            
            {course && (
              <>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{course.title}</h1>
                <p className="text-3xl font-bold text-accent mb-8">{course.price}</p>
                
                <div className="space-y-8 text-lg text-muted-foreground">
                  <p>{course.description}</p>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">What You'll Learn:</h3>
                    <ul className="space-y-2">
                      {course.topics.map((topic, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">Who is this for?</h3>
                    <p>{course.audience}</p>
                  </div>
                </div>
                
                <Button 
                  className="mt-10 bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg"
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
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 bg-gradient-primary text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-accent to-white bg-clip-text text-transparent mt-2">
            FlowForgeAI
          </h1>
          <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            Build & learn AI with us. From beginner courses to custom-built AI agents, we provide the tools and expertise to transform your workflow.
          </p>
          <Button 
            className="mt-10 bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg"
            onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Our Services
          </Button>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-6 bg-gradient-primary relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-white mb-4">
              Unlock the Power of
            </h1>
            <h2 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-accent to-white bg-clip-text text-transparent mb-6">
              GenAI
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/80">
              Weekend Courses for Every Skill Level
            </p>
          </div>

          {/* Tools Section */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-semibold tracking-wider text-primary-foreground/80 uppercase mb-8">
              Tools You'll Master
            </h3>
            <div className="flex justify-center items-center flex-wrap gap-6">
              {/* ChatGPT */}
              <div className="bg-card border border-border h-16 w-16 p-3 flex items-center justify-center rounded-2xl transition-all duration-300 hover:scale-110 hover:border-accent hover:shadow-lg" title="ChatGPT">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-full w-full text-white">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.6581-4.7051 6.0462 6.0462 0 0 0-6.6334-2.9648 5.8811 5.8811 0 0 0-7.0911 1.1619 5.8811 5.8811 0 0 0-6.9983 2.4367 5.9847 5.9847 0 0 0-.6581 4.7051 6.0462 6.0462 0 0 0 .6581 4.7051 5.9847 5.9847 0 0 0 6.6334 2.9648 5.8811 5.8811 0 0 0 7.0911-1.1619 5.8811 5.8811 0 0 0 6.9983-2.4367 5.9847 5.9847 0 0 0 .6581-4.7051zm-9.022 12.6508a4.4755 4.4755 0 0 1-2.8773-1.0153 4.1598 4.1598 0 0 1-.6886-.8214l-.4763-.7556c-.264-.4763-.6886-.8214-1.0153-1.0153a4.4755 4.4755 0 0 1-1.9551-.264c-.264 0-.6886-.264-.8214-.4763a4.4755 4.4755 0 0 1-.8214-2.8773c0-.264 0-.6886.264-.8214a4.1598 4.1598 0 0 1 .8214-.6886l.7556-.4763c.4763-.264.8214-.6886 1.0153-1.0153a4.4755 4.4755 0 0 1 .264-1.9551c0-.264.264-.6886.4763-.8214a4.4755 4.4755 0 0 1 2.8773-.8214c.264 0 .6886 0 .8214.264a4.1598 4.1598 0 0 1 .6886.8214l.4763.7556c.264.4763.6886.8214 1.0153 1.0153a4.4755 4.4755 0 0 1 1.9551.264c.264 0 .6886.264.8214.4763a4.4755 4.4755 0 0 1 .8214 2.8773c0 .264 0 .6886-.264.8214a4.1598 4.1598 0 0 1-.8214.6886l-.7556.4763c-.4763.264-.8214.6886-1.0153 1.0153a4.4755 4.4755 0 0 1-.264 1.9551c0 .264-.264.6886-.4763.8214a4.4755 4.4755 0 0 1-2.8773.8214z"/>
                </svg>
              </div>
              
              {/* Claude */}
              <div className="bg-card border border-border h-16 w-16 p-3 flex items-center justify-center rounded-2xl transition-all duration-300 hover:scale-110 hover:border-accent hover:shadow-lg" title="Claude">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-full w-full text-white">
                  <path d="M14.769 12.184c.088-.043.132-.13.132-.26 0-.173-.087-.26-.26-.26H9.359c-.173 0-.26.087-.26.26 0 .13.044.217.132.26l2.282 1.141c.087.043.174.043.261 0l2.995-1.141zm7.099-5.967c-.174-.043-.347.043-.434.174l-8.716 11.176c-.043.087-.043.174 0 .261.043.087.13.13.217.13h3.256c.174 0 .347-.043.434-.173l8.716-11.177c.043-.087.043-.173 0-.26-.043-.087-.13-.131-.217-.131H17.868zm-14.607.956c-.174 0-.347.043-.434.173L.111 18.522c-.043.087-.043.174 0 .26.043.088.13.131.217.131h3.256c.173 0 .347-.043.434-.173l6.586-11.177c.043-.087.043-.173 0-.26-.043-.088-.13-.131-.217-.131H7.261z"/>
                </svg>
              </div>

              {/* Zapier */}
              <div className="bg-card border border-border h-16 w-16 p-3 flex items-center justify-center rounded-2xl transition-all duration-300 hover:scale-110 hover:border-accent hover:shadow-lg" title="Zapier">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-full w-full text-white">
                  <path d="M1.5 8.67v2.08h5.27l-2.02 2.02 1.47 1.47 4.15-4.15H1.5zm17.83-2.02L23.48 2.5 22.01 1.03l-2.02 2.02-2.02-2.02-1.47 1.47 4.15 4.15h4.85V4.57l-1.67 1.67zm-2.02 11.7l2.02 2.02 1.47-1.47-4.15-4.15H22.5v-2.08h-5.27l2.02-2.02-1.47-1.47-4.15 4.15v4.85l1.67-1.67zM10.37 1.5v4.85l-2.02-2.02-1.47 1.47 4.15 4.15h4.85V7.87l-1.67 1.67-2.02-2.02-1.47 1.47L14.87 1.5h-4.5z"/>
                </svg>
              </div>

              {/* n8n */}
              <div className="bg-card border border-border h-16 w-16 p-3 flex items-center justify-center rounded-2xl transition-all duration-300 hover:scale-110 hover:border-accent hover:shadow-lg" title="n8n">
                <span className="font-black text-white text-2xl">n8n</span>
              </div>

              {/* Gemini */}
              <div className="bg-card border border-border h-16 w-16 p-3 flex items-center justify-center rounded-2xl transition-all duration-300 hover:scale-110 hover:border-accent hover:shadow-lg" title="Gemini">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-full w-full text-white">
                  <path d="M12 0l3.09 9.27L24 12l-9.27 3.09L12 24l-3.09-9.27L0 12l9.27-3.09z"/>
                </svg>
              </div>

              {/* Relay */}
              <div className="bg-card border border-border h-16 w-16 p-3 flex items-center justify-center rounded-2xl transition-all duration-300 hover:scale-110 hover:border-accent hover:shadow-lg" title="Relay.app">
                <span className="font-bold text-white text-sm">relay</span>
              </div>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div 
                key={course.id} 
                className={`bg-card border-2 rounded-2xl p-8 flex flex-col text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[var(--shadow-elegant)] ${
                  index === 1 ? 'border-accent scale-105 shadow-[var(--glow-accent)]' : 'border-border'
                }`}
              >
                <h3 className="text-3xl font-bold text-accent mb-2">{course.level}</h3>
                <p className="text-primary-foreground/80 mb-6">{course.title}</p>
                <div className="my-6">
                  <p className="text-5xl font-black text-white">
                    {course.price.split(' ')[0]} 
                    <span className="text-2xl font-bold text-primary-foreground/60 ml-2">
                      {course.price.split(' ')[1]}
                    </span>
                  </p>
                </div>
                <ul className="text-left space-y-3 text-primary-foreground/80 flex-grow text-sm">
                  {course.topics.slice(0, 3).map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-accent mr-3 mt-0.5 flex-shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="mt-8 w-full bg-accent text-accent-foreground hover:bg-accent/90 py-3 text-lg font-bold shadow-lg transition-all duration-300"
                  onClick={() => setCurrentView(course.id as any)}
                >
                  Learn More
                </Button>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="text-center mt-12 text-primary-foreground/80">
            <p>No experience required to start. Choose your path and begin your AI journey today! 🚀</p>
          </div>
        </div>
      </section>

      {/* CV Analyzer Section */}
      <section id="cv-analyzer" className="py-20 px-6 bg-muted/5">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-foreground">Free AI-Powered CV Analyzer</h2>
            <p className="mt-2 text-lg text-muted-foreground">See our automation in action. Get a free analysis of your CV.</p>
          </div>
          
          <Card className="max-w-xl mx-auto border-accent/20">
            <CardContent className="p-8">
              <form onSubmit={handleCVSubmit} className="space-y-6">
                <Input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={cvForm.name}
                  onChange={(e) => setCvForm({...cvForm, name: e.target.value})}
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={cvForm.email}
                  onChange={(e) => setCvForm({...cvForm, email: e.target.value})}
                />
                <div>
                  <label className="block text-left text-muted-foreground mb-2">Upload your CV:</label>
                  <Input
                    type="file"
                    accept=".pdf"
                    required
                    onChange={(e) => setCvForm({...cvForm, cv: e.target.files?.[0] || null})}
                  />
                  <p className="text-xs text-left mt-2 text-muted-foreground">Please upload PDF files only.</p>
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg"
                >
                  {isSubmitting ? 'Analyzing...' : 'Analyze My CV'}
                </Button>
              </form>
              {responseMessage && (
                <div className={`mt-6 text-lg ${responseMessage.includes('failed') ? 'text-destructive' : 'text-accent'}`}>
                  {responseMessage}
                </div>
              )}
            </CardContent>
          </Card>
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
                <div key={index} className="flex items-center p-4 rounded-lg bg-muted/5 border border-border/50">
                  <item.icon className="w-6 h-6 text-accent mr-3" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
            
            <Button 
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg"
              onClick={() => window.open('mailto:sanjay.khan@example.com?subject=Custom AI Solution Inquiry', '_blank')}
            >
              Book a Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 bg-muted/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground">What Our Students Say</h2>
            <p className="mt-2 text-lg text-muted-foreground">Real feedback from our community.</p>
          </div>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-accent/20">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-accent fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-4">"{testimonial.text}"</p>
                  <p className="font-bold text-foreground">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">About FlowForgeAI</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-20">
            We are a team of AI enthusiasts and professionals based in Riyadh, dedicated to making AI education accessible to everyone. Our mission is to demystify complex technologies and empower individuals and businesses with the skills they need to thrive in the age of artificial intelligence.
          </p>
          
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-40 h-40 rounded-full mx-auto mb-4 border-4 border-accent bg-muted/10 flex items-center justify-center">
                <Users className="w-20 h-20 text-accent" />
              </div>
              <h4 className="text-2xl font-bold text-foreground">Expert Instructors</h4>
              <p className="text-accent font-semibold">AI & Automation Specialists</p>
              <p className="text-muted-foreground mt-2">
                Our team consists of experienced AI and automation experts dedicated to empowering the next wave of builders and innovators. We believe that with the right tools, anyone can learn to harness the power of artificial intelligence.
              </p>
            </div>
            <div className="text-center">
              <div className="w-40 h-40 rounded-full mx-auto mb-4 border-4 border-accent bg-muted/10 flex items-center justify-center">
                <Zap className="w-20 h-20 text-accent" />
              </div>
              <h4 className="text-2xl font-bold text-foreground">Proven Track Record</h4>
              <p className="text-accent font-semibold">Real-World Experience</p>
              <p className="text-muted-foreground mt-2">
                Our instructors bring years of practical experience in AI implementation, automation workflows, and agent development. Learn from experts who have built and deployed solutions in real business environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 bg-muted/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-card p-6 rounded-lg border border-border">
                <summary className="font-bold text-xl text-foreground cursor-pointer">
                  {faq.question}
                </summary>
                <p className="text-muted-foreground mt-4">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-gradient-primary text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-semibold">&copy; 2024 FlowForgeAI. All Rights Reserved.</p>
          <p className="text-sm mt-2 text-primary-foreground/80">Your journey into AI starts here.</p>
        </div>
      </footer>
    </div>
  );
};

export default FlowForgeAI;