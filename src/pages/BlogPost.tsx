import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Linkedin } from 'lucide-react';
import Navigation, { LINKEDIN_URL } from '@/components/Navigation';
import Footer from '@/components/Footer';
import { getPost, formatDate } from '@/lib/posts';

const BlogPost = () => {
  const { slug = '' } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    if (post) document.title = `${post.title} | Sanjay Khan`;
    return () => { document.title = 'Sanjay Khan | Insurance Product Manager, Riyadh'; };
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-28 pb-24">
        <article className="max-w-2xl mx-auto px-5 sm:px-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-10">
            <ArrowLeft className="w-4 h-4" /> All articles
          </Link>
          <p className="text-sm text-muted-foreground mb-4">
            {formatDate(post.date)} · {post.readingMinutes} min read
          </p>
          <h1 className="text-4xl sm:text-5xl font-medium leading-tight text-foreground mb-6">{post.title}</h1>
          {post.summary && <p className="text-xl text-muted-foreground leading-relaxed mb-10">{post.summary}</p>}
          <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />

          <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <p className="text-muted-foreground">Written by <span className="text-foreground font-medium">Sanjay Khan</span>, Riyadh</p>
            <div className="flex gap-3">
              {post.linkedin && (
                <a href={post.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium hover:border-foreground/40">
                  Discuss on LinkedIn
                </a>
              )}
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium hover:bg-primary">
                <Linkedin className="w-4 h-4" /> Follow
              </a>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
