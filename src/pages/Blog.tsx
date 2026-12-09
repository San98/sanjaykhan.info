import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { posts, formatDate } from '@/lib/posts';

const Blog = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <main className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">Articles</p>
        <h1 className="text-4xl sm:text-5xl font-medium text-foreground mb-4">Writing on insurance & technology</h1>
        <p className="text-lg text-muted-foreground mb-14">
          Notes from the work: core system modernization, pricing, digital transformation and AI in insurance.
        </p>

        {posts.length === 0 ? (
          <p className="text-muted-foreground">Articles coming soon.</p>
        ) : (
          <ol className="divide-y divide-border border-y border-border">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="group block py-8">
                  <p className="text-sm text-muted-foreground mb-2">
                    {formatDate(p.date)} · {p.readingMinutes} min read
                  </p>
                  <h2 className="text-2xl font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                    {p.title}
                  </h2>
                  {p.summary && <p className="text-muted-foreground leading-relaxed mb-3">{p.summary}</p>}
                  <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    Read article <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </main>
    <Footer />
  </div>
);

export default Blog;
