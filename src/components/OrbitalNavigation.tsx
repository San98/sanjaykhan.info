import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, FileText, Code, Mail, Linkedin, Zap, ScanText, type LucideIcon } from 'lucide-react';
import profileImage from '/lovable-uploads/0a88c07a-ad14-4d27-afdc-c3da2c9b1b30.png';

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  path: string;
  angle: number;
}

const navItems: NavItem[] = [
  { id: 'about', label: 'About', icon: User, path: '/about', angle: 0 },
  { id: 'resume', label: 'Resume', icon: FileText, path: '/resume', angle: 51 },
  { id: 'projects', label: 'Projects', icon: Code, path: '/projects', angle: 103 },
  { id: 'cv-analyzer', label: 'CV Analyzer', icon: ScanText, path: '/flowforgeai#cv-analyzer', angle: 154 },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, path: 'https://www.linkedin.com/in/sanjay-khan-a90363104', angle: 206 },
  { id: 'flowforge', label: 'FlowForgeAI', icon: Zap, path: '/flowforgeai', angle: 257 },
  { id: 'contact', label: 'Contact', icon: Mail, path: '/contact', angle: 309 },
];

export const OrbitalNavigation = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Trigger initial animation
    setIsAnimating(true);
  }, []);

  const handleNavigation = (path: string) => {
    if (path.startsWith('http')) {
      window.open(path, '_blank');
    } else {
      navigate(path);
    }
  };

  const orbitRadius = 180;
  const centerSize = 140;
  const orbitItemSize = 80;

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Main title and subtitle - moved higher to prevent overlap */}
      <div className={`absolute top-8 left-1/2 transform -translate-x-1/2 text-center transition-all duration-1000 z-20 ${
        isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
      }`}>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          FlowForgeAI
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          Insurance Technology Leader
        </p>
      </div>

      {/* Background orbital rings for visual effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-96 h-96 rounded-full border border-border/20 animate-spin-slow" style={{ animationDuration: '30s' }} />
        <div className="absolute w-[500px] h-[500px] rounded-full border border-border/10 animate-spin-slow" style={{ animationDuration: '45s', animationDirection: 'reverse' }} />
      </div>

      {/* Central profile image - properly centered */}
      <div className="relative z-10 flex items-center justify-center">
        <div 
          className={`relative rounded-full overflow-hidden border-4 border-primary shadow-glow-primary transition-all duration-1000 ${
            isAnimating ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
          style={{ width: `${centerSize}px`, height: `${centerSize}px` }}
        >
          <img
            src={profileImage}
            alt="FlowForgeAI - AI & Automation Solutions"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        </div>

        {/* Orbital navigation items */}
        {navItems.map((item, index) => {
          const x = Math.cos((item.angle * Math.PI) / 180) * orbitRadius;
          const y = Math.sin((item.angle * Math.PI) / 180) * orbitRadius;

          return (
            <div
              key={item.id}
              className={`absolute cursor-pointer transition-all duration-1000 ${
                isAnimating 
                  ? 'scale-100 opacity-100' 
                  : 'scale-0 opacity-0'
              }`}
              style={{
                left: `calc(50% + ${x}px - ${orbitItemSize / 2}px)`,
                top: `calc(50% + ${y}px - ${orbitItemSize / 2}px)`,
                transitionDelay: `${(index + 1) * 200}ms`,
                width: `${orbitItemSize}px`,
                height: `${orbitItemSize}px`,
              }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleNavigation(item.path)}
            >
               <div
                className={`w-full h-full rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  item.id === 'flowforge' 
                    ? 'border-accent bg-accent/10 shadow-lg animate-[pulse_3s_ease-in-out_infinite]' 
                    : hoveredItem === item.id
                      ? 'border-accent bg-accent/10 shadow-glow-accent scale-110'
                      : 'border-primary/50 bg-card hover:border-primary hover:bg-primary/5'
                }`}
               >
                 <item.icon 
                   size={24} 
                   className={`transition-all duration-300 ${
                     item.id === 'flowforge'
                       ? 'text-accent animate-[pulse_3s_ease-in-out_infinite]'
                       : hoveredItem === item.id ? 'text-accent scale-110' : 'text-foreground'
                   }`} 
                 />
               </div>

              {/* Label that appears on hover */}
              <div
                className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-card border border-border rounded-lg text-sm font-medium transition-all duration-300 ${
                  hoveredItem === item.id
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
              >
                {item.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Connecting lines animation */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {navItems.map((item, index) => {
          const x1 = orbitRadius * 0.5; // Start closer to center
          const y1 = orbitRadius * 0.5;
          const x2 = Math.cos((item.angle * Math.PI) / 180) * (orbitRadius * 0.8);
          const y2 = Math.sin((item.angle * Math.PI) / 180) * (orbitRadius * 0.8);

          return (
            <line
              key={`line-${item.id}`}
              x1="50%"
              y1="50%"
              x2={`calc(50% + ${x2}px)`}
              y2={`calc(50% + ${y2}px)`}
              stroke="hsl(var(--primary))"
              strokeWidth="1"
              opacity={hoveredItem === item.id ? "0.6" : "0.2"}
              className="transition-all duration-300"
            />
          );
        })}
      </svg>

      {/* Instruction text */}
      <div className={`absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center transition-all duration-1000 ${
        isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <p className="text-muted-foreground">
          Click any orbit to explore my professional journey
        </p>
      </div>
    </div>
  );
};