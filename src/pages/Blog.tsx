import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { formatDate, getPosts } from '@/content/blog/posts';

const Blog = () => {
  const preview = new URLSearchParams(useLocation().search).has('preview');
  const posts = getPosts(preview);

  useEffect(() => {
    document.title = 'Blog | Sanjay Khan';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <header className="mb-14">
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-foreground mb-4">Blog</h1>
            <p className="text-lg text-muted-foreground">
              Practical writing on insurance, underwriting systems and agentic AI, from someone who builds them.
            </p>
          </header>

          {posts.length === 0 ? (
            <p className="text-muted-foreground">The first articles are coming soon.</p>
          ) : (
            <div className="space-y-12">
              {posts.map((post) => (
                <article key={post.slug} className="group">
                  <Link to={`/blog/${post.slug}${preview ? '?preview' : ''}`} className="block">
                    <img
                      src={post.cover}
                      alt=""
                      className="w-full aspect-[16/9] object-cover rounded-xl border border-border mb-5"
                      loading="lazy"
                    />
                    {post.series && (
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                        {post.series}
                        {post.part ? ` · Part ${post.part}` : ''}
                      </p>
                    )}
                    <h2 className="font-display text-2xl sm:text-3xl font-medium text-foreground group-hover:text-primary transition-colors mb-3">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground mb-3">{post.description}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      {formatDate(post.date)} · {post.readMinutes} min read
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
