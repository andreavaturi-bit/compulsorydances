import { trpc } from "@/lib/trpc";
import { DanceCard } from "@/components/DanceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Home() {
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
    <div className="min-h-screen bg-background">
      {/* Elegant Navigation */}
      <nav className="bg-card/95 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/">
              <div className="cursor-pointer group text-center md:text-left">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground group-hover:text-primary transition-colors tracking-tight">
                  Compulsory Dances
                </h1>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                  <div className="w-8 h-px bg-primary/40" />
                  <p className="text-xs text-muted-foreground font-script italic">An Ode to the Golden Era</p>
                  <div className="w-8 h-px bg-primary/40" />
                </div>
              </div>
            </Link>
            
            <div className="flex items-center gap-6 text-sm">
              <Link href="/dances">
                <span className="font-medium hover:text-primary transition-colors cursor-pointer">Dances</span>
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/history">
                <span className="font-medium hover:text-primary transition-colors cursor-pointer">History</span>
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/learn">
                <span className="font-medium hover:text-primary transition-colors cursor-pointer">Learn</span>
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/resources">
                <span className="font-medium hover:text-primary transition-colors cursor-pointer">Resources</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Artistic & Elegant */}
      <section className="relative overflow-hidden">
        {/* Large Vintage Photo Background */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <img 
              src="/images/vintage-couple-2.jpg" 
              alt="Elegant ice dance couple from the golden era" 
              className="w-full h-full object-cover"
              style={{ 
                filter: 'sepia(0.4) grayscale(0.2) contrast(1.15) brightness(0.95)',
                opacity: 0.35
              }}
            />
            {/* Elegant gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
          </div>
        </div>

        <div className="container relative z-10 py-16 md:py-28">
          <div className="max-w-4xl mx-auto">
            {/* Ornamental Header */}
            <div className="text-center mb-12">
              {/* Art Deco Ornament Top */}
              <div className="flex items-center justify-center gap-4 mb-8">
                <svg className="w-24 h-2 text-primary/60" viewBox="0 0 100 8" fill="currentColor">
                  <path d="M0,4 L20,4 L25,0 L30,8 L35,0 L40,8 L45,4 L100,4" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                </svg>
                <div className="px-4 py-1 border border-primary/40 bg-card/80 backdrop-blur-sm">
                  <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em]">Since 1889</span>
                </div>
                <svg className="w-24 h-2 text-primary/60" viewBox="0 0 100 8" fill="currentColor">
                  <path d="M0,4 L55,4 L60,0 L65,8 L70,0 L75,8 L80,4 L100,4" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                </svg>
              </div>

              <h2 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight text-foreground tracking-tight">
                The Art of<br />
                <span className="text-primary italic">Compulsory Dances</span>
              </h2>

              {/* Elegant Divider */}
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-px bg-primary/40" />
                <svg className="w-4 h-4 text-primary" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8,0 L10,6 L16,8 L10,10 L8,16 L6,10 L0,8 L6,6 Z" />
                </svg>
                <div className="w-12 h-px bg-primary/40" />
              </div>

              <p className="text-lg md:text-xl text-foreground/80 mb-12 leading-relaxed max-w-2xl mx-auto font-serif">
                A celebration of precision, elegance, and timeless grace. From the Dutch Waltz to the Golden Waltz, 
                explore the rich heritage of ice dance's most refined discipline.
              </p>

              {/* Elegant Search */}
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-10">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
                  <div className="relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search by dance name, rhythm, or era..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-14 pr-6 py-7 text-lg bg-card/90 backdrop-blur-sm border-2 border-border hover:border-primary/40 focus:border-primary transition-all text-foreground rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              </form>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dances">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-base shadow-lg hover:shadow-xl transition-all">
                    Explore the Collection
                  </Button>
                </Link>
                <Link href="/history">
                  <Button size="lg" variant="outline" className="border-2 border-primary/40 hover:bg-primary/5 px-8 py-6 text-base">
                    Discover the History
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Ornamental Border */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </section>

      {/* Vintage Photo Gallery Section */}
      <section className="py-16 bg-muted/30 border-y border-border/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="relative group overflow-hidden rounded border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all">
              <img 
                src="/images/elegant-couple-1915.jpg" 
                alt="Ice skating couple, 1915" 
                className="w-full h-64 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                style={{ filter: 'sepia(0.3) contrast(1.1)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-script text-lg">New York, 1915</p>
                  <p className="text-xs opacity-90">The Early Days of Ice Dance</p>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all">
              <img 
                src="/images/vintage-couple-2.jpg" 
                alt="British ice dance champions" 
                className="w-full h-64 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                style={{ filter: 'sepia(0.3) contrast(1.1)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-script text-lg">The Golden Era</p>
                  <p className="text-xs opacity-90">British Ice Dance Champions</p>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all">
              <img 
                src="/images/vintage-skater.jpg" 
                alt="Vintage figure skater" 
                className="w-full h-64 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                style={{ filter: 'sepia(0.3) contrast(1.1)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-script text-lg">Elegance on Ice</p>
                  <p className="text-xs opacity-90">A Study in Grace</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Level - Elegant Grid */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            {/* Ornamental Header */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-px bg-primary/40" />
              <svg className="w-3 h-3 text-primary" viewBox="0 0 16 16" fill="currentColor">
                <circle cx="8" cy="8" r="2" />
              </svg>
              <div className="w-16 h-px bg-primary/40" />
            </div>
            
            <h3 className="font-display text-4xl font-bold text-foreground mb-3">
              Browse by Level
            </h3>
            <p className="text-muted-foreground italic font-serif">
              Eight levels of mastery, from novice to virtuoso
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {levels.map((level, index) => (
              <Link key={level.slug} href={`/dances/${level.slug}`}>
                <div 
                  className="group relative bg-card border-2 border-border hover:border-primary/60 rounded p-6 text-center cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Decorative corner elements */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-primary/30 group-hover:border-primary/60 transition-colors" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-primary/30 group-hover:border-primary/60 transition-colors" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-primary/30 group-hover:border-primary/60 transition-colors" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-primary/30 group-hover:border-primary/60 transition-colors" />
                  
                  <div className="font-display font-semibold text-lg mb-1 text-foreground group-hover:text-primary transition-colors">
                    {level.name}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">Level {index + 1}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dances - Elegant Cards */}
      <section className="py-20 bg-muted/20 border-y border-border/50">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-block border-2 border-primary/40 px-6 py-2 mb-6 bg-card/80 backdrop-blur-sm">
              <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em]">Featured Collection</span>
            </div>
            
            <h3 className="font-display text-4xl font-bold text-foreground mb-4">
              Iconic Pattern Dances
            </h3>
            
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-20 h-px bg-primary/40" />
              <svg className="w-4 h-4 text-primary" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8,0 L10,6 L16,8 L10,10 L8,16 L6,10 L0,8 L6,6 Z" />
              </svg>
              <div className="w-20 h-px bg-primary/40" />
            </div>
            
            <p className="text-muted-foreground max-w-2xl mx-auto font-serif italic">
              The most celebrated dances from Olympic competitions and the golden era of British ice dance
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-card rounded border-2 border-border animate-pulse" />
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

      {/* Quote Section - Elegant Typography */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-card border-2 border-primary/20 rounded-lg p-12 shadow-xl">
              {/* Decorative Quote Marks */}
              <div className="absolute -top-6 left-8 text-6xl font-script text-primary/30">"</div>
              
              <p className="font-script text-2xl md:text-3xl text-foreground mb-6 italic leading-relaxed text-center">
                The compulsory dances are the foundation of ice dance. They teach precision, musicality, and the art of skating as one.
              </p>
              
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-px bg-primary/40" />
                <svg className="w-3 h-3 text-primary" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="2" />
                </svg>
                <div className="w-12 h-px bg-primary/40" />
              </div>
              
              <p className="text-sm text-muted-foreground uppercase tracking-[0.15em] text-center font-semibold">
                Jayne Torvill & Christopher Dean
              </p>
              <p className="text-xs text-muted-foreground text-center mt-1 italic">
                Olympic Champions, 1984
              </p>
              
              <div className="absolute -bottom-6 right-8 text-6xl font-script text-primary/30 rotate-180">"</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Elegant & Refined */}
      <footer className="bg-secondary text-secondary-foreground py-16 border-t-2 border-primary/40">
        <div className="container">
          {/* Ornamental Top Border */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-32 h-px bg-primary/30" />
            <svg className="w-4 h-4 text-primary/50" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8,0 L10,6 L16,8 L10,10 L8,16 L6,10 L0,8 L6,6 Z" />
            </svg>
            <div className="w-32 h-px bg-primary/30" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 max-w-5xl mx-auto">
            <div className="text-center md:text-left">
              <h5 className="font-display text-xl font-bold mb-4">Compulsory Dances</h5>
              <p className="text-sm opacity-90 leading-relaxed font-serif italic">
                Preserving the legacy of pattern dancing for generations to come.
              </p>
            </div>
            
            <div>
              <h6 className="font-semibold mb-4 text-sm uppercase tracking-widest">Explore</h6>
              <ul className="space-y-2 text-sm opacity-90">
                <li><Link href="/dances"><span className="hover:text-primary cursor-pointer transition-colors">All Dances</span></Link></li>
                <li><Link href="/search"><span className="hover:text-primary cursor-pointer transition-colors">Search</span></Link></li>
                <li><Link href="/history"><span className="hover:text-primary cursor-pointer transition-colors">History</span></Link></li>
              </ul>
            </div>
            
            <div>
              <h6 className="font-semibold mb-4 text-sm uppercase tracking-widest">Learn</h6>
              <ul className="space-y-2 text-sm opacity-90">
                <li><Link href="/learn"><span className="hover:text-primary cursor-pointer transition-colors">Getting Started</span></Link></li>
                <li><Link href="/learn/tutorials"><span className="hover:text-primary cursor-pointer transition-colors">Tutorials</span></Link></li>
                <li><Link href="/learn/elements"><span className="hover:text-primary cursor-pointer transition-colors">Elements</span></Link></li>
              </ul>
            </div>
            
            <div>
              <h6 className="font-semibold mb-4 text-sm uppercase tracking-widest">Resources</h6>
              <ul className="space-y-2 text-sm opacity-90">
                <li><Link href="/resources"><span className="hover:text-primary cursor-pointer transition-colors">Documents</span></Link></li>
                <li><Link href="/resources/music"><span className="hover:text-primary cursor-pointer transition-colors">Music</span></Link></li>
                <li><Link href="/resources/printables"><span className="hover:text-primary cursor-pointer transition-colors">Printables</span></Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary/20 pt-8 text-center">
            <p className="text-xs opacity-80 font-serif">
              © 2025 CompulsoryDances.com • A tribute to the golden era • 1889–2010
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
