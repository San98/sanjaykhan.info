import Navigation from '@/components/Navigation';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
const profileImage = '/lovable-uploads/0a88c07a-ad14-4d27-afdc-c3da2c9b1b30.png';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
            <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-primary shadow-glow-primary">
              <img
                src={profileImage}
                alt="Professional Profile"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-5xl font-bold mb-4">
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Insurance Technology Leader
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-6 max-w-2xl">
                Passionate about leveraging cutting-edge technology to solve complex problems 
                and drive innovation. Specializing in AI solutions, product development, and 
                digital transformation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button className="bg-gradient-primary hover:opacity-90 transition-opacity">
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Get In Touch
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Professional Background</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                With over a decade of experience in technology leadership, I've had the privilege 
                of working with industry-leading companies to architect and implement innovative 
                solutions that drive business growth.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                My expertise spans from traditional software development to cutting-edge AI 
                implementations, with a particular focus on generative AI and machine learning 
                applications in enterprise environments.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I believe in the power of technology to transform businesses and am passionate 
                about helping organizations navigate their digital transformation journey.
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Core Expertise</h2>
              <div className="space-y-4">
                {[
                  'AI & Machine Learning Strategy',
                  'Product Development & Management',
                  'Digital Transformation Leadership',
                  'Technical Architecture & Design',
                  'Team Leadership & Mentoring',
                  'Startup & Enterprise Consulting'
                ].map((skill, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                    <span className="text-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mt-16 p-8 bg-card rounded-lg border border-border">
            <h2 className="text-3xl font-bold mb-6 text-center text-foreground">My Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Innovation</h3>
                <p className="text-muted-foreground">
                  Constantly pushing boundaries and exploring new technologies to create 
                  breakthrough solutions.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Collaboration</h3>
                <p className="text-muted-foreground">
                  Building strong partnerships and fostering team environments that bring 
                  out the best in everyone.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Impact</h3>
                <p className="text-muted-foreground">
                  Focusing on solutions that create measurable value and drive meaningful 
                  business outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;