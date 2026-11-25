import Navigation from '@/components/Navigation';
import { Download, Calendar, MapPin, Mail } from 'lucide-react';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const Resume = () => {
  const handleDownloadPDF = () => {
    window.print();
  };
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-medium mb-3 text-foreground">
              Sanjay Khan
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              Insurance Product Manager
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:snj.khan@gmail.com" className="hover:text-foreground">snj.khan@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Riyadh, Saudi Arabia</span>
              </div>
            </div>
            <Button className="bg-primary hover:opacity-90 rounded-full print:hidden" onClick={handleDownloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>

          {/* Summary Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-medium mb-6 text-foreground">Professional Summary</h2>
            <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Accomplished Insurance Product Manager with over 10 years of experience in the General Insurance domain, with deep specialization in Motor Insurance and exposure to multiple lines of business including Health, Travel, Cyber, and Medical Malpractice. Extensive expertise in product lifecycle management, business process modeling, digital transformation, and system integration across complex insurance ecosystems.
              </p>
              <ul className="text-muted-foreground space-y-2 list-disc pl-6">
                <li>Strong domain expertise in pricing, underwriting, claims, fraud detection, and reinsurance systems, with a proven ability to align product features and technical implementations to business goals, regulatory requirements, and customer needs.</li>
                <li>Successfully managed end-to-end integration of rating and underwriting systems with diverse sales and service channels including web, agent portals, customer portals, aggregators, leasing, bancassurance, affinity programs, and government platforms.</li>
                <li>Hands-on experience in conceptualizing, modeling, and launching insurance products using low-code/no-code platforms, enabling rapid deployment and iteration in fast-paced markets.</li>
                <li>Demonstrated collaboration with underwriting, pricing, actuarial, and compliance teams to build innovative, scalable, and regulation-compliant insurance offerings.</li>
                <li>Worked on optimizing operational processes using AI and generative AI, including use cases like intelligent document processing, customer interaction automation, and insights-driven decision-making to improve efficiency and service delivery.</li>
              </ul>
            </div>
          </section>

          {/* Experience Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-medium mb-8 text-foreground">Professional Experience</h2>
            
            <div className="space-y-8">
              {/* Current Role */}
              <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Product Manager - Motor</h3>
                    <p className="text-primary font-medium">Al Rajhi Takaful</p>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm mt-2 md:mt-0">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-4">Feb 2021 - Present</span>
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Riyadh, Saudi Arabia</span>
                  </div>
                </div>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Successfully managed insurance products end-to-end as a Product Manager, from ideation to launch and continuous improvement—focusing on optimizing sales journeys, claims processes, and digital channel performance to drive product adoption and customer satisfaction.</li>
                  <li>• Led the successful replacement of a legacy claims fraud detection system (FRISS) with an advanced AI-driven platform, resulting in a 45% reduction in false positives.</li>
                  <li>• Led the Enterprise Master Data Management (MDM) project, building a company-wide MDM platform to ensure unified, accurate, and consistent data across multiple insurance lines and operational systems.</li>
                  <li>• Managed the migration of the legacy core insurance system to a new, cutting-edge Policy Administration System for Motor Insurance, involved throughout the project lifecycle—from Proof of Concept (POC) through to live deployment.</li>
                  <li>• Collaborated closely with Heads of Underwriting across various lines of business (Motor, Health, Travel, Cyber, Medical Malpractice) to conceptualize, model, and design new insurance products, ensuring alignment with business goals and regulatory requirements.</li>
                  <li>• Led end-to-end integration of rating and pricing systems (iFoundry, FICO Blaze) with multiple digital and offline distribution channels, including web sales, agent portals, aggregators, bancassurance, leasing partners, and government platforms.</li>
                </ul>
              </div>

              {/* Previous Role */}
              <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Business Analyst</h3>
                    <p className="text-primary font-medium">ValueMomentum Software Services Pvt Ltd</p>
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm mt-2 md:mt-0">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-4">Dec 2016 - May 2021</span>
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Hyderabad, India</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-medium text-foreground mb-2">Client: Reliance General Insurance, Mumbai</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Modeling business requirements in IFoundry Rating Engine for all RGI web applications to call core premium calculation logic. RGI has 24 Line of Business maintained by iFoundry, including Motor, Health and Marine insurance.
                    </p>
                    <ul className="text-muted-foreground space-y-2">
                      <li>• Requirement organization and management through continuous planning and monitoring</li>
                      <li>• Modeling general insurance products using in-house tool (iFoundry) to match business requirements</li>
                      <li>• Translating and simplifying client business requirements for technical teams</li>
                      <li>• Participated in user acceptance testing and new system functionality testing</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-foreground mb-2">Client: ICICI Lombard, Mumbai</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      General Insurance project with 7 Line of Business (LOB) and 40 Products including Health, Engineering, Fire, Marine, Motor, Travel and Miscellaneous. Maintenance and Production support for Quote Management System (QMS), Path Finder Policy Administrative System, and Blaze rule validation tool.
                    </p>
                    <ul className="text-muted-foreground space-y-2">
                      <li>• Requirement gathering and preparation of UD, BRS and BRD documents</li>
                      <li>• Converting business requirements to functional requirements</li>
                      <li>• Liaised with technical team to enable design and development phase</li>
                      <li>• Validated test cases and assigned to QA team with functional testing</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-medium mb-8 text-foreground">Technical Skills</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Microsoft Technologies</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Microsoft Project', 'Word', 'Visio', 'PowerPoint', 'SQL'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Project Management Tools</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['BugZilla', 'Jira', 'RMA', 'HP ALM/Quality Center'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">PAS & Enterprise Systems</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['DuckCreek', 'GuideWire', 'iFoundry', 'EMBLEM', 'RADAR'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Data Analytics & Reporting</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['QlikView', 'Tableau', 'Alteryx', 'Power BI'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Rating Engines & Design Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {['iFoundry', 'FICO Blaze', 'Balsamiq', 'Mockingbot', 'StarUML'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-medium mb-8 text-foreground">Education</h2>
            
            <div className="bg-card p-6 rounded-lg border border-border shadow-elegant">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Bachelor of Technology in Civil Engineering</h3>
                  <p className="text-primary font-medium">IIIT-Nuzvid, RGUKT</p>
                </div>
                <div className="flex items-center text-muted-foreground text-sm mt-2 md:mt-0">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>2014</span>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-3xl font-medium mb-8 text-foreground">Certifications</h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { name: '(IF3) Insurance underwriting process', org: 'CII' },
                { name: '(W01) Award in General Insurance (English)', org: 'CII' },
                { name: 'Insurance Foundations Professional Exam', org: 'Financial Academy, KSA' }
              ].map((cert, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
                  <div>
                    <div className="w-3 h-3 bg-gradient-primary rounded-full mb-2"></div>
                    <span className="text-foreground font-medium">{cert.name}</span>
                    <p className="text-muted-foreground text-sm">{cert.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Resume;