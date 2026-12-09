import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Linkedin } from 'lucide-react';
import Navigation, { LINKEDIN_URL } from '@/components/Navigation';
import Footer from '@/components/Footer';
import NotFound from './NotFound';
import { formatDate, getPost } from '@/content/blog/posts';

const setMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
};

const BlogPost = () => {
  const { slug = '' } = useParams();
  const preview = new URLSearchParams(useLocation().search).has('preview');
  const post = getPost(slug, preview);

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} | Sanjay Khan`;
    setMeta('description', post.description);
    setMeta('og:title', post.title, 'property');
    setMeta('og:description', post.description, 'property');
    setMeta('og:image', `https://sanjaykhan.info${post.cover}`, 'property');
    window.scrollTo(0, 0);
  }, [post]);

  if (!post) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-28 pb-20">
        <article className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> All articles
          </Link>

          {post.series && (
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              {post.series}
              {post.part ? ` · Part ${post.part}` : ''}
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-medium leading-tight text-foreground mb-5">
            {post.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-4">{post.description}</p>
          <p className="text-sm text-muted-foreground mb-10">
            Sanjay Khan · {formatDate(post.date)} · {post.readMinutes} min read
          </p>

          <img src={post.cover} alt="" className="w-full rounded-xl border border-border mb-12" />

          <div
            className="prose prose-lg max-w-none dark:prose-invert
              prose-headings:font-display prose-headings:font-medium prose-headings:text-foreground
              prose-p:text-foreground/90 prose-li:text-foreground/90 prose-strong:text-foreground
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-img:rounded-lg prose-img:border prose-img:border-border
              prose-table:text-base prose-th:text-foreground prose-td:text-foreground/90"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({ href = '', children }) =>
                  href.startsWith('/') ? (
                    <Link to={href}>{children}</Link>
                  ) : (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {children}
                    </a>
                  ),
                img: ({ src, alt }) => (
                  <img src={src} alt={alt ?? ''} loading="lazy" className="w-full bg-white" />
                ),
              }}
            >
              {post.body}
            </ReactMarkdown>
          </div>

          <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
            <p className="text-muted-foreground">Comments and questions are welcome on LinkedIn.</p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:bg-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" /> Connect on LinkedIn
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
