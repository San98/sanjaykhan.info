import { useState } from 'react';
// Testimonials section fully removed
import { ArrowLeft, CheckCircle, AlertTriangle, Loader2, Star, Upload, MessageCircle, Copy, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

interface CVAnalysis {
  score: number;
  strengths: string[];
  improvements: (string | {
    area: string;
    before: string;
    after: string;
  })[];
  checklist: string[];
}

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: '1 CV',
    price: 49,
    description: 'Professional CV enhancement',
    features: ['Professional formatting', 'ATS optimization', 'Email delivery', 'PDF download']
  },
  {
    id: 'premium',
    name: '2 Variants',
    price: 99,
    description: 'Multiple CV versions for different roles',
    features: ['2 CV variants', 'Industry-specific optimization', 'Cover letter template', 'Priority support'],
    popular: true
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: 199,
    description: 'Unlimited enhancements until perfect',
    features: ['Unlimited revisions', 'Personal consultation', 'LinkedIn optimization', 'Career guidance']
  }
];


const CVPro = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', cv: null as File | null });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [analysis, setAnalysis] = useState<CVAnalysis | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPaymentInstructions, setShowPaymentInstructions] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  const handleCVSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.cv) {
      toast({
        title: "Error",
        description: "Please fill in all fields and upload a CV",
        variant: "destructive",
      });
      return;
    }

    if (formData.cv.type !== 'application/pdf') {
      toast({
        title: "Error", 
        description: "Please upload a PDF file only",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Progress simulation
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    try {
      // Create FormData to send file to Supabase Edge Function
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('cv', formData.cv);

      const response = await fetch('https://nrtwklrasgghuywfwiwy.supabase.co/functions/v1/cv-analysis', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ydHdrbHJhc2dnaHV5d2Z3aXd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxNDI2ODIsImV4cCI6MjA2OTcxODY4Mn0.bzvNdvaoOppzoLICnwf5SEscU4dlBNm-g-Q2HyDerZI`
        },
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze CV');
      }

      const analysisResult = await response.json();
      console.log('Analysis result:', analysisResult);
      
      // Complete progress
      clearInterval(progressInterval);
      setAnalysisProgress(100);
      
      setTimeout(() => {
        setAnalysis(analysisResult);
        toast({
          title: "Analysis Complete!",
          description: "Your CV has been analyzed. See results below.",
        });
        
        // Reset form
        setFormData({ name: '', email: '', cv: null });
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      }, 500);
    } catch (error) {
      clearInterval(progressInterval);
      console.error('CV analysis error:', error);
      toast({
        title: "Error",
        description: "Analysis failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisProgress(0);
      }, isAnalyzing ? 1000 : 0);
    }
  };

  const handleEnhancement = async (plan: PricingPlan) => {
    if (!analysis) {
      toast({
        title: "Analysis Required",
        description: "Please analyze your CV first before enhancement.",
        variant: "destructive",
      });
      return;
    }

    setSelectedPlan(plan.id);
    setIsEnhancing(true);

    try {
      // Create order in database
      const orderData = {
        user_id: null, // Guest for now
        plan_id: plan.id,
        plan_name: plan.name,
        amount: plan.price * 100, // Convert to halalas
        currency: 'sar',
        status: 'pending_payment',
        email: formData.email,
        name: formData.name,
      };

      const { data: order, error } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single();

      if (error) throw error;

      setOrderDetails(order);
      setShowPaymentInstructions(true);
      
      toast({
        title: "Order Created",
        description: `Order created for ${plan.name}. Please follow the payment instructions below.`,
      });
    } catch (error) {
      console.error('Order creation error:', error);
      toast({
        title: "Order Creation Failed",
        description: "There was an error creating your order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Text copied to clipboard",
    });
  };

  const openWhatsApp = () => {
    const message = `Hi! I've made a payment for CV enhancement (Order ID: ${orderDetails?.id}). Please process my order.`;
    const whatsappUrl = `https://wa.me/966500000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div style={{
      background: 'linear-gradient(180deg, hsl(214, 100%, 95%) 0%, hsl(0, 0%, 100%) 100%)',
      fontFamily: 'Inter, sans-serif',
      minHeight: '100vh'
    }}>
      <Navigation />
      
      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center space-x-2">
            <span className="material-icons text-3xl" style={{ color: 'hsl(214 100% 60%)' }}>auto_awesome</span>
            <span className="text-2xl font-bold" style={{ color: 'hsl(220 30% 15%)' }}>FlowForgeAI-CVPro</span>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center font-semibold px-4 py-2 rounded-full" style={{ 
              backgroundColor: 'hsl(220 20% 95%)', 
              color: 'hsl(214 100% 60%)' 
            }}>
              <span className="material-icons mr-2">spark</span>
              AI-Powered Analysis
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight" style={{ color: 'hsl(220 30% 15%)' }}>
              AI-Powered
              <span style={{ color: 'hsl(214 100% 60%)' }}> CV Analyzer</span>
              and Enhancer
            </h1>
            <p className="text-lg" style={{ color: 'hsl(220 20% 45%)' }}>
              Get instant feedback on your CV. Our AI analyzes your resume for key strengths, weaknesses, and areas for improvement, helping you land your dream job.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                className="font-semibold px-8 py-3 rounded-lg shadow-md transition-all"
                style={{ 
                  backgroundColor: 'hsl(214 100% 60%)', 
                  color: 'hsl(0 0% 100%)'
                }}
                onClick={() => document.getElementById('analyzer')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Analyze my CV
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate('/flowforgeai')}
                className="font-semibold px-8 py-3 rounded-lg transition-all"
                style={{ 
                  backgroundColor: 'hsl(0 0% 100%)', 
                  color: 'hsl(220 30% 15%)', 
                  borderColor: 'hsl(220 30% 85%)'
                }}
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* CV Upload Form */}
          <div className="p-6 rounded-2xl" style={{ 
            backgroundColor: 'hsl(0 0% 100%)', 
            boxShadow: '0 4px 20px -5px hsl(214 100% 60% / 0.15)' 
          }} id="analyzer">
            <div className="rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold mb-6" style={{ color: 'hsl(220 30% 15%)' }}>Get Started</h2>
              <form onSubmit={handleCVSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg text-foreground"
                    style={{ 
                      border: '1px solid hsl(220 30% 85%)',
                      backgroundColor: 'hsl(0 0% 100%)',
                      color: 'hsl(220 30% 15%)'
                    }}
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg text-foreground"
                    style={{ 
                      border: '1px solid hsl(220 30% 85%)',
                      backgroundColor: 'hsl(0 0% 100%)',
                      color: 'hsl(220 30% 15%)'
                    }}
                  />
                </div>
                <div className="border-2 border-dashed rounded-xl p-6 text-center mt-6" style={{ 
                  borderColor: 'hsl(220 30% 85%)'
                }}>
                  <div className="flex justify-center items-center mb-4">
                    <Upload className="w-12 h-12" style={{ color: 'hsl(220 20% 45%)' }} />
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: 'hsl(220 30% 15%)' }}>Upload your CV</h3>
                  <p className="mt-1 mb-4 text-sm" style={{ color: 'hsl(220 20% 45%)' }}>Drag & drop or click to browse</p>
                  <Input
                    type="file"
                    accept=".pdf"
                    required
                    onChange={(e) => setFormData({...formData, cv: e.target.files?.[0] || null})}
                    className="hidden"
                    id="cv-upload"
                  />
                  <label 
                    htmlFor="cv-upload"
                    className="font-semibold px-5 py-2 rounded-lg transition-all text-sm cursor-pointer inline-block border"
                    style={{ 
                      backgroundColor: 'hsl(220 20% 95%)', 
                      color: 'hsl(220 30% 15%)',
                      borderColor: 'hsl(220 30% 85%)'
                    }}
                  >
                    {formData.cv ? formData.cv.name : 'Select File'}
                  </label>
                  <p className="text-xs mt-3" style={{ color: 'hsl(220 20% 45%)' }}>Supports PDF, DOC, DOCX up to 5MB</p>
                </div>
                <Button 
                  type="submit" 
                  disabled={isAnalyzing}
                  className="w-full font-semibold px-6 py-3 rounded-lg transition-all mt-6 relative overflow-hidden"
                  style={{ 
                    backgroundColor: 'hsl(214 100% 60%)', 
                    color: 'hsl(0 0% 100%)'
                  }}
                >
                  {isAnalyzing && (
                    <div 
                      className="absolute inset-0 bg-blue-400 transition-all duration-300 ease-out"
                      style={{ 
                        width: `${analysisProgress}%`,
                        backgroundColor: 'hsl(214 100% 70%)'
                      }}
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-center">
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing... {Math.round(analysisProgress)}%
                      </>
                    ) : (
                      'Analyze My CV Now'
                    )}
                  </div>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Analysis Results */}
      {analysis && (
        <section className="py-20 px-6" style={{ backgroundColor: 'hsl(214, 100%, 95%)' }}>
          <div className="max-w-6xl mx-auto">
            {/* Score Display */}
            <Card className="mb-12 animate-fade-in" style={{ 
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(214, 100%, 85%, 0.3)',
              boxShadow: '0 20px 40px -12px hsl(214 100% 60% / 0.4)'
            }}>
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-40 h-40 mb-6 relative">
                  <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 140 140">
                    <defs>
                      <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(214, 100%, 60%)" />
                        <stop offset="100%" stopColor="hsl(214, 100%, 70%)" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge> 
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    <circle
                      cx="70"
                      cy="70"
                      r="60"
                      stroke="hsl(220 30% 90%)"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r="60"
                      stroke="url(#scoreGradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${(analysis.score / 100) * 377} 377`}
                      filter="url(#glow)"
                      className="animate-[stroke-dasharray_2s_ease-out]"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                      {analysis.score}/100
                    </span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-3" style={{ color: 'hsl(220 30% 15%)' }}>CV Score</h3>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-2xl">
                    {analysis.score >= 85 ? '🏆' : analysis.score >= 70 ? '🥈' : '📈'}
                  </span>
                  <p className="text-lg font-medium" style={{ color: 'hsl(220 20% 45%)' }}>
                    {analysis.score >= 85 ? 'Excellent Score!' : analysis.score >= 70 ? 'Good Progress!' : 'Room for Growth!'}
                  </p>
                </div>
                <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold" style={{
                  backgroundColor: analysis.score >= 85 ? 'hsl(142 76% 95%)' : analysis.score >= 70 ? 'hsl(45 100% 95%)' : 'hsl(0 84% 95%)',
                  color: analysis.score >= 85 ? 'hsl(142 76% 40%)' : analysis.score >= 70 ? 'hsl(45 100% 40%)' : 'hsl(0 84% 40%)'
                }}>
                  {analysis.score >= 85 ? 'Professional Level' : analysis.score >= 70 ? 'Moderate Level' : 'Needs Enhancement'}
                </div>
              </CardContent>
            </Card>

            {/* Feedback Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Strengths - Green Theme */}
              <Card className="group transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{ 
                background: 'rgba(240, 253, 244, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '2px solid hsl(142 76% 85%)',
                boxShadow: '0 10px 30px -10px hsl(142 76% 60% / 0.3)'
              }}>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg" style={{ color: 'hsl(142 76% 40%)' }}>
                    <div className="p-2 rounded-full" style={{ backgroundColor: 'hsl(142 76% 90%)' }}>
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    Key Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {(analysis.strengths || []).map((strength, index) => (
                      <li key={index} className="flex items-start gap-3 p-3 rounded-lg transition-colors hover:bg-green-50">
                        <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'hsl(142 76% 50%)' }} />
                        <span className="text-sm leading-relaxed" style={{ color: 'hsl(142 20% 30%)' }}>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Improvements - Red Theme */}
              <Card className="group transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{ 
                background: 'rgba(254, 242, 242, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '2px solid hsl(0 84% 85%)',
                boxShadow: '0 10px 30px -10px hsl(0 84% 60% / 0.3)',
                animationDelay: '100ms'
              }}>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg" style={{ color: 'hsl(0 84% 50%)' }}>
                    <div className="p-2 rounded-full" style={{ backgroundColor: 'hsl(0 84% 90%)' }}>
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    Key Improvements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {(analysis.improvements || []).map((improvement, index) => (
                      <li key={index} className="flex items-start gap-3 p-3 rounded-lg transition-colors hover:bg-red-50">
                        <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'hsl(0 84% 50%)' }} />
                        <div className="text-sm leading-relaxed" style={{ color: 'hsl(0 20% 30%)' }}>
                          {typeof improvement === 'string' ? (
                            improvement
                          ) : (
                            <div>
                              <div className="font-semibold mb-2" style={{ color: 'hsl(0 30% 20%)' }}>{improvement.area}</div>
                              <div className="text-xs space-y-1" style={{ color: 'hsl(0 20% 40%)' }}>
                                <div><span className="font-medium">Before:</span> {improvement.before}</div>
                                <div><span className="font-medium">After:</span> {improvement.after}</div>
                              </div>
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Actionable Checklist - Premium Theme */}
              <Card className="group transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in relative overflow-hidden" style={{ 
                background: 'rgba(250, 245, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '3px solid hsl(280 100% 70%)',
                boxShadow: '0 15px 35px -10px hsl(280 100% 60% / 0.5)',
                animationDelay: '200ms'
              }}>
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-purple-500 to-transparent opacity-20 rounded-bl-full"></div>
                <div 
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white animate-bounce"
                  style={{ backgroundColor: 'hsl(280 100% 60%)' }}
                >
                  ✨
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg" style={{ color: 'hsl(280 100% 50%)' }}>
                    <div className="p-2 rounded-full" style={{ backgroundColor: 'hsl(280 100% 90%)' }}>
                      <Star className="w-6 h-6" />
                    </div>
                    Actionable Checklist
                  </CardTitle>
                  <div className="flex items-center gap-2 p-2 rounded-lg" style={{ backgroundColor: 'hsl(280 100% 95%)' }}>
                    <span className="text-lg">🚀</span>
                    <p className="text-xs font-semibold" style={{ color: 'hsl(280 80% 40%)' }}>
                      Get professional enhancement to fix all these automatically!
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {(analysis.checklist || []).map((item, index) => (
                      <li key={index} className="flex items-start gap-3 p-3 rounded-lg transition-all hover:scale-[1.02] hover:shadow-md" style={{ backgroundColor: 'hsl(280 30% 98%)' }}>
                        <div className="w-5 h-5 border-2 rounded-md mt-0.5 flex-shrink-0 flex items-center justify-center transition-colors hover:bg-purple-100" style={{ borderColor: 'hsl(280 100% 60%)' }}>
                          <span className="text-xs text-purple-400">✓</span>
                        </div>
                        <span className="text-sm leading-relaxed" style={{ color: 'hsl(280 30% 30%)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 p-4 rounded-xl text-center border-2 border-dashed" style={{ 
                    backgroundColor: 'hsl(280 100% 98%)', 
                    borderColor: 'hsl(280 100% 80%)'
                  }}>
                    <div className="text-xl mb-2">💡</div>
                    <p className="text-sm font-bold mb-2" style={{ color: 'hsl(280 100% 40%)' }}>
                      Skip the manual work!
                    </p>
                    <p className="text-xs" style={{ color: 'hsl(280 80% 50%)' }}>
                      Our AI will enhance your CV with all improvements included.
                    </p>
                  </div>
                  <Button 
                    className="w-full mt-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    📄 Download PDF Report
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Enhancement CTA */}
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4" style={{ color: 'hsl(220 30% 15%)' }}>
                Want a professionally enhanced CV?
              </h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'hsl(220 20% 45%)' }}>
                Choose from our professional enhancement packages to get a perfectly formatted, 
                ATS-optimized CV that stands out to employers.
              </p>

              {/* Pricing Cards */}
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-8">
                {pricingPlans.map((plan, index) => (
                  <Card 
                    key={plan.id} 
                    className={`group relative transition-all duration-500 hover:scale-105 ${
                      plan.popular
                        ? 'hover:shadow-2xl transform hover:-translate-y-2' 
                        : 'hover:shadow-xl hover:-translate-y-1'
                    }`}
                    style={{
                      background: plan.popular 
                        ? 'rgba(214, 100%, 98%, 0.9)' 
                        : 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(10px)',
                      border: plan.popular 
                        ? '3px solid hsl(214 100% 70%)' 
                        : '2px solid hsl(220 30% 85%)',
                      boxShadow: plan.popular 
                        ? '0 20px 50px -15px hsl(214 100% 60% / 0.5)' 
                        : '0 10px 30px -10px hsl(220 30% 60% / 0.3)'
                    }}
                  >
                    {/* Floating Tags */}
                    <div className="absolute -top-4 left-4 right-4 flex justify-between items-center">
                      {plan.popular && (
                        <div className="relative">
                          <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
                            ⭐ Most Popular
                          </Badge>
                          {/* Animated sparkles */}
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-yellow-300 rounded-full animate-bounce delay-100"></div>
                        </div>
                      )}
                      <div className="text-xs font-semibold px-3 py-1 rounded-full" style={{
                        backgroundColor: index === 0 ? 'hsl(142 76% 90%)' : index === 1 ? 'hsl(214 100% 90%)' : 'hsl(280 100% 90%)',
                        color: index === 0 ? 'hsl(142 76% 40%)' : index === 1 ? 'hsl(214 100% 40%)' : 'hsl(280 100% 40%)'
                      }}>
                        {index === 0 ? 'Best for Beginners' : index === 1 ? 'Max Value' : 'Premium Experience'}
                      </div>
                    </div>

                    {/* Glass effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <CardHeader className="text-center pt-8 relative z-10">
                      <CardTitle className="text-2xl font-bold mb-2" style={{ color: 'hsl(220 30% 15%)' }}>
                        {plan.name}
                      </CardTitle>
                      <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                        SAR {plan.price}
                      </div>
                      <p className="text-sm" style={{ color: 'hsl(220 20% 45%)' }}>{plan.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-6 relative z-10">
                      <ul className="space-y-3">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-3 text-sm transition-colors group-hover:text-blue-700" style={{ color: 'hsl(220 20% 40%)' }}>
                            <div className="p-1 rounded-full" style={{ backgroundColor: 'hsl(142 76% 90%)' }}>
                              <CheckCircle className="w-4 h-4" style={{ color: 'hsl(142 76% 50%)' }} />
                            </div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button 
                        onClick={() => handleEnhancement(plan)}
                        disabled={isEnhancing && selectedPlan === plan.id}
                        className="w-full h-14 font-bold text-lg transition-all duration-300 transform hover:scale-105 relative overflow-hidden"
                        style={{
                          background: plan.popular 
                            ? 'linear-gradient(135deg, hsl(214 100% 60%), hsl(214 100% 70%))' 
                            : 'linear-gradient(135deg, hsl(220 30% 15%), hsl(220 30% 25%))',
                          color: 'white',
                          boxShadow: plan.popular 
                            ? '0 10px 25px -8px hsl(214 100% 60% / 0.6)' 
                            : '0 8px 20px -6px hsl(220 30% 60% / 0.4)'
                        }}
                      >
                        {isEnhancing && selectedPlan === plan.id && (
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        )}
                        <div className="relative z-10 flex items-center justify-center">
                          {isEnhancing && selectedPlan === plan.id ? (
                            <>
                              <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                              Creating Order...
                            </>
                          ) : (
                            <>
                              🚀 Create Order
                            </>
                          )}
                        </div>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Guarantee Section */}
              <div className="flex items-center justify-center gap-3 p-4 rounded-full mx-auto max-w-md" style={{
                background: 'rgba(142, 255, 142, 0.1)',
                border: '1px solid hsl(142 76% 85%)'
              }}>
                <span className="text-2xl">🔒</span>
                <p className="text-sm font-semibold" style={{ color: 'hsl(142 76% 40%)' }}>
                  100% Satisfaction Guarantee or Free Revision
                </p>
              </div>
            </div>

            {/* Payment Instructions Modal */}
            {showPaymentInstructions && orderDetails && (
              <Card className="mt-12 max-w-4xl mx-auto border-primary/20 bg-primary/5">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold text-foreground">Payment Instructions</CardTitle>
                  <p className="text-muted-foreground">Order ID: {orderDetails.id}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Bank Transfer */}
                    <Card className="border-border">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <CreditCard className="w-5 h-5" />
                          Bank Transfer
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="bg-secondary p-3 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">IBAN:</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard('SA0380000000608010167519')}
                              className="h-6 px-2"
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                          <p className="font-mono text-sm font-bold">SA0380000000608010167519</p>
                        </div>
                        <div className="bg-secondary p-3 rounded-lg">
                          <p className="text-sm text-muted-foreground">Amount:</p>
                          <p className="font-bold text-lg text-primary">SAR {orderDetails.amount / 100}</p>
                        </div>
                        <div className="bg-secondary p-3 rounded-lg">
                          <p className="text-sm text-muted-foreground">Account Name:</p>
                          <p className="font-semibold">Sanjay Khan</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* WhatsApp Confirmation */}
                    <Card className="border-border">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <MessageCircle className="w-5 h-5" />
                          Payment Confirmation
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                          After making the payment, send a screenshot via WhatsApp to confirm your order.
                        </p>
                        <Button
                          onClick={openWhatsApp}
                          className="w-full bg-green-600 hover:bg-green-700 text-white"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Confirm Payment on WhatsApp
                        </Button>
                        <div className="text-xs text-muted-foreground">
                          <p>WhatsApp: +966 50 000 0000</p>
                          <p>Include your Order ID: {orderDetails.id}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="text-center pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">
                      Your enhanced CV will be delivered within 24 hours after payment confirmation.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setShowPaymentInstructions(false)}
                    >
                      Close Instructions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      )}

    </div>
  );
};

export default CVPro;