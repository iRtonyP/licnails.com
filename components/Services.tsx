"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const services = [
  { name: "Solar Full Set", price: 60, desc: "Flawless colored powder" },
  { name: "Gel Manicure", price: 40, desc: "Long-lasting shine with premium gel polish" },
  { name: "Acrylic Full Set", price: 55, desc: "Sculpted perfection from tip to cuticle" },
  { name: "Gel Pedicure", price: 58, desc: "Total relaxation with long-lasting gel polish" },
  { name: "Gel-X Full Set", price: 65, desc: "Soft gel extensions for a natural look" },
  { name: "Poly Gel Full Set", price: 65, desc: "Lightweight, flexible & ultra-durable" },
  { name: "Dip Powder Overlay", price: 45, desc: "Durable color with a natural feel" },
  { name: "Nail Removal", price: 15, desc: "Gentle removal, zero damage" },
  { name: "Basic Manicure", price: 30, desc: "Timeless elegance, perfectly polished" },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-dark relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">What We Offer</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
            The <span className="text-gradient">LiC Standard</span>
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group p-8 rounded-2xl bg-dark-card gold-border glow-hover relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-brand opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-heading text-xl font-semibold text-white group-hover:text-gold transition-colors">
                    {service.name}
                  </h3>
                  <span className="text-gold font-heading text-2xl font-bold">${service.price}</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatedSection className="text-center mt-14">
          <a
            href="#price-list"
            className="inline-block px-10 py-4 border border-gold/40 text-gold hover:bg-gold/10 rounded-full transition-all tracking-wider uppercase text-sm"
          >
            See Full Price List
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
