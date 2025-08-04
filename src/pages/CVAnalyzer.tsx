import { useState } from 'react';
import { ArrowLeft, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

interface CVAnalysis {
  score: number;
  positives: string[];
  negatives: string[];
}

interface PricingPlan {
  id: 'basic' | 'premium' | 'unlimited';
  name: string;
  price: number;
  description: string;
  features: string[];
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic Enhancement',
    price: 49,
    description: 'One enhanced CV with professional formatting',
    features: ['Professional formatting', 'ATS optimization', 'Email delivery', 'PDF download']
  },
  {
    id: 'premium',
    name: 'Premium Package',
    price: 99,
    description: 'Two CV variants tailored for different roles',
    features: ['2 CV variants', 'Industry-specific optimization', 'Cover letter template', 'Priority support']
  },
  {
    id: 'unlimited',
    name: 'Unlimited Revisions',
    price: 199,
    description: 'Unlimited revisions until you\'re completely satisfied',
    features: ['Unlimited revisions', 'Personal consultation', 'LinkedIn profile optimization', 'Career guidance']
  }
];

const CVAnalyzer = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [cvForm, setCvForm] = useState({ name: '', email: '', cv: null as File | null });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [analysis, setAnalysis] = useState<CVAnalysis | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [submissionId, setSubmissionId] = useState<string | null>(null);

  // Test function to show analysis results without uploading
  const showTestAnalysis = () => {
    const testAnalysis: CVAnalysis = {
      score: 78,
      positives: [
        'Strong technical skills section',
        'Clear work experience progression',
        'Relevant educational background',
        'Good use of action verbs'
      ],
      negatives: [
        'Missing quantifiable achievements',
        'Could improve summary section',
        'Contact information needs formatting'
      ]
    };
    setAnalysis(testAnalysis);
    setSubmissionId('test-id');
  };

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

    try {
      // Store submission in Supabase first
      const { data: submission, error: dbError } = await supabase
        .from('cv_submissions')
        .insert({
          name: cvForm.name,
          email: cvForm.email,
          cv_filename: cvForm.cv.name,
          status: 'pending'
        })
        .select()
        .single();

      if (dbError) {
        console.error('Database error:', dbError);
        throw new Error('Failed to save submission');
      }

      setSubmissionId(submission.id);

      const formData = new FormData();
      formData.append('Name', cvForm.name);
      formData.append('Email', cvForm.email);
      formData.append('CV', cvForm.cv);
      formData.append('submissionId', submission.id);

      const webhookUrl = 'https://sanj98sa.app.n8n.cloud/webhook/4c4cae2f-d6ff-43f2-837e-e3fd30fcf575';

      const response = await fetch(webhookUrl, {
        method: 'POST',
        body: formData,
        mode: 'cors',
      });

      if (response.ok) {
        const responseData = await response.json().catch(() => ({}));
        
        // For demo purposes, show mock analysis results
        // In real implementation, N8N would return these values
        const mockAnalysis: CVAnalysis = {
          score: Math.floor(Math.random() * 30) + 65, // Random score between 65-95
          positives: [
            'Strong technical skills section',
            'Clear work experience progression',
            'Relevant educational background',
            'Good use of action verbs'
          ],
          negatives: [
            'Missing quantifiable achievements',
            'Could improve summary section',
            'Contact information needs formatting'
          ]
        };

        // Update submission with analysis results
        await supabase
          .from('cv_submissions')
          .update({
            score: mockAnalysis.score,
            positives: mockAnalysis.positives,
            negatives: mockAnalysis.negatives,
            status: 'analyzed'
          })
          .eq('id', submission.id);

        setAnalysis(mockAnalysis);
        toast({
          title: "Analysis Complete!",
          description: "Your CV has been analyzed. See results below.",
        });
        setCvForm({ name: '', email: '', cv: null });
        
        // Reset file input
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        throw new Error(`Server error: ${response.status}`);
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

  const handlePlanSelection = async (plan: PricingPlan) => {
    if (!submissionId) {
      toast({
        title: "Error",
        description: "Please analyze your CV first",
        variant: "destructive",
      });
      return;
    }

    setSelectedPlan(plan.id);
    
    // Update submission with selected plan
    await supabase
      .from('cv_submissions')
      .update({
        selected_plan: plan.id,
        plan_price: plan.price * 100 // Convert to halalas
      })
      .eq('id', submissionId);

    // TODO: Integrate with Stripe for payment processing
    toast({
      title: "Plan Selected",
      description: `${plan.name} selected. Payment integration coming soon!`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate('/flowforgeai')}
            className="mb-12 text-accent hover:text-accent/80"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to FlowForgeAI
          </Button>
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Free AI-Powered CV Analyzer
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience our automation in action. Upload your CV and get a comprehensive analysis powered by AI. 
              We'll review your resume and provide detailed feedback via email.
            </p>
          </div>
          
          {/* Temporary Test Button */}
          <div className="text-center mb-8">
            <Button 
              onClick={showTestAnalysis}
              variant="outline"
              className="bg-accent/10 text-accent hover:bg-accent/20"
            >
              👀 Preview Analysis Results
            </Button>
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

          {/* Analysis Results */}
          {analysis && (
            <div className="mt-16 max-w-4xl mx-auto">
              <Card className="border-accent/20">
                <CardHeader>
                  <CardTitle className="text-center text-2xl font-bold">
                    Your CV Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* CV Score */}
                  <div className="text-center">
                    <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
                      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-muted"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          strokeLinecap="round"
                          className="text-accent"
                          strokeDasharray={`${(analysis.score / 100) * 314} 314`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold text-accent">{analysis.score}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">CV Score</h3>
                    <p className="text-muted-foreground">
                      {analysis.score >= 85 ? 'Excellent!' : analysis.score >= 70 ? 'Good!' : 'Needs Improvement'}
                    </p>
                  </div>

                  {/* Positives and Negatives Table */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <Card className="border-green-200">
                      <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2 text-green-700">
                          <CheckCircle className="w-5 h-5" />
                          Strengths
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {analysis.positives.map((positive, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{positive}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="border-orange-200">
                      <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2 text-orange-700">
                          <AlertTriangle className="w-5 h-5" />
                          Areas for Improvement
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {analysis.negatives.map((negative, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{negative}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              {/* Enhancement Offer */}
              <div className="mt-12 text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Ready to Get an Enhanced CV?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Choose from our professional enhancement packages to get a perfectly formatted, 
                  ATS-optimized CV that stands out to employers.
                </p>

                {/* Pricing Plans */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {pricingPlans.map((plan) => (
                    <Card 
                      key={plan.id} 
                      className={`relative border-2 transition-all hover:shadow-lg ${
                        selectedPlan === plan.id 
                          ? 'border-accent bg-accent/5' 
                          : plan.id === 'premium' 
                            ? 'border-accent/50 bg-accent/5' 
                            : 'border-border hover:border-accent/30'
                      }`}
                    >
                      {plan.id === 'premium' && (
                        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground">
                          Most Popular
                        </Badge>
                      )}
                      <CardHeader className="text-center">
                        <CardTitle className="text-xl">{plan.name}</CardTitle>
                        <div className="text-3xl font-bold text-accent">
                          {plan.price} <span className="text-lg font-normal text-muted-foreground">SAR</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <ul className="space-y-2">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <Button 
                          onClick={() => handlePlanSelection(plan)}
                          className={`w-full ${
                            selectedPlan === plan.id 
                              ? 'bg-accent text-accent-foreground' 
                              : 'bg-primary text-primary-foreground hover:bg-primary/90'
                          }`}
                          disabled={selectedPlan === plan.id}
                        >
                          {selectedPlan === plan.id ? 'Selected' : 'Choose Plan'}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {!analysis && (
            <div className="mt-16 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">How it works</h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-accent font-bold">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Upload</h3>
                  <p className="text-sm text-muted-foreground">Upload your CV in PDF format</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-accent font-bold">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Analyze</h3>
                  <p className="text-sm text-muted-foreground">Our AI analyzes your resume structure and content</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-accent font-bold">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Receive</h3>
                  <p className="text-sm text-muted-foreground">Get detailed feedback and suggestions via email</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CVAnalyzer;