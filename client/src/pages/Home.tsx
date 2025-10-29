import { trpc } from "@/lib/trpc";
import { DanceCard } from "@/components/DanceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

/**
 * VARIANTE B: Dark Sepia Photography Style
 * - Palette più scura con toni seppia intensi
 * - Effetto vecchia fotografia
 * - Contrasti più marcati
 * - Atmosfera nostalgica e drammatica
 */
export default function HomeVariantB() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: featuredDances, isLoading } = trpc.dances.getFeatured.useQuery();

  const levels = [
    { name: "Preliminary", slug: "preliminary" },
    { name: "Pre-Bronze", slug: "pre-bronze" },
    { name: "Bronze", slug: "bronze" },
    { name: "Pre-Silver", slug: "pre-silver" },
    { name: "Silver", slug: "silver" },
    { name: "Pre-Gold", slug: "pre-gold" },
    { name: "Gold", slug: "gold" },
    { name: "International", slug: "international" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#2a2520]">
      {/* Dark Elegant Navigation */}
      <nav className="bg-[#1a1512]/95 backdrop-blur-sm border-b-2 border-[#8B7355]/30 sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/">
              <div className="cursor-pointer group text-center md:text-left">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-[#E8DCC8] group-hover:text-[#D4AF37] transition-colors tracking-tight">
                  Compulsory Dances
                </h1>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                  <div className="w-8 h-px bg-[#8B7355]/60" />
                  <p className="text-xs text-[#B8A88A] font-script italic">An Ode to the Golden Era</p>
                  <div className="w-8 h-px bg-[#8B7355]/60" />
                </div>
              </div>
            </Link>
            
            <div className="flex items-center gap-6 text-sm">
              <Link href="/dances">
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">Dances</span>
              </Link>
              <span className="text-[#8B7355]">•</span>
              <Link href="/history">
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">History</span>
              </Link>
              <span className="text-[#8B7355]">•</span>
              <Link href="/learn">
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">Learn</span>
              </Link>
              <span className="text-[#8B7355]">•</span>
              <Link href="/resources">
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">Resources</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Dark Sepia Style */}
      <section className="relative overflow-hidden bg-[#1a1512]">
        {/* Large Vintage Photo with Heavy Sepia */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <img 
              src="/images/vintage-couple-2.jpg" 
              alt="Elegant ice dance couple from the golden era" 
              className="w-full h-full object-cover"
              style={{ 
                filter: 'sepia(0.9) grayscale(0.6) contrast(1.3) brightness(0.7)',
                opacity: 0.4
              }}
            />
            {/* Dark vignette effect */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#1a1512]/60 to-[#1a1512]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1a1512]/80 via-[#1a1512]/40 to-[#1a1512]/90" />
          </div>
        </div>

        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-4xl mx-auto">
            {/* Ornamental Header */}
            <div className="text-center mb-12">
              {/* Vintage Film Strip Effect */}
              <div className="flex items-center justify-center gap-4 mb-10">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-3 bg-[#8B7355]/40" />
                  ))}
                </div>
                <div className="px-6 py-2 border-2 border-[#8B7355]/50 bg-[#1a1512]/90 backdrop-blur-sm">
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.25em]">Est. 1889</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-3 bg-[#8B7355]/40" />
                  ))}
                </div>
              </div>

              <h2 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight text-[#E8DCC8] tracking-tight">
                The Art of<br />
                <span className="text-[#D4AF37] italic">Compulsory Dances</span>
              </h2>

              {/* Ornate Divider */}
              <div className="flex items-center justify-center gap-4 mb-10">
                <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#8B7355]/60" />
                <div className="relative">
                  <div className="w-3 h-3 border-2 border-[#D4AF37] rotate-45" />
                  <div className="absolute inset-0 w-3 h-3 border border-[#8B7355]/40 rotate-45 scale-150" />
                </div>
                <div className="w-20 h-px bg-gradient-to-l from-transparent to-[#8B7355]/60" />
              </div>

              <p className="text-lg md:text-xl text-[#B8A88A] mb-12 leading-relaxed max-w-2xl mx-auto font-serif italic">
                A testament to precision, elegance, and timeless grace. From the Dutch Waltz to the Golden Waltz, 
                discover the rich heritage of ice dance's most refined discipline.
              </p>

              {/* Dark Elegant Search */}
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-10">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-[#D4AF37]/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
                  <div className="relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B7355]" />
                    <Input
                      type="text"
                      placeholder="Search by dance name, rhythm, or era..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-14 pr-6 py-7 text-lg bg-[#2a2520]/90 backdrop-blur-sm border-2 border-[#8B7355]/40 hover:border-[#D4AF37]/60 focus:border-[#D4AF37] transition-all text-[#E8DCC8] rounded-lg shadow-2xl placeholder:text-[#6B5D4F]"
                    />
                  </div>
                </div>
              </form>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dances">
                  <Button size="lg" className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#1a1512] font-bold px-8 py-6 text-base shadow-2xl hover:shadow-[#D4AF37]/20 transition-all border-2 border-[#D4AF37]/20">
                    Explore the Collection
                  </Button>
                </Link>
                <Link href="/history">
                  <Button size="lg" variant="outline" className="border-2 border-[#8B7355] hover:bg-[#8B7355]/20 text-[#E8DCC8] px-8 py-6 text-base">
                    Discover the History
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Film grain texture overlay */}
        <div 
          className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </section>

      {/* Vintage Photo Gallery - Dark Toned */}
      <section className="py-16 bg-[#2a2520] border-y-2 border-[#8B7355]/20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { src: "/images/elegant-couple-1915.jpg", title: "New York, 1915", subtitle: "The Early Days" },
              { src: "/images/vintage-couple-2.jpg", title: "The Golden Era", subtitle: "British Champions" },
              { src: "/images/vintage-skater.jpg", title: "Elegance on Ice", subtitle: "A Study in Grace" }
            ].map((photo, i) => (
              <div key={i} className="relative group overflow-hidden border-4 border-[#8B7355]/30 shadow-2xl hover:shadow-[#D4AF37]/10 transition-all">
                <img 
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-64 object-cover"
                  style={{ 
                    filter: 'sepia(1) grayscale(0.8) contrast(1.4) brightness(0.8)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1512] via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4 text-[#E8DCC8]">
                    <p className="font-script text-lg mb-1">{photo.title}</p>
                    <p className="text-xs text-[#B8A88A]">{photo.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Level - Dark Cards */}
      <section className="py-20 bg-[#1a1512]">
        <div className="container">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-px bg-[#8B7355]/40" />
              <div className="w-2 h-2 bg-[#D4AF37] rotate-45" />
              <div className="w-16 h-px bg-[#8B7355]/40" />
            </div>
            
            <h3 className="font-display text-4xl font-bold text-[#E8DCC8] mb-3">
              Browse by Level
            </h3>
            <p className="text-[#B8A88A] italic font-serif">
              Eight levels of mastery, from novice to virtuoso
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {levels.map((level, index) => (
              <Link key={level.slug} href={`/dances/${level.slug}`}>
                <div className="group relative bg-[#2a2520] border-2 border-[#8B7355]/30 hover:border-[#D4AF37]/60 rounded p-6 text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                  <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-[#8B7355]/40 group-hover:border-[#D4AF37]/80 transition-colors" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-[#8B7355]/40 group-hover:border-[#D4AF37]/80 transition-colors" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-[#8B7355]/40 group-hover:border-[#D4AF37]/80 transition-colors" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-[#8B7355]/40 group-hover:border-[#D4AF37]/80 transition-colors" />
                  
                  <div className="font-display font-semibold text-lg mb-1 text-[#E8DCC8] group-hover:text-[#D4AF37] transition-colors">
                    {level.name}
                  </div>
                  <div className="text-xs text-[#8B7355] uppercase tracking-widest">Level {index + 1}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dances */}
      <section className="py-20 bg-[#2a2520] border-y-2 border-[#8B7355]/20">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-block border-2 border-[#8B7355]/50 px-6 py-2 mb-6 bg-[#1a1512]/80 backdrop-blur-sm">
              <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.2em]">Featured Collection</span>
            </div>
            
            <h3 className="font-display text-4xl font-bold text-[#E8DCC8] mb-4">
              Iconic Pattern Dances
            </h3>
            
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-20 h-px bg-[#8B7355]/40" />
              <div className="w-2 h-2 bg-[#D4AF37] rotate-45" />
              <div className="w-20 h-px bg-[#8B7355]/40" />
            </div>
            
            <p className="text-[#B8A88A] max-w-2xl mx-auto font-serif italic">
              The most celebrated dances from Olympic competitions and the golden era
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-[#1a1512] rounded border-2 border-[#8B7355]/20 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {featuredDances?.map((dance) => (
                <DanceCard key={dance.id} dance={dance} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quote Section - Dark Elegant */}
      <section className="py-20 bg-[#1a1512]">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-[#2a2520] border-4 border-double border-[#8B7355]/40 rounded-lg p-12 shadow-2xl">
              <div className="absolute -top-6 left-8 text-7xl font-script text-[#D4AF37]/40">"</div>
              
              <p className="font-script text-2xl md:text-3xl text-[#E8DCC8] mb-6 italic leading-relaxed text-center">
                The compulsory dances are the foundation of ice dance. They teach precision, musicality, and the art of skating as one.
              </p>
              
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-px bg-[#8B7355]/40" />
                <div className="w-2 h-2 bg-[#D4AF37] rotate-45" />
                <div className="w-12 h-px bg-[#8B7355]/40" />
              </div>
              
              <p className="text-sm text-[#B8A88A] uppercase tracking-[0.15em] text-center font-semibold">
                Jayne Torvill & Christopher Dean
              </p>
              <p className="text-xs text-[#8B7355] text-center mt-1 italic">
                Olympic Champions, 1984
              </p>
              
              <div className="absolute -bottom-6 right-8 text-7xl font-script text-[#D4AF37]/40 rotate-180">"</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Dark Elegant */}
      <footer className="bg-[#0f0d0a] text-[#E8DCC8] py-16 border-t-4 border-[#8B7355]/30">
        <div className="container">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-32 h-px bg-[#8B7355]/30" />
            <div className="w-2 h-2 bg-[#D4AF37]/60 rotate-45" />
            <div className="w-32 h-px bg-[#8B7355]/30" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 max-w-5xl mx-auto">
            <div className="text-center md:text-left">
              <h5 className="font-display text-xl font-bold mb-4 text-[#D4AF37]">Compulsory Dances</h5>
              <p className="text-sm text-[#B8A88A] leading-relaxed font-serif italic">
                Preserving the legacy of pattern dancing for generations to come.
              </p>
            </div>
            
            <div>
              <h6 className="font-semibold mb-4 text-sm uppercase tracking-widest text-[#D4AF37]">Explore</h6>
              <ul className="space-y-2 text-sm text-[#B8A88A]">
                <li><Link href="/dances"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">All Dances</span></Link></li>
                <li><Link href="/search"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Search</span></Link></li>
                <li><Link href="/history"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">History</span></Link></li>
              </ul>
            </div>
            
            <div>
              <h6 className="font-semibold mb-4 text-sm uppercase tracking-widest text-[#D4AF37]">Learn</h6>
              <ul className="space-y-2 text-sm text-[#B8A88A]">
                <li><Link href="/learn"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Getting Started</span></Link></li>
                <li><Link href="/learn/tutorials"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Tutorials</span></Link></li>
                <li><Link href="/learn/elements"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Elements</span></Link></li>
              </ul>
            </div>
            
            <div>
              <h6 className="font-semibold mb-4 text-sm uppercase tracking-widest text-[#D4AF37]">Resources</h6>
              <ul className="space-y-2 text-sm text-[#B8A88A]">
                <li><Link href="/resources"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Documents</span></Link></li>
                <li><Link href="/resources/music"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Music</span></Link></li>
                <li><Link href="/resources/printables"><span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Printables</span></Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#8B7355]/20 pt-8 text-center">
            <p className="text-xs text-[#8B7355] font-serif">
              © 2025 CompulsoryDances.com • A tribute to the golden era • 1889–2010
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
