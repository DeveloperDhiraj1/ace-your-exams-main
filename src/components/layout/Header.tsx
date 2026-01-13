import { Bell, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link, useLocation } from 'react-router-dom';
interface HeaderProps {
  userType: 'student' | 'teacher';
}
const Header = ({
  userType
}: HeaderProps) => {
  const location = useLocation();
  const navLinks = userType === 'student' ? [{
    path: '/',
    label: 'Dashboard'
  }, {
    path: '/tests',
    label: 'Mock Tests'
  }, {
    path: '/results',
    label: 'Results'
  }] : [{
    path: '/teacher',
    label: 'Dashboard'
  }, {
    path: '/teacher/exams',
    label: 'Manage Exams'
  }, {
    path: '/teacher/questions',
    label: 'Question Bank'
  }];
  return <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="gradient-primary h-8 w-8 rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg text-center">​S</span>
            </div>
            <span className="font-bold text-xl text-foreground">Studynexus</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => <Link key={link.path} to={link.path} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === link.path ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}>
                {link.label}
              </Link>)}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search tests..." className="pl-9 w-[200px] lg:w-[280px] bg-secondary border-0" />
          </div>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground flex items-center justify-center">
              3
            </span>
          </Button>
          
          <Button variant="ghost" size="icon" className="rounded-full">
            <div className="h-8 w-8 rounded-full gradient-accent flex items-center justify-center">
              <User className="h-4 w-4 text-accent-foreground" />
            </div>
          </Button>
        </div>
      </div>
    </header>;
};
export default Header;