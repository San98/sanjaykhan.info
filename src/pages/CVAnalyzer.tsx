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
      background: 'linear-gradient(135deg, hsl(214 100% 90%), hsl(0 0% 100%))',
      fontFamily: 'Inter, sans-serif'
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
            <Card className="mb-12" style={{ 
              background: 'linear-gradient(135deg, hsl(214 100% 95%), hsl(0 0% 100%))',
              border: '2px solid hsl(214 100% 85%)',
              boxShadow: '0 8px 25px -8px hsl(214 100% 60% / 0.3)'
            }}>
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-32 h-32 mb-4 relative">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="hsl(220 30% 85%)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="hsl(214 100% 60%)"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${(analysis.score / 100) * 314} 314`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold" style={{ color: 'hsl(214 100% 60%)' }}>{analysis.score}/100</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: 'hsl(220 30% 15%)' }}>CV Score</h3>
                <p style={{ color: 'hsl(220 20% 45%)' }}>
                  {analysis.score >= 85 ? 'Excellent CV!' : analysis.score >= 70 ? 'Good CV with room for improvement' : 'Needs significant improvement'}
                </p>
              </CardContent>
            </Card>

            {/* Feedback Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Strengths - Green Theme */}
              <Card style={{ 
                background: 'linear-gradient(135deg, hsl(142 76% 95%), hsl(0 0% 100%))',
                border: '2px solid hsl(142 76% 85%)',
                boxShadow: '0 8px 25px -8px hsl(142 76% 60% / 0.3)'
              }}>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2" style={{ color: 'hsl(142 76% 40%)' }}>
                    <CheckCircle className="w-5 h-5" />
                    Key Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {(analysis.strengths || []).map((strength, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'hsl(142 76% 50%)' }} />
                        <span className="text-sm" style={{ color: 'hsl(142 20% 30%)' }}>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Improvements - Red Theme */}
              <Card style={{ 
                background: 'linear-gradient(135deg, hsl(0 84% 95%), hsl(0 0% 100%))',
                border: '2px solid hsl(0 84% 85%)',
                boxShadow: '0 8px 25px -8px hsl(0 84% 60% / 0.3)'
              }}>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2" style={{ color: 'hsl(0 84% 50%)' }}>
                    <AlertTriangle className="w-5 h-5" />
                    Key Improvements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {(analysis.improvements || []).map((improvement, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'hsl(0 84% 50%)' }} />
                        <div className="text-sm" style={{ color: 'hsl(0 20% 30%)' }}>
                          {typeof improvement === 'string' ? (
                            improvement
                          ) : (
                            <div>
                              <div className="font-semibold mb-1" style={{ color: 'hsl(0 30% 20%)' }}>{improvement.area}</div>
                              <div className="text-xs" style={{ color: 'hsl(0 20% 40%)' }}>
                                <div className="mb-1"><span className="font-medium">Before:</span> {improvement.before}</div>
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
              <Card style={{ 
                background: 'linear-gradient(135deg, hsl(280 100% 95%), hsl(214 100% 98%))',
                border: '3px solid hsl(280 100% 70%)',
                boxShadow: '0 12px 30px -10px hsl(280 100% 60% / 0.4)',
                position: 'relative'
              }}>
                <div 
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white animate-pulse"
                  style={{ backgroundColor: 'hsl(280 100% 60%)' }}
                >
                  ⭐
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2" style={{ color: 'hsl(280 100% 50%)' }}>
                    <Star className="w-5 h-5" />
                    Actionable Checklist
                  </CardTitle>
                  <p className="text-xs font-semibold" style={{ color: 'hsl(280 80% 40%)' }}>
                    🚀 Get professional enhancement to fix all these issues automatically!
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {(analysis.checklist || []).map((item, index) => (
                      <li key={index} className="flex items-start gap-2 p-2 rounded-lg" style={{ backgroundColor: 'hsl(280 30% 98%)' }}>
                        <div className="w-4 h-4 border-2 rounded mt-0.5 flex-shrink-0" style={{ borderColor: 'hsl(280 100% 60%)' }}></div>
                        <span className="text-sm" style={{ color: 'hsl(280 30% 30%)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 p-3 rounded-lg text-center" style={{ backgroundColor: 'hsl(280 100% 95%)', border: '1px solid hsl(280 100% 80%)' }}>
                    <p className="text-xs font-bold" style={{ color: 'hsl(280 100% 40%)' }}>
                      💡 Skip the manual work! Our AI will enhance your CV with all improvements included.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhancement CTA */}
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Want a professionally enhanced CV?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Choose from our professional enhancement packages to get a perfectly formatted, 
                ATS-optimized CV that stands out to employers.
              </p>

              {/* Pricing Cards */}
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {pricingPlans.map((plan) => (
                  <Card 
                    key={plan.id} 
                    className={`relative shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-elegant)] ${
                      plan.popular
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {plan.popular && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                        Most Popular
                      </Badge>
                    )}
                    <CardHeader className="text-center">
                      <CardTitle className="text-xl font-bold text-foreground">{plan.name}</CardTitle>
                      <div className="text-3xl font-bold text-primary">
                        SAR {plan.price}
                      </div>
                      <p className="text-sm text-muted-foreground">{plan.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button 
                        onClick={() => handleEnhancement(plan)}
                        disabled={isEnhancing && selectedPlan === plan.id}
                        className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        {isEnhancing && selectedPlan === plan.id ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Creating Order...
                          </>
                        ) : (
                          'Create Order'
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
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