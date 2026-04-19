import AnimatedSection from "./AnimatedSection";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-dark-alt border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">
                <span className="text-gold">LiC</span> Nails
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                Where Art Meets Beauty — Premium Nail Artistry in Every Detail.
              </p>
            </div>

            <div>
              <h4 className="text-gold text-sm tracking-widest uppercase mb-4">Quick Links</h4>
              <div className="space-y-3">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-white/40 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-gold text-sm tracking-widest uppercase mb-4">Contact</h4>
              <div className="space-y-3 text-sm text-white/40">
                <a href="tel:7242012299" className="block hover:text-gold transition-colors">
                  (724) 201-2299
                </a>
                <a
                  href="https://maps.google.com/?q=Life+in+Color+Nails+4873+William+Penn+Hwy+Murrysville+PA+15668"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-gold transition-colors leading-relaxed"
                >
                  4873 William Penn Hwy<br />Murrysville, PA 15668
                </a>
                <div className="pt-1 space-y-1">
                  <p>Mon – Fri: 10AM – 7PM</p>
                  <p>Saturday: 10AM – 2PM</p>
                  <p>Sunday: Closed</p>
                </div>
                <a
                  href="https://instagram.com/lifeincolornailspa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors pt-1"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  @lifeincolornailspa
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 text-center">
            <p className="text-white/20 text-sm">
              © {new Date().getFullYear()} Life in Color Nail Spa. All rights reserved.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
}
