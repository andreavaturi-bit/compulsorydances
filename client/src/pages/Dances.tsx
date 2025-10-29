import { trpc } from "@/lib/trpc";
import { DanceCard } from "@/components/DanceCard";
import { LevelBadge } from "@/components/LevelBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Dances() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: allDances, isLoading } = trpc.dances.getAll.useQuery();
  
  const levels = [
    { name: "All Levels", slug: null },
    { name: "Preliminary", slug: "preliminary" },
    { name: "Pre-Bronze", slug: "pre-bronze" },
    { name: "Bronze", slug: "bronze" },
    { name: "Pre-Silver", slug: "pre-silver" },
    { name: "Silver", slug: "silver" },
    { name: "Pre-Gold", slug: "pre-gold" },
    { name: "Gold", slug: "gold" },
    { name: "International", slug: "international" },
  ];
  
  // Filter dances
  const filteredDances = allDances?.filter(dance => {
    const matchesLevel = !selectedLevel || dance.level === selectedLevel;
    const matchesSearch = !searchQuery || 
      dance.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dance.rhythm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dance.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#2a2520]">
      {/* Navigation */}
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
                <span className="font-medium text-[#D4AF37] cursor-pointer">Dances</span>
              </Link>
              <span className="text-[#8B7355]">•</span>
              <Link href="/performances">
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">Performances</span>
              </Link>
              <span className="text-[#8B7355]">•</span>
              <Link href="/history">
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">History</span>
              </Link>
              <span className="text-[#8B7355]">•</span>
              <Link href="/resources">
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">Resources</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-[#1a1512] border-b-2 border-[#8B7355]/20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block border-2 border-[#8B7355]/50 px-6 py-2 mb-6 bg-[#2a2520]/80 backdrop-blur-sm">
              <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.2em]">Complete Collection</span>
            </div>
            
            <h2 className="font-display text-5xl font-bold text-[#E8DCC8] mb-4">
              All Compulsory Dances
            </h2>
            
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-20 h-px bg-[#8B7355]/40" />
              <div className="w-2 h-2 bg-[#D4AF37] rotate-45" />
              <div className="w-20 h-px bg-[#8B7355]/40" />
            </div>
            
            <p className="text-[#B8A88A] text-lg max-w-2xl mx-auto font-serif italic">
              Explore the complete repertoire of pattern dances, from the foundational Preliminary level 
              to the sophisticated International dances performed at the highest competitions.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-[#2a2520] border-b border-[#8B7355]/20 sticky top-[88px] z-40">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative group max-w-2xl mx-auto">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B7355]" />
                <Input
                  type="text"
                  placeholder="Search by name, rhythm, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-14 pr-6 py-6 text-base bg-[#1a1512]/90 backdrop-blur-sm border-2 border-[#8B7355]/40 hover:border-[#D4AF37]/60 focus:border-[#D4AF37] transition-all text-[#E8DCC8] rounded-lg shadow-lg placeholder:text-[#6B5D4F]"
                />
              </div>
            </div>

            {/* Level Filters */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {levels.map((level) => (
                <Button
                  key={level.slug || 'all'}
                  variant={selectedLevel === level.slug ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedLevel(level.slug)}
                  className={`
                    whitespace-nowrap font-semibold transition-all
                    ${selectedLevel === level.slug 
                      ? 'bg-[#D4AF37] hover:bg-[#B8941F] text-[#1a1512] border-[#D4AF37]' 
                      : 'bg-[#2a2520] hover:bg-[#3a3530] text-[#E8DCC8] border-[#8B7355]/40 hover:border-[#D4AF37]/60'
                    }
                  `}
                >
                  {level.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dances Grid */}
      <section className="py-16 bg-[#2a2520]">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            {/* Results Count */}
            <div className="mb-8 text-center">
              <p className="text-[#B8A88A] text-sm">
                {isLoading ? (
                  "Loading dances..."
                ) : (
                  <>
                    Showing <span className="font-bold text-[#D4AF37]">{filteredDances?.length || 0}</span> 
                    {' '}of{' '}
                    <span className="font-bold text-[#D4AF37]">{allDances?.length || 0}</span> dances
                  </>
                )}
              </p>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="h-80 bg-[#1a1512] rounded border-2 border-[#8B7355]/20 animate-pulse" />
                ))}
              </div>
            )}

            {/* Dances Grid */}
            {!isLoading && filteredDances && filteredDances.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDances.map((dance) => (
                  <DanceCard key={dance.id} dance={dance} />
                ))}
              </div>
            )}

            {/* No Results */}
            {!isLoading && filteredDances && filteredDances.length === 0 && (
              <div className="text-center py-16">
                <div className="inline-block p-6 bg-[#1a1512] border-2 border-[#8B7355]/30 rounded-lg">
                  <Filter className="w-12 h-12 text-[#8B7355] mx-auto mb-4" />
                  <h3 className="font-display text-2xl font-bold text-[#E8DCC8] mb-2">
                    No dances found
                  </h3>
                  <p className="text-[#B8A88A] mb-4">
                    Try adjusting your filters or search query
                  </p>
                  <Button
                    onClick={() => {
                      setSelectedLevel(null);
                      setSearchQuery("");
                    }}
                    variant="outline"
                    className="border-[#8B7355] hover:bg-[#8B7355]/20 text-[#E8DCC8]"
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f0d0a] text-[#E8DCC8] py-16 border-t-4 border-[#8B7355]/30">
        <div className="container">
          <div className="text-center">
            <p className="text-xs text-[#8B7355] font-serif">
              © 2025 CompulsoryDances.com • A tribute to the golden era • 1889–2010
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
