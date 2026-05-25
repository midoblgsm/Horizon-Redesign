import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Use transparent header only on Home and About where we have hero images
  const isTransparentCapable = location === "/" || location === "/about";
  const isDark = isTransparentCapable && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "About", href: "/about" },
    { label: "Admissions", href: "/admissions" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isDark
          ? "bg-transparent py-6"
          : "bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50" data-testid="link-home-logo">
            <img
              src={isDark ? "/logo-yellow-white.png" : "/logo-yellow-blue.png"}
              alt="Horizon University"
              className="h-10 md:h-12 object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isDark ? "text-white" : "text-foreground",
                    location === link.href && !isDark && "text-primary",
                    location === link.href && isDark && "text-primary/90 underline underline-offset-4 decoration-2"
                  )}
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Button
              asChild
              className={cn(
                "rounded-full px-6 font-semibold",
                isDark ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-primary text-primary-foreground hover:bg-primary/90"
              )}
              data-testid="button-nav-preregister"
            >
              <Link href="/admissions">Pre-register</Link>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={cn(
              "md:hidden z-50 p-2 -mr-2 transition-colors",
              isDark && !mobileMenuOpen ? "text-white" : "text-foreground"
            )}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out flex flex-col pt-24 px-6 md:hidden",
          mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <nav className="flex flex-col gap-6 text-lg font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "border-b border-gray-100 pb-4 transition-colors",
                location === link.href ? "text-primary" : "text-foreground hover:text-primary"
              )}
              onClick={() => setMobileMenuOpen(false)}
              data-testid={`link-mobile-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="mt-4 w-full rounded-full" size="lg" onClick={() => setMobileMenuOpen(false)}>
            <Link href="/admissions">Pre-register Now</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}