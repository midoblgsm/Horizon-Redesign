import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <img
              src="/logo-yellow-white.png"
              alt="Horizon University"
              className="h-12 object-contain"
            />
            <p className="text-secondary-foreground/80 leading-relaxed text-sm">
              Tunisia's premier institution for digital technologies and innovation. Forging the next generation of tech leaders since 2004.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-secondary-foreground hover:text-primary transition-colors" data-testid="link-social-facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-secondary-foreground hover:text-primary transition-colors" data-testid="link-social-twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-secondary-foreground hover:text-primary transition-colors" data-testid="link-social-instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-secondary-foreground hover:text-primary transition-colors" data-testid="link-social-linkedin">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 font-sans text-white">Academics</h3>
            <ul className="space-y-4 text-sm text-secondary-foreground/80">
              <li>
                <Link href="/programs" className="hover:text-primary transition-colors" data-testid="link-footer-bachelors">Bachelor's Programs</Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-primary transition-colors" data-testid="link-footer-masters">Master's Programs</Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-primary transition-colors" data-testid="link-footer-certificates">Professional Certificates</Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-primary transition-colors" data-testid="link-footer-admissions">Admissions</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 font-sans text-white">University</h3>
            <ul className="space-y-4 text-sm text-secondary-foreground/80">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors" data-testid="link-footer-about">About Horizon</Link>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-campus">Campus Life</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-careers">Careers</a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors" data-testid="link-footer-contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 font-sans text-white">Contact</h3>
            <ul className="space-y-4 text-sm text-secondary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>Les Berges du Lac,<br />1053 Tunis, Tunisia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+216 71 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span>admissions@horizon.edu.tn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Horizon University. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors" data-testid="link-privacy">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors" data-testid="link-terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}