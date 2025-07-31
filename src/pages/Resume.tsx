import Navigation from '@/components/Navigation';
import { Download, Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Resume = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Professional Resume
            </h1>
            <p className="text-muted-foreground mb-6">
              A comprehensive overview of my professional experience and achievements
            </p>
            <Button className="bg-gradient-primary hover:opacity-90">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>

          {/* Experience Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-foreground">Professional Experience</h2>
            
            <div className="space-y-8">
              {/* Job 1 */}
              <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Senior Technology Leader</h3>
                    <p className="text-primary font-medium">Tech Innovation Corp</p>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm mt-2 md:mt-0">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-4">2022 - Present</span>
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>San Francisco, CA</span>
                  </div>
                </div>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Led cross-functional teams to deliver enterprise AI solutions, resulting in 40% efficiency gains</li>
                  <li>• Architected and implemented machine learning pipelines serving 1M+ daily active users</li>
                  <li>• Established technical vision and roadmap for AI product suite, securing $10M in new revenue</li>
                  <li>• Mentored 15+ engineers and data scientists, with 90% promotion rate within 2 years</li>
                </ul>
              </div>

              {/* Job 2 */}
              <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Principal Software Engineer</h3>
                    <p className="text-primary font-medium">Digital Solutions Inc</p>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm mt-2 md:mt-0">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-4">2019 - 2022</span>
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Seattle, WA</span>
                  </div>
                </div>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Designed and built scalable microservices architecture handling 100M+ requests daily</li>
                  <li>• Led technical due diligence for 3 strategic acquisitions totaling $50M</li>
                  <li>• Implemented DevOps practices reducing deployment time by 80% and improving reliability</li>
                  <li>• Collaborated with product teams to define technical requirements for new market initiatives</li>
                </ul>
              </div>

              {/* Job 3 */}
              <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Lead Developer</h3>
                    <p className="text-primary font-medium">Startup Ventures LLC</p>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm mt-2 md:mt-0">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-4">2016 - 2019</span>
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Austin, TX</span>
                  </div>
                </div>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Built MVP products from concept to launch for 3 successful startups</li>
                  <li>• Developed full-stack applications using modern frameworks and cloud technologies</li>
                  <li>• Established development processes and CI/CD pipelines for early-stage companies</li>
                  <li>• Worked directly with founders to translate business vision into technical solutions</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-foreground">Technical Skills</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Programming & Frameworks</h3>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'TypeScript', 'React', 'Node.js', 'TensorFlow', 'PyTorch', 'Docker', 'Kubernetes'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Cloud & Infrastructure</h3>
                <div className="flex flex-wrap gap-2">
                  {['AWS', 'Azure', 'GCP', 'Terraform', 'Jenkins', 'MongoDB', 'PostgreSQL', 'Redis'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-foreground">Education</h2>
            
            <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Master of Science in Computer Science</h3>
                  <p className="text-primary font-medium">Stanford University</p>
                  <p className="text-muted-foreground">Specialization: Artificial Intelligence</p>
                </div>
                <div className="flex items-center text-muted-foreground text-sm mt-2 md:mt-0">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>2014 - 2016</span>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-3xl font-bold mb-8 text-foreground">Certifications</h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'AWS Solutions Architect - Professional',
                'Google Cloud Professional ML Engineer',
                'Microsoft Azure AI Engineer',
                'Certified Kubernetes Administrator (CKA)'
              ].map((cert, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-card rounded-lg border border-border">
                  <div className="w-3 h-3 bg-gradient-primary rounded-full"></div>
                  <span className="text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Resume;