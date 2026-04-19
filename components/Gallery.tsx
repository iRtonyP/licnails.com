import AnimatedSection from "./AnimatedSection";
import Image from "next/image";

const BEHOLD_FEED_ID = "s5sO6O5BLCYp8mo3LLN3";

interface BeholdPost {
  id: string;
  permalink: string;
  mediaType: string;
  prunedCaption: string;
  sizes: {
    medium: { mediaUrl: string; width: number; height: number };
    large: { mediaUrl: string; width: number; height: number };
  };
}

async function getInstagramPosts(): Promise<BeholdPost[]> {
  try {
    const res = await fetch(`https://feeds.behold.so/${BEHOLD_FEED_ID}`, {
      next: { revalidate: 3600 }, // refresh every hour
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.posts || []).filter((p: BeholdPost) => p.mediaType === "IMAGE").slice(0, 6);
  } catch {
    return [];
  }
}

function InstagramIcon() {
  return (
    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <svg className="w-5 h-5 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    </div>
  );
}

export default async function Gallery() {
  const posts = await getInstagramPosts();

  return (
    <section id="gallery" className="py-32 px-6 bg-dark">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-xs mb-4">Portfolio</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Our <span className="text-gradient">Work</span>
          </h2>
          <p className="text-white/40 text-sm mt-4">
            Follow us{" "}
            <a
              href="https://instagram.com/lifeincolornailspa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              @lifeincolornailspa
            </a>
          </p>
        </AnimatedSection>

        {posts.length > 0 ? (
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {posts.map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl gold-border"
                style={{ aspectRatio: "3 / 4" }}
              >
                <Image
                  src={post.sizes.medium.mediaUrl}
                  alt={post.prunedCaption || "LiC Nails work"}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 33vw, 17vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <p className="text-white text-xs line-clamp-3 leading-relaxed">{post.prunedCaption}</p>
                </div>
                <InstagramIcon />
              </a>
            ))}
          </div>
        ) : (
          <div className="text-center text-white/30 py-20">Gallery loading...</div>
        )}

        <div className="text-center mt-12">
          <a
            href="https://instagram.com/lifeincolornailspa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-gold/40 text-gold hover:bg-gold/10 rounded-full transition-all text-sm tracking-wider uppercase"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            See More on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
