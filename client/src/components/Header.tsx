import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import clubLogo from "@assets/generated_images/NIT_club_logo_design_557076c1.png";

interface NavigationItem {
  label: string;
  path: string;
}

const navigationItems: NavigationItem[] = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Quiz", path: "/quiz" },
  { label: "Gallery", path: "/gallery" },
  { label: "Opportunities", path: "/opportunities" },
  { label: "Stories", path: "/stories" },
  { label: "About Us", path: "/about" },
];

export default function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50" data-testid="header-main">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Club Name */}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center space-x-3 hover-elevate rounded-lg p-2">
              <img 
                src={clubLogo} 
                alt="Career and Guidance Club Logo" 
                className="h-10 w-10 rounded-full"
                data-testid="img-club-logo"
              />
              <div>
                <h1 className="text-xl font-bold">Career & Guidance Club</h1>
                <p className="text-sm opacity-90">NIT Andhra Pradesh</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6" data-testid="nav-desktop">
            {navigationItems.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <Button
                  variant={location === item.path ? "secondary" : "ghost"}
                  className="text-primary-foreground hover:text-primary-foreground"
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4" data-testid="nav-mobile">
            <div className="flex flex-col space-y-2">
              {navigationItems.map((item) => (
                <Link key={item.path} href={item.path} data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <Button
                    variant={location === item.path ? "secondary" : "ghost"}
                    className="w-full justify-start text-primary-foreground hover:text-primary-foreground"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}