import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const programsMenu = [
  {
    category: "Preparatory",
    color: "text-gray-500",
    items: ["Maths-Physics"],
  },
  {
    category: "Bachelors — Tech",
    color: "text-secondary",
    items: ["Automatic and Industrial Computing", "Business Computing", "Computer Science"],
  },
  {
    category: "Bachelors — Business",
    color: "text-secondary",
    items: ["Finance", "Management", "Marketing"],
  },
  {
    category: "Masters — Tech",
    color: "text-secondary",
    items: ["Big Data & Data Science", "Cybersecurity", "DevOps & SRE", "Internet of Things (IoT)", "SE & DevOps"],
  },
  {
    category: "Masters — Business",
    color: "text-secondary",
    items: ["Accounting, Control and Audit", "Digital Human Resource Management", "Digital Corporate Management", "Financial Engineering", "International Commerce & Marketing"],
  },
  {
    category: "Engineering",
    color: "text-primary",
    items: ["Business Computing", "Electromechanics", "SE, DevOps & SRE", "Systems Security", "Telecommunications"],
  },
  {
    category: "Double Degree",
    color: "text-gray-500",
    items: ["France", "Beijing Polytechnic", "Binzhou Polytechnic", "Guizhou College"],
  },
];

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isTransparentCapable = location === "/" || location === "/about";
  const isDark = isTransparentCapable && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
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
          <nav className="hidden md:flex items-center gap-7">

            {/* Programs dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                className={cn(
                  "flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary",
                  isDark ? "text-white" : "text-foreground",
                  location === "/programs" && "text-primary"
                )}
                onClick={() => setProgramsOpen(!programsOpen)}
                data-testid="button-nav-programs"
              >
                Programs
                <ChevronDown size={14} className={cn("transition-transform duration-200", programsOpen && "rotate-180")} />
              </button>

              {/* Mega dropdown */}
              {programsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[820px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 grid grid-cols-4 gap-6 z-50">
                  {/* View all link */}
                  <div className="col-span-4 flex items-center justify-between pb-3 border-b border-gray-100 mb-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">All Programs</span>
                    <Link
                      href="/programs"
                      className="text-xs font-bold text-primary hover:text-secondary transition-colors"
                      onClick={() => setProgramsOpen(false)}
                      data-testid="link-dropdown-all-programs"
                    >
                      View full catalog →
                    </Link>
                  </div>

                  {programsMenu.map((group) => (
                    <div key={group.category}>
                      <p className={cn("text-[10px] font-bold uppercase tracking-wider mb-3", group.color)}>
                        {group.category}
                      </p>
                      <ul className="space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item}>
                            <Link
                              href="/programs"
                              className="text-xs text-gray-600 hover:text-primary transition-colors leading-snug block"
                              onClick={() => setProgramsOpen(false)}
                              data-testid={`link-dropdown-${item.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Other links */}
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

            <Button
              asChild
              className="rounded-full px-6 font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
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
          "fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out flex flex-col pt-24 px-6 overflow-y-auto md:hidden",
          mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <nav className="flex flex-col gap-2 text-base font-medium pb-10">
          <Link
            href="/"
            className={cn("border-b border-gray-100 py-3 transition-colors", location === "/" ? "text-primary" : "text-foreground hover:text-primary")}
            onClick={() => setMobileMenuOpen(false)}
            data-testid="link-mobile-nav-home"
          >
            Home
          </Link>

          {/* Programs accordion in mobile */}
          <div className="border-b border-gray-100">
            <button
              className="w-full flex items-center justify-between py-3 text-foreground hover:text-primary transition-colors"
              onClick={() => setProgramsOpen(!programsOpen)}
              data-testid="button-mobile-programs"
            >
              Programs
              <ChevronDown size={16} className={cn("transition-transform duration-200", programsOpen && "rotate-180")} />
            </button>
            {programsOpen && (
              <div className="pb-3 pl-3 space-y-4">
                {programsMenu.map((group) => (
                  <div key={group.category}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">{group.category}</p>
                    {group.items.map((item) => (
                      <Link
                        key={item}
                        href="/programs"
                        className="block text-sm text-gray-600 hover:text-primary py-0.5 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "border-b border-gray-100 py-3 transition-colors",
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
