"use client";

import AnimatedSection from "./AnimatedSection";

const hours = [
  { day: "Monday", time: "10:00 AM – 7:00 PM" },
  { day: "Tuesday", time: "10:00 AM – 7:00 PM" },
  { day: "Wednesday", time: "10:00 AM – 7:00 PM" },
  { day: "Thursday", time: "10:00 AM – 7:00 PM" },
  { day: "Friday", time: "10:00 AM – 7:00 PM" },
  { day: "Saturday", time: "10:00 AM – 2:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function Location() {
  return (
    <section id="location" className="py-32 px-6 bg-dark-alt">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Find Us</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Location & <span className="text-gradient">Hours</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden gold-border h-80 md:h-full min-h-[320px]">
              <iframe
                src="https://maps.google.com/maps?q=Life+in+Color+Nails+4873+William+Penn+Hwy+Murrysville+PA+15668&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Life in Color Nail Spa Location"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="p-8 rounded-2xl bg-dark-card gold-border">
              <h3 className="font-heading text-2xl font-bold text-gold mb-2">Hours of Operation</h3>
              <p className="text-white/40 text-sm mb-8">Walk-ins welcome · Appointments preferred</p>
              <div className="space-y-4">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between items-center pb-3 border-b border-white/5 last:border-0"
                  >
                    <span className="text-white/70">{h.day}</span>
                    <span className={h.time === "Closed" ? "text-pink font-medium" : "text-gold"}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 space-y-5">
                <div>
                  <h4 className="text-gold font-heading text-lg font-semibold mb-1">Address</h4>
                  <a
                    href="https://maps.google.com/?q=Life+in+Color+Nails+4873+William+Penn+Hwy+Murrysville+PA+15668"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-gold transition-colors text-sm leading-relaxed"
                  >
                    Life in Color Nails<br />4873 William Penn Hwy<br />Murrysville, PA 15668
                  </a>
                </div>
                <div>
                  <h4 className="text-gold font-heading text-lg font-semibold mb-1">Get in Touch</h4>
                  <a
                    href="tel:7242012299"
                    className="text-white/70 hover:text-gold transition-colors text-lg"
                  >
                    (724) 201-2299
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
