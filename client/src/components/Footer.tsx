import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12" data-testid="footer-main">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Club Information */}
          <div>
            <h3 className="text-xl font-bold mb-4">Career & Guidance Club</h3>
            <p className="text-primary-foreground/90 mb-4">
              Empowering students at NIT Andhra Pradesh to discover their career paths and achieve their professional goals.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2" data-testid="contact-address">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">NIT Andhra Pradesh, Tadepalligudem</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="contact-email">
                <Mail className="h-4 w-4" />
                <span className="text-sm">careers@nitandhra.ac.in</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="contact-phone">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91 8818-277-999</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/events" className="text-primary-foreground/90 hover:text-primary-foreground transition-colors" data-testid="link-footer-events">Upcoming Events</a></li>
              <li><a href="/quiz" className="text-primary-foreground/90 hover:text-primary-foreground transition-colors" data-testid="link-footer-quiz">Career Assessment</a></li>
              <li><a href="/opportunities" className="text-primary-foreground/90 hover:text-primary-foreground transition-colors" data-testid="link-footer-opportunities">Opportunities</a></li>
              <li><a href="/about" className="text-primary-foreground/90 hover:text-primary-foreground transition-colors" data-testid="link-footer-about">About Us</a></li>
            </ul>
          </div>

          {/* Club Vision */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Vision</h3>
            <p className="text-primary-foreground/90 text-sm">
              To guide every student towards a fulfilling career by providing comprehensive resources, mentorship, and opportunities for professional growth.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/80">
            © 2024 Career & Guidance Club, NIT Andhra Pradesh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}