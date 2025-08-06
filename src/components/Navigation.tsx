import { Link, useLocation } from 'react-router-dom';
import { Home, User, FileText, Code, BookOpen, Mail } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: User, label: 'About', path: '/about' },
    { icon: FileText, label: 'Resume', path: '/resume' },
    { icon: Code, label: 'Projects', path: '/projects' },
    { icon: BookOpen, label: 'Blog', path: '/blog' },
    { icon: Mail, label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <Link 
            to="/" 
            className="text-lg sm:text-xl font-bold bg-gradient-primary bg-clip-text text-transparent"
          >
            Sanjay Khan
          </Link>
          
          <div className="flex items-center space-x-4 sm:space-x-8">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 sm:space-x-2 transition-all duration-300 ${
                    isActive 
                      ? 'text-accent' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <item.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span className="hidden sm:inline text-sm sm:text-base">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;