import Navigation from '@/components/Navigation';
import { ExternalLink, Play, Settings, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Projects = () => {
  const automationWorkflows = [
    {
      id: 1,
      title: 'Resume Screening & Evaluation',
      description: 'Automated resume processing workflow that extracts candidate information, evaluates qualifications, and provides hiring recommendations using AI analysis.',
      image: '/lovable-uploads/0bc3f295-8751-480a-8e19-371c49fa85b2.png',
      components: ['Upload CV', 'Personal Data Extraction', 'Summarization Chain', 'Qualifications Analysis', 'Google Gemini AI', 'Email Notifications'],
      category: 'HR Automation',
      complexity: 'Advanced',
      status: 'Production Ready',
      useCase: 'Human Resources'
    },
    {
      id: 2,
      title: 'Claims Assessment Workflow',
      description: 'Streamlined claims processing automation that handles form submissions, field editing, and sends targeted communications to companies and customers.',
      image: '/lovable-uploads/96b8a4e9-6f8a-4d39-bc36-f230193bb089.png',
      components: ['Form Submission', 'Field Editing', 'Message Model', 'Email Automation', 'Sheet Integration'],
      category: 'Insurance',
      complexity: 'Intermediate',
      status: 'Production Ready',
      useCase: 'Claims Processing'
    },
    {
      id: 3,
      title: 'Fraud Analysis System',
      description: 'Intelligent fraud detection workflow combining form processing, AI image analysis, and automated reporting for comprehensive fraud assessment.',
      image: '/lovable-uploads/21fcc2e6-bcf3-4c48-bbb0-90ece3de4286.png',
      components: ['Form Processing', 'AI Image Analysis', 'Field Separation', 'Data Merging', 'Conditional Logic', 'Automated Reporting'],
      category: 'Insurance',
      complexity: 'Advanced',
      status: 'Production Ready',
      useCase: 'Fraud Detection'
    }
  ];

  const categories = ['All', 'Insurance', 'HR Automation'];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              N8N/Automation Samples
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Advanced workflow automation solutions designed for insurance and business process optimization. 
              These samples demonstrate practical applications of N8N for complex business scenarios.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === 'All' ? 'default' : 'outline'}
                className={category === 'All' ? 'bg-gradient-primary' : 'border-primary/30 hover:border-primary'}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Automation Workflows Grid */}
          <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {automationWorkflows.map((workflow) => (
              <Card key={workflow.id} className="bg-card border-border hover:border-primary/50 transition-all duration-300 group">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={workflow.image} 
                    alt={workflow.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {workflow.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                      {workflow.complexity}
                    </span>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {workflow.title}
                    </CardTitle>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Settings className="w-3 h-3 mr-1" />
                      {workflow.status}
                    </div>
                  </div>
                  <CardDescription className="text-muted-foreground">
                    {workflow.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-foreground mb-2">Key Components:</h4>
                    <div className="flex flex-wrap gap-1">
                      {workflow.components.slice(0, 4).map((component) => (
                        <span
                          key={component}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                        >
                          {component}
                        </span>
                      ))}
                      {workflow.components.length > 4 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                          +{workflow.components.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="font-medium">Use Case:</span>
                      <span className="ml-2">{workflow.useCase}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 border-primary/30 hover:border-primary">
                      <Play className="w-3 h-3 mr-1" />
                      View Workflow
                    </Button>
                    <Button size="sm" className="flex-1 bg-gradient-primary hover:opacity-90">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Automation Benefits */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border text-center p-6">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Process Optimization</h3>
              <p className="text-muted-foreground text-sm">
                Streamline complex business processes with intelligent automation workflows.
              </p>
            </Card>

            <Card className="bg-card border-border text-center p-6">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Rapid Deployment</h3>
              <p className="text-muted-foreground text-sm">
                Production-ready workflows that can be deployed and scaled quickly.
              </p>
            </Card>

            <Card className="bg-card border-border text-center p-6">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Integration Ready</h3>
              <p className="text-muted-foreground text-sm">
                Seamlessly integrate with existing systems and third-party services.
              </p>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 p-8 bg-card rounded-lg border border-border">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Need Custom Automation Solutions?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I specialize in creating tailored automation workflows for insurance and business processes. 
              Let's discuss how automation can transform your operations.
            </p>
            <Button className="bg-gradient-primary hover:opacity-90">
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;