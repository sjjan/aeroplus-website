import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@/assets/aeroplus-logo.jpg";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img src={logoImage} alt="AeroPlus" className="h-9 lg:h-11 w-auto" />
          </a>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <a href="http://staging.aeroplus.nl:8080/AeroPlus/solution/AeroPlus" target="_blank" rel="noopener noreferrer">Login</a>
            </Button>
            <Button size="sm">Book a Demo</Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-medium text-foreground">
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <Button variant="ghost" size="sm" className="w-full" asChild>
                  <a href="http://staging.aeroplus.nl:8080/AeroPlus/solution/AeroPlus" target="_blank" rel="noopener noreferrer">Login</a>
                </Button>
                <Button size="sm" className="w-full">
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
