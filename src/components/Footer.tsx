import { Link } from 'react-router-dom';
import { LINKEDIN_URL } from '@/components/Navigation';

const Footer = () => (
  <footer className="border-t border-border print:hidden">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row gap-4 justify-between text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Sanjay Khan · Riyadh, Saudi Arabia</p>
      <div className="flex gap-6">
        <Link to="/resume" className="hover:text-foreground">Resume</Link>
        <Link to="/projects" className="hover:text-foreground">Projects</Link>
        <Link to="/blog" className="hover:text-foreground">Blog</Link>
        <a href="mailto:snj.khan@gmail.com" className="hover:text-foreground">Email</a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LinkedIn</a>
      </div>
    </div>
  </footer>
);

export default Footer;
