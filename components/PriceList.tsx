"use client";

import AnimatedSection from "./AnimatedSection";

const categories = [
  {
    name: "Acrylic Enhancements",
    items: [
      { name: "Regular Acrylic Full Set", price: "$55" },
      { name: "Regular Acrylic Fill", price: "$45" },
      { name: "Solar Full Set (One Color)", price: "$60" },
      { name: "Solar Color Change (One Color)", price: "$55" },
      { name: "Solar French Full Set", price: "$65" },
      { name: "Solar French Fill", price: "$60" },
      { name: "Solar Ombré Full Set", price: "$65" },
      { name: "Solar Ombré Fill", price: "$60" },
    ],
  },
  {
    name: "Gel Enhancements",
    items: [
      { name: "Gel-X / Builder Full Set", price: "$65" },
      { name: "Gel-X / Builder Fill", price: "$50" },
      { name: "Poly Gel Full Set", price: "$65" },
      { name: "Poly Gel Fill", price: "$50" },
    ],
  },
  {
    name: "Natural Nails",
    items: [
      { name: "Regular Manicure", price: "$30" },
      { name: "Gel Manicure", price: "$40" },
      { name: "Builder Gel Overlay", price: "$45" },
      { name: "Dip Powder Overlay", price: "$45" },
    ],
  },
  {
    name: "Pedicures",
    items: [
      { name: "Regular Pedicure", price: "$40" },
      { name: "Gel Pedicure", price: "$58" },
    ],
  },
  {
    name: "Other",
    items: [
      { name: "Regular Polish Change (Hands)", price: "$15" },
      { name: "Regular Polish Change (Toes)", price: "$20" },
      { name: "Gel Change (Hands)", price: "$28" },
      { name: "Gel Change (Toes)", price: "$30" },
      { name: "Removal", price: "$15" },
      { name: "Repairs", price: "$5" },
      { name: "Design Work", price: "$10+" },
      { name: "French", price: "$5" },
      { name: "Deep French", price: "$10" },
      { name: "Chrome / Cat Eye", price: "$10" },
    ],
  },
];

export default function PriceList() {
  return (
    <section id="price-list" className="py-32 px-6 bg-dark-alt">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Pricing</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Full <span className="text-gradient">Price List</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <AnimatedSection key={cat.name}>
              <div className="p-8 rounded-2xl bg-dark-card gold-border h-full">
                <h3 className="font-heading text-xl font-bold text-gold mb-6 pb-4 border-b border-white/10">
                  {cat.name}
                </h3>
                <div className="space-y-3">
                  {cat.items.map((item) => (
                    <div key={item.name} className="flex justify-between items-center">
                      <span className="text-white/70 text-sm">{item.name}</span>
                      <span className="text-gold font-semibold text-sm ml-4 shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
