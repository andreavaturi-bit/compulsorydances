import { trpc } from "@/lib/trpc";
import { DanceCard } from "@/components/DanceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

/**
 * VARIANTE C: Asymmetric Layout with Large Side Photo
 * - Layout asimmetrico moderno ma vintage
 * - Grande foto laterale che occupa metà schermo
 * - Contenuto testuale sull'altro lato
 * - Effetto magazine/editorial vintage
 */
export default function HomeVariantC() {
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
      {/* Minimal Top Navigation */}
      <nav className="bg-card/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <div className="cursor-pointer group">
                <h1 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  Compulsory Dances
                </h1>
              </div>
            </Link>
            
            <div className="flex items-center gap-8 text-sm">
              <Link href="/dances"><span className="font-medium hover:text-primary transition-colors cursor-pointer">Dances</span></Link>
              <Link href="/history"><span className="font-medium hover:text-primary transition-colors cursor-pointer">History</span></Link>
              <Link href="/learn"><span className="font-medium hover:text-primary transition-colors cursor-pointer">Learn</span></Link>
              <Link href="/resources"><span className="font-medium hover:text-primary transition-colors cursor-pointer">Resources</span></Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Asymmetric Split Layout */}
      <section className="relative min-h-[90vh] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
          {/* Left Side - Content */}
          <div className="relative z-10 flex items-center py-16 lg:py-24 px-8 lg:px-16 bg-background">
            <div className="max-w-xl">
              {/* Vintage Badge */}
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="flex flex-col items-center">
                  <div className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-1">Since</div>
                  <div className="text-3xl font-display font-bold text-primary">1889</div>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-xs text-muted-foreground uppercase tracking-wide leading-relaxed">
                  Preserving<br />the Legacy
                </div>
              </div>

              <h2 className="font-display text-5xl lg:text-6xl font-bold mb-6 leading-[1.1] text-foreground">
                The Art of<br />
                <span className="text-primary italic">Compulsory<br />Dances</span>
              </h2>

              {/* Decorative Line */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-px bg-primary" />
                <div className="w-2 h-2 bg-primary rotate-45" />
              </div>

              <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-serif">
                A celebration of precision, elegance, and timeless grace. Explore the rich heritage 
                of ice dance's most refined discipline, from the Dutch Waltz to the Golden Waltz.
              </p>

              {/* Search */}
              <form onSubmit={handleSearch} className="mb-8">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search dances..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-6 text-base bg-card border-2 border-border hover:border-primary/40 focus:border-primary transition-all"
                  />
                </div>
              </form>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dances">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 w-full sm:w-auto">
                    Explore Collection
                  </Button>
                </Link>
                <Link href="/history">
                  <Button size="lg" variant="outline" className="border-2 border-primary/40 hover:bg-primary/5 px-8 py-6 w-full sm:w-auto">
                    Learn History
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-border">
                <div>
                  <div className="text-3xl font-display font-bold text-primary mb-1">35+</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Dances</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-primary mb-1">8</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Levels</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-primary mb-1">120+</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Years</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Large Vintage Photo */}
          <div className="relative h-[50vh] lg:h-auto">
            <img 
              src="/images/vintage-couple-2.jpg" 
              alt="Elegant ice dance couple from the golden era" 
              className="w-full h-full object-cover"
              style={{ 
                filter: 'sepia(0.4) grayscale(0.2) contrast(1.15)',
              }}
            />
            
            {/* Overlay gradient for text readability on mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent lg:hidden" />
            
            {/* Vintage Film Edge Effect */}
            <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-between py-4">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="w-full h-2 bg-foreground/10" />
              ))}
            </div>

            {/* Photo Caption */}
            <div className="absolute bottom-8 left-8 right-8 bg-card/90 backdrop-blur-sm border-l-4 border-primary p-4">
              <p className="font-script text-lg text-foreground mb-1">British Ice Dance Champions</p>
              <p className="text-xs text-muted-foreground">The Golden Era of Pattern Dancing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Level - Horizontal Scroll on Mobile */}
      <section className="py-16 bg-muted/30 border-y border-border/50">
        <div className="container">
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-3">
              <h3 className="font-display text-3xl font-bold text-foreground">Browse by Level</h3>
              <div className="flex-1 h-px bg-border" />
            </div>
            <p className="text-sm text-muted-foreground italic">Eight levels of mastery</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {levels.map((level, index) => (
              <Link key={level.slug} href={`/dances/${level.slug}`}>
                <div className="group relative bg-card border border-border hover:border-primary/60 rounded p-5 cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <div className="absolute top-2 right-2 text-xs text-muted-foreground font-mono">0{index + 1}</div>
                  <div className="font-display font-semibold text-base text-foreground group-hover:text-primary transition-colors mb-1">
                    {level.name}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">View Dances →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dances - Magazine Style */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="inline-block border border-primary/40 px-4 py-1 bg-primary/5">
                <span className="text-xs font-semibold text-primary uppercase tracking-widest">Featured</span>
              </div>
              <div className="flex-1 h-px bg-border" />
            </div>
            
            <h3 className="font-display text-4xl font-bold text-foreground mb-3">
              Iconic Pattern Dances
            </h3>
            <p className="text-muted-foreground font-serif italic max-w-2xl">
              The most celebrated dances from Olympic competitions and the golden era of British ice dance
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-card rounded border border-border animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredDances?.map((dance) => (
                <DanceCard key={dance.id} dance={dance} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Photo Collage Section */}
      <section className="py-16 bg-muted/20 border-y border-border/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 row-span-2 relative group overflow-hidden border-2 border-border">
              <img 
                src="/images/elegant-couple-1915.jpg" 
                alt="Ice skating 1915" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                style={{ filter: 'sepia(0.3) contrast(1.1)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-script text-xl">New York, 1915</p>
                </div>
              </div>
            </div>
            
            <div className="relative group overflow-hidden border-2 border-border">
              <img 
                src="/images/vintage-skater.jpg" 
                alt="Vintage skater" 
                className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                style={{ filter: 'sepia(0.3) contrast(1.1)' }}
              />
            </div>
            
            <div className="relative group overflow-hidden border-2 border-border">
              <img 
                src="/images/elegant-couple-1940s.webp" 
                alt="1940s couple" 
                className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                style={{ filter: 'sepia(0.3) contrast(1.1)' }}
              />
            </div>
            
            <div className="col-span-2 relative bg-card border-2 border-border p-8 flex items-center justify-center">
              <div className="text-center">
                <p className="font-script text-2xl text-foreground mb-2 italic">
                  "The foundation of ice dance"
                </p>
                <div className="w-12 h-px bg-primary mx-auto mb-2" />
                <p className="text-xs text-muted-foreground uppercase tracking-widest">
                  Torvill & Dean
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Minimal */}
      <footer className="bg-secondary text-secondary-foreground py-16 border-t-2 border-primary/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <h5 className="font-display text-xl font-bold mb-4">Compulsory Dances</h5>
              <p className="text-sm opacity-90 leading-relaxed">
                Preserving the legacy of pattern dancing.
              </p>
            </div>
            
            <div>
              <h6 className="font-semibold mb-3 text-sm uppercase tracking-wide">Explore</h6>
              <ul className="space-y-2 text-sm opacity-90">
                <li><Link href="/dances"><span className="hover:text-primary cursor-pointer transition-colors">All Dances</span></Link></li>
                <li><Link href="/search"><span className="hover:text-primary cursor-pointer transition-colors">Search</span></Link></li>
                <li><Link href="/history"><span className="hover:text-primary cursor-pointer transition-colors">History</span></Link></li>
              </ul>
            </div>
            
            <div>
              <h6 className="font-semibold mb-3 text-sm uppercase tracking-wide">Learn</h6>
              <ul className="space-y-2 text-sm opacity-90">
                <li><Link href="/learn"><span className="hover:text-primary cursor-pointer transition-colors">Getting Started</span></Link></li>
                <li><Link href="/learn/tutorials"><span className="hover:text-primary cursor-pointer transition-colors">Tutorials</span></Link></li>
                <li><Link href="/learn/elements"><span className="hover:text-primary cursor-pointer transition-colors">Elements</span></Link></li>
              </ul>
            </div>
            
            <div>
              <h6 className="font-semibold mb-3 text-sm uppercase tracking-wide">Resources</h6>
              <ul className="space-y-2 text-sm opacity-90">
                <li><Link href="/resources"><span className="hover:text-primary cursor-pointer transition-colors">Documents</span></Link></li>
                <li><Link href="/resources/music"><span className="hover:text-primary cursor-pointer transition-colors">Music</span></Link></li>
                <li><Link href="/resources/printables"><span className="hover:text-primary cursor-pointer transition-colors">Printables</span></Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs opacity-80">
              © 2025 CompulsoryDances.com • 1889–2010
            </p>
            <div className="flex items-center gap-4 text-xs opacity-80">
              <span>A tribute to the golden era</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
