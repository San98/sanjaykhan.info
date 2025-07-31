import Navigation from '@/components/Navigation';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'The Future of AI in Enterprise: Practical Implementation Strategies',
      excerpt: 'Exploring how enterprises can successfully implement AI solutions while avoiding common pitfalls and maximizing ROI.',
      category: 'Artificial Intelligence',
      readTime: '8 min read',
      publishDate: '2024-01-15',
      featured: true,
      tags: ['AI', 'Enterprise', 'Strategy']
    },
    {
      id: 2,
      title: 'Building Scalable Microservices: Lessons from Production',
      excerpt: 'Key insights and best practices learned from architecting and maintaining microservices at scale.',
      category: 'Architecture',
      readTime: '12 min read',
      publishDate: '2024-01-08',
      featured: false,
      tags: ['Microservices', 'Architecture', 'DevOps']
    },
    {
      id: 3,
      title: 'Generative AI: Beyond the Hype - Real Business Applications',
      excerpt: 'A practical look at how generative AI is creating tangible value in various industry sectors.',
      category: 'Machine Learning',
      readTime: '10 min read',
      publishDate: '2023-12-22',
      featured: true,
      tags: ['Generative AI', 'Business', 'Innovation']
    },
    {
      id: 4,
      title: 'The Developer\'s Guide to Modern Cloud Architecture',
      excerpt: 'Understanding cloud-native patterns and how to design applications for optimal performance and cost.',
      category: 'Cloud Computing',
      readTime: '15 min read',
      publishDate: '2023-12-15',
      featured: false,
      tags: ['Cloud', 'Architecture', 'Performance']
    },
    {
      id: 5,
      title: 'Leadership in Tech: Building High-Performing Engineering Teams',
      excerpt: 'Strategies for effective technical leadership and creating environments where engineers thrive.',
      category: 'Leadership',
      readTime: '7 min read',
      publishDate: '2023-12-01',
      featured: false,
      tags: ['Leadership', 'Team Building', 'Management']
    },
    {
      id: 6,
      title: 'Machine Learning Model Deployment: Production Best Practices',
      excerpt: 'From development to production: ensuring your ML models perform reliably at scale.',
      category: 'MLOps',
      readTime: '11 min read',
      publishDate: '2023-11-18',
      featured: false,
      tags: ['MLOps', 'Deployment', 'Production']
    }
  ];

  const featuredPost = posts.find(post => post.featured);
  const regularPosts = posts.filter(post => !post.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Tech Insights & Thoughts
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Sharing insights on technology leadership, AI innovation, and practical engineering solutions 
              from years of hands-on experience in the industry.
            </p>
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Featured Article</h2>
              <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 group">
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {featuredPost.category}
                    </span>
                    <span className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                      Featured
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {formatDate(featuredPost.publishDate)}
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Clock className="w-4 h-4 mr-2" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag) => (
                      <span key={tag} className="flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Button className="bg-gradient-primary hover:opacity-90">
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Regular Posts Grid */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-foreground">Recent Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <Card key={post.id} className="bg-card border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {post.category}
                      </span>
                      <div className="flex items-center text-muted-foreground text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="flex items-center text-muted-foreground text-sm mb-4">
                      <Calendar className="w-4 h-4 mr-2" />
                      {formatDate(post.publishDate)}
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <Button variant="outline" size="sm" className="w-full border-primary/30 hover:border-primary">
                      Read More
                      <ArrowRight className="w-3 h-3 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-16 p-8 bg-gradient-subtle rounded-lg border border-border text-center">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Stay Updated</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Subscribe to get the latest articles on technology leadership, AI insights, and engineering best practices 
              delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <Button className="bg-gradient-primary hover:opacity-90">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;