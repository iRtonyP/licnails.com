"use client";

import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-dark-alt relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <AnimatedSection>
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Our Story</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Artistry in<br />
            <span className="text-gradient">Every Stroke</span>
          </h2>
          <p className="text-white/60 leading-relaxed text-lg">
            At Life in Color Nail Spa, we believe your nails are a canvas for
            self-expression. Our artists blend precision technique with
            boundary-pushing creativity to deliver nail art that turns heads and
            starts conversations. This isn&apos;t just a nail salon — it&apos;s where
            your style comes alive.
          </p>
          <div className="mt-10 flex gap-12">
            <div>
              <p className="font-heading text-3xl font-bold text-gold">9+</p>
              <p className="text-white/40 text-sm mt-1">Services</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-gold">5★</p>
              <p className="text-white/40 text-sm mt-1">Rated</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-gold">100%</p>
              <p className="text-white/40 text-sm mt-1">Passion</p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden gold-border">
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80"
                alt="Luxury nail art"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-gold/30 rounded-tl-2xl" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
