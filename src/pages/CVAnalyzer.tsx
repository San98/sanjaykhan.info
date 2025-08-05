import { useState } from 'react';
import { ArrowLeft, CheckCircle, AlertTriangle, Loader2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import { useNavigate } from 'react-router-dom';

interface CVAnalysis {
  score: number;
  strengths: string[];
  improvements: string[];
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
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [analysis, setAnalysis] = useState<CVAnalysis | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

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

    try {
      const webhookFormData = new FormData();
      webhookFormData.append('name', formData.name);
      webhookFormData.append('email', formData.email);
      webhookFormData.append('cv', formData.cv);

      const response = await fetch('/cvpro/analyze', {
        method: 'POST',
        body: webhookFormData,
      });

      if (response.ok) {
        // For demo purposes, showing mock analysis
        // In real implementation, this would come from the backend
        const mockAnalysis: CVAnalysis = {
          score: Math.floor(Math.random() * 30) + 70,
          strengths: [
            'Strong technical skills section with relevant technologies',
            'Clear work experience progression showing career growth',
            'Relevant educational background for the field',
            'Good use of action verbs throughout the document'
          ],
          improvements: [
            'Add quantifiable achievements with specific numbers',
            'Improve summary section to be more compelling',
            'Format contact information more professionally',
            'Include more industry-specific keywords'
          ],
          checklist: [
            'Update contact information format',
            'Add 2-3 quantified achievements per role',
            'Optimize for ATS systems',
            'Proofread for grammar and spelling',
            'Tailor keywords to target job descriptions'
          ]
        };

        setAnalysis(mockAnalysis);
        toast({
          title: "Analysis Complete!",
          description: "Your CV has been analyzed. See results below.",
        });
        
        // Reset form
        setFormData({ name: '', email: '', cv: null });
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        throw new Error(`Analysis failed: ${response.status}`);
      }
    } catch (error) {
      console.error('CV analysis error:', error);
      toast({
        title: "Error",
        description: "Analysis failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleEnhancement = async (plan: PricingPlan) => {
    if (!formData.email && !analysis) {
      toast({
        title: "Error",
        description: "Please analyze your CV first",
        variant: "destructive",
      });
      return;
    }

    setSelectedPlan(plan.id);
    setIsEnhancing(true);

    try {
      const response = await fetch('/cvpro/enhance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          plan: plan.id,
          planName: plan.name,
          price: plan.price
        }),
      });

      if (response.ok) {
        toast({
          title: "Enhancement Started!",
          description: `Your ${plan.name} plan has been activated. You'll receive your enhanced CV via email.`,
        });
      } else {
        throw new Error(`Enhancement failed: ${response.status}`);
      }
    } catch (error) {
      console.error('Enhancement error:', error);
      toast({
        title: "Error",
        description: "Enhancement failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate('/flowforgeai')}
            className="mb-8 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to FlowForgeAI
          </Button>
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              CV-Pro
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              AI-powered CV Analyzer + Enhancer
            </p>
            <p className="text-gray-500 mt-2">
              Upload your CV, get instant AI feedback, and enhance it professionally
            </p>
          </div>
          
          {/* CV Upload Form */}
          <Card className="max-w-xl mx-auto shadow-lg border border-gray-200 rounded-xl mb-12">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Upload Your CV</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleCVSubmit} className="space-y-6">
                <Input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="h-12"
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="h-12"
                />
                <div>
                  <Input
                    type="file"
                    accept=".pdf"
                    required
                    onChange={(e) => setFormData({...formData, cv: e.target.files?.[0] || null})}
                    className="h-12"
                  />
                  <p className="text-sm text-gray-500 mt-2">PDF files only</p>
                </div>
                <Button 
                  type="submit" 
                  disabled={isAnalyzing}
                  className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Analyze My CV'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-8">
              {/* Score Display */}
              <Card className="shadow-lg border border-gray-200 rounded-xl">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-32 h-32 mb-4 relative">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        stroke="#e5e7eb"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        stroke="#3b82f6"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${(analysis.score / 100) * 314} 314`}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold text-blue-600">{analysis.score}/100</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">CV Score</h3>
                  <p className="text-gray-600">
                    {analysis.score >= 85 ? 'Excellent CV!' : analysis.score >= 70 ? 'Good CV with room for improvement' : 'Needs significant improvement'}
                  </p>
                </CardContent>
              </Card>

              {/* Feedback Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                {/* Strengths */}
                <Card className="shadow-lg border border-green-200 rounded-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-green-700">
                      <CheckCircle className="w-5 h-5" />
                      Key Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {analysis.strengths.map((strength, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Improvements */}
                <Card className="shadow-lg border border-orange-200 rounded-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-orange-700">
                      <AlertTriangle className="w-5 h-5" />
                      Key Improvements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {analysis.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Actionable Checklist */}
                <Card className="shadow-lg border border-blue-200 rounded-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-blue-700">
                      <Star className="w-5 h-5" />
                      Actionable Checklist
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {analysis.checklist.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-4 h-4 border border-blue-500 rounded mt-0.5 flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Enhancement CTA */}
              <div className="mt-12 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Want a professionally enhanced CV?
                </h2>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                  Choose from our professional enhancement packages to get a perfectly formatted, 
                  ATS-optimized CV that stands out to employers.
                </p>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {pricingPlans.map((plan) => (
                    <Card 
                      key={plan.id} 
                      className={`relative shadow-lg rounded-xl border-2 transition-all hover:shadow-xl ${
                        plan.popular
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {plan.popular && (
                        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white">
                          Most Popular
                        </Badge>
                      )}
                      <CardHeader className="text-center">
                        <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                        <div className="text-3xl font-bold text-blue-600">
                          SAR {plan.price}
                        </div>
                        <p className="text-sm text-gray-600">{plan.description}</p>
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
                          onClick={() => handleEnhancement(plan)}
                          disabled={isEnhancing && selectedPlan === plan.id}
                          className={`w-full h-12 ${
                            plan.popular 
                              ? 'bg-blue-600 hover:bg-blue-700' 
                              : 'bg-gray-800 hover:bg-gray-900'
                          }`}
                        >
                          {isEnhancing && selectedPlan === plan.id ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Processing...
                            </>
                          ) : (
                            'Pay & Enhance'
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CVPro;