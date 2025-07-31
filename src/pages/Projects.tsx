import Navigation from '@/components/Navigation';
import { ExternalLink, Github, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'AI-Powered Analytics Platform',
      description: 'Enterprise-grade analytics platform leveraging machine learning to provide predictive insights for business operations.',
      image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['Python', 'TensorFlow', 'React', 'AWS', 'PostgreSQL'],
      category: 'Machine Learning',
      year: '2024',
      status: 'Production',
      github: '#',
      demo: '#'
    },
    {
      id: 2,
      title: 'Microservices Architecture Framework',
      description: 'Scalable microservices framework with built-in monitoring, logging, and automated deployment capabilities.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['Node.js', 'Docker', 'Kubernetes', 'MongoDB', 'Redis'],
      category: 'Infrastructure',
      year: '2023',
      status: 'Open Source',
      github: '#',
      demo: '#'
    },
    {
      id: 3,
      title: 'Real-time Collaboration Tool',
      description: 'Web-based collaborative platform enabling real-time document editing and team communication.',
      image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['TypeScript', 'Socket.io', 'React', 'Express', 'WebRTC'],
      category: 'Web Application',
      year: '2023',
      status: 'Production',
      github: '#',
      demo: '#'
    },
    {
      id: 4,
      title: 'Blockchain Supply Chain Tracker',
      description: 'Decentralized application for tracking products through supply chain using blockchain technology.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['Solidity', 'Web3.js', 'React', 'IPFS', 'Ethereum'],
      category: 'Blockchain',
      year: '2022',
      status: 'Prototype',
      github: '#',
      demo: '#'
    },
    {
      id: 5,
      title: 'Computer Vision Quality Control',
      description: 'AI-powered quality control system using computer vision to detect defects in manufacturing processes.',
      image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'Docker'],
      category: 'Computer Vision',
      year: '2022',
      status: 'Production',
      github: '#',
      demo: '#'
    },
    {
      id: 6,
      title: 'Natural Language Processing API',
      description: 'RESTful API providing sentiment analysis, entity recognition, and text summarization capabilities.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      technologies: ['Python', 'spaCy', 'BERT', 'FastAPI', 'Redis'],
      category: 'NLP',
      year: '2021',
      status: 'Production',
      github: '#',
      demo: '#'
    }
  ];

  const categories = ['All', 'Machine Learning', 'Infrastructure', 'Web Application', 'Blockchain', 'Computer Vision', 'NLP'];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Featured Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of innovative solutions and technical achievements across various domains, 
              from AI and machine learning to blockchain and web applications.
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

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="bg-card border-border hover:border-primary/50 transition-all duration-300 group">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                      {project.status}
                    </span>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Calendar className="w-3 h-3 mr-1" />
                      {project.year}
                    </div>
                  </div>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 border-primary/30 hover:border-primary">
                      <Github className="w-3 h-3 mr-1" />
                      Code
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

          {/* Call to Action */}
          <div className="text-center mt-16 p-8 bg-card rounded-lg border border-border">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Interested in Collaborating?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I'm always excited to work on innovative projects and explore new technologies. 
              Let's discuss how we can bring your ideas to life.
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