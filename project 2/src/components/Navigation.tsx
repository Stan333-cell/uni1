import { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="bg-dark text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+15550123" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={16} />
                <span>+1 555-0123</span>
              </a>
              <a href="mailto:info@uniqueinteriordesigns.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={16} />
                <span className="hidden sm:inline">info@uniqueinteriordesigns.com</span>
              </a>
            </div>
            <a href="#" className="text-primary hover:text-accent transition-colors font-medium">
              Client Portal
            </a>
          </div>
        </div>
      </div>

      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <img
                src="/unique-interior-designs-logo-18-green-104x126.png"
                alt="Unique Interior Designs"
                className="h-14 w-auto"
              />
            </div>

            <div className="hidden lg:flex items-center gap-8">
              <a href="#about" className="text-dark hover:text-primary transition-colors font-medium">
                About
              </a>
              <a href="#services" className="text-dark hover:text-primary transition-colors font-medium">
                Services
              </a>
              <a href="#portfolio" className="text-dark hover:text-primary transition-colors font-medium">
                Portfolio
              </a>
              <a href="#resources" className="text-dark hover:text-primary transition-colors font-medium">
                Resources
              </a>
              <a href="#contact" className="text-dark hover:text-primary transition-colors font-medium">
                Contact
              </a>
              <button className="bg-primary text-white px-6 py-3 rounded-none font-semibold uppercase text-sm hover:bg-primary/90 transition-colors">
                Request Consultation
              </button>
            </div>

            <button
              className="lg:hidden text-dark"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white top-[112px]">
          <div className="flex flex-col items-center gap-6 py-8">
            <a
              href="#about"
              className="text-dark hover:text-primary transition-colors font-medium text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#services"
              className="text-dark hover:text-primary transition-colors font-medium text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-dark hover:text-primary transition-colors font-medium text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Portfolio
            </a>
            <a
              href="#resources"
              className="text-dark hover:text-primary transition-colors font-medium text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Resources
            </a>
            <a
              href="#contact"
              className="text-dark hover:text-primary transition-colors font-medium text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
            <button className="bg-primary text-white px-6 py-3 rounded-none font-semibold uppercase text-sm hover:bg-primary/90 transition-colors mt-4">
              Request Consultation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
