"use client";

import { useState, FormEvent } from "react";
import AnimatedSection from "./AnimatedSection";

const services = [
  // Acrylic Enhancements
  "Regular Acrylic Full Set",
  "Regular Acrylic Fill",
  "Solar Full Set (One Color)",
  "Solar Color Change (One Color)",
  "Solar French Full Set",
  "Solar French Fill",
  "Solar Ombré Full Set",
  "Solar Ombré Fill",
  // Gel Enhancements
  "Gel-X / Builder Full Set",
  "Gel-X / Builder Fill",
  "Poly Gel Full Set",
  "Poly Gel Fill",
  // Natural Nails
  "Regular Manicure",
  "Gel Manicure",
  "Builder Gel Overlay",
  "Dip Powder Overlay",
  // Pedicures
  "Regular Pedicure",
  "Gel Pedicure",
  // Other
  "Regular Polish Change (Hands)",
  "Regular Polish Change (Toes)",
  "Gel Change (Hands)",
  "Gel Change (Toes)",
  "Removal",
  "Repairs",
  "Design Work",
  "French",
  "Deep French",
  "Chrome / Cat Eye",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      date: (form.elements.namedItem("date") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClasses =
    "w-full bg-dark-card border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30 transition-all";

  return (
    <section id="contact" className="py-32 px-6 bg-dark relative">
      <div className="absolute inset-0 marble-bg" />
      <div className="max-w-3xl mx-auto relative z-10">
        <AnimatedSection className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Get Started</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Book Your <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Ready to transform? Drop us a message and we&apos;ll reach out to confirm your
            appointment.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <input name="name" type="text" placeholder="Your Name" required className={inputClasses} />
              <input name="phone" type="tel" placeholder="Phone Number" required className={inputClasses} />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <input name="email" type="email" placeholder="Email Address" required className={inputClasses} />
              <input name="date" type="date" required className={`${inputClasses} appearance-none`} />
            </div>
            <select name="service" required className={`${inputClasses} bg-dark-card`}>
              <option value="">Select a Service</option>
              <optgroup label="── Acrylic Enhancements">
                <option>Regular Acrylic Full Set</option>
                <option>Regular Acrylic Fill</option>
                <option>Solar Full Set (One Color)</option>
                <option>Solar Color Change (One Color)</option>
                <option>Solar French Full Set</option>
                <option>Solar French Fill</option>
                <option>Solar Ombré Full Set</option>
                <option>Solar Ombré Fill</option>
              </optgroup>
              <optgroup label="── Gel Enhancements">
                <option>Gel-X / Builder Full Set</option>
                <option>Gel-X / Builder Fill</option>
                <option>Poly Gel Full Set</option>
                <option>Poly Gel Fill</option>
              </optgroup>
              <optgroup label="── Natural Nails">
                <option>Regular Manicure</option>
                <option>Gel Manicure</option>
                <option>Builder Gel Overlay</option>
                <option>Dip Powder Overlay</option>
              </optgroup>
              <optgroup label="── Pedicures">
                <option>Regular Pedicure</option>
                <option>Gel Pedicure</option>
              </optgroup>
              <optgroup label="── Other">
                <option>Regular Polish Change (Hands)</option>
                <option>Regular Polish Change (Toes)</option>
                <option>Gel Change (Hands)</option>
                <option>Gel Change (Toes)</option>
                <option>Removal</option>
                <option>Repairs</option>
                <option>Design Work</option>
                <option>French</option>
                <option>Deep French</option>
                <option>Chrome / Cat Eye</option>
              </optgroup>
            </select>
            <textarea
              name="message"
              rows={4}
              placeholder="Any special requests or notes..."
              className={inputClasses}
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-4 bg-gradient-brand text-white font-medium rounded-xl hover:shadow-[0_0_40px_rgba(123,45,139,0.3)] transition-all tracking-wider uppercase text-sm disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="text-center text-green-400 mt-4">
                ✓ Message sent! We&apos;ll be in touch soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-pink mt-4">
                Something went wrong. Please call us at (724) 201-2299.
              </p>
            )}
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
