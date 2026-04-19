"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const reviews = [
  { quote: "Shay is amazing! She did a wonderful job on my 10-year old's nails. Definitely will be back and highly recommend!", name: "K.M.", stars: 5 },
  { quote: "Best nail salon ever, stayed on for a good amount of time and were so professional. I recommend Anna and Sabrina.", name: "J.T.", stars: 5 },
  { quote: "Clean, friendly, and affordable! Very happy with my service.", name: "L.R.", stars: 5 },
  { quote: "Wonderful service! Thank you!", name: "C.P.", stars: 5 },
  { quote: "Love! Thanks Courtney 💗", name: "S.B.", stars: 5 },
  { quote: "Clean and elegant environment with friendly staff. Fair pricing compared to other places — highly recommended.", name: "A.W.", stars: 5 },
  { quote: "The atmosphere is so relaxed and the staff always tries to accommodate your schedule. Amazing experience every time.", name: "M.D.", stars: 5 },
  { quote: "Nice environment, very clean, and everyone is kind. My nails always look perfect when I leave.", name: "T.H.", stars: 5 },
  { quote: "Talented nail technicians — definitely book in advance because they fill up fast! Worth every penny.", name: "R.N.", stars: 5 },
  { quote: "I've been coming here for years. Consistent quality, great vibes, and the prices are fair. Won't go anywhere else.", name: "D.F.", stars: 5 },
];

// Duplicate for seamless infinite loop
const row1 = [...reviews, ...reviews];
const row2 = [...reviews.slice(5), ...reviews.slice(0, 5), ...reviews.slice(5), ...reviews.slice(0, 5)];

function StarRating({ stars }: { stars: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: stars }).map((_, i) => (
        <span key={i} className="text-gold text-sm">★</span>
      ))}
    </div>
  );
}

function ReviewCard({ quote, name, stars }: { quote: string; name: string; stars: number }) {
  return (
    <div className="flex-shrink-0 w-80 p-6 rounded-2xl bg-dark-card gold-border mx-4">
      <StarRating stars={stars} />
      <p className="text-white/70 text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-2">
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        <span className="text-white/40 text-xs">{name} · Google Review</span>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-dark overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Testimonials</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            What Clients <span className="text-gradient">Are Saying</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(s => <span key={s} className="text-gold text-lg">★</span>)}
            </div>
            <span className="text-white/50 text-sm">4.7 · 115 Google Reviews</span>
          </div>
        </AnimatedSection>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="relative mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {row1.map((r, i) => <ReviewCard key={i} {...r} />)}
        </motion.div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        >
          {row2.map((r, i) => <ReviewCard key={i} {...r} />)}
        </motion.div>
      </div>
      {/* Leave a Review */}
      <div className="text-center mt-14 px-6">
        <a
          href="https://www.google.com/maps?cid=17767179632194688070&action=write-review"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/40 text-white/60 hover:text-gold rounded-full transition-all text-sm"
        >
          <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Leave Us a Google Review
        </a>
      </div>
    </section>
  );
}
