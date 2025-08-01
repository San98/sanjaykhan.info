import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import { useNavigate } from 'react-router-dom';

const CVAnalyzer = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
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
        </div>
      </div>
    </div>
  );
};

export default CVAnalyzer;