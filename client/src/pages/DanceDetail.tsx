import { trpc } from "@/lib/trpc";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LevelBadge } from "@/components/LevelBadge";
import { 
  ArrowLeft, Music, Clock, Gauge, Calendar, 
  Play, BookOpen, Map, Sparkles, Info 
} from "lucide-react";
import { useState } from "react";

export default function DanceDetail() {
  const [, params] = useRoute("/dances/:slug");
  const slug = params?.slug || "";
  
  const { data: dance, isLoading } = trpc.dances.getBySlug.useQuery(slug);
  
  const [activeTab, setActiveTab] = useState("overview");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#2a2520] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#B8A88A] font-serif">Loading dance details...</p>
        </div>
      </div>
    );
  }

  if (!dance) {
    return (
      <div className="min-h-screen bg-[#2a2520] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-[#E8DCC8] mb-4">Dance Not Found</h2>
          <p className="text-[#B8A88A] mb-6">The dance you're looking for doesn't exist.</p>
          <Link href="/dances">
            <Button variant="outline" className="border-[#8B7355] hover:bg-[#8B7355]/20 text-[#E8DCC8]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to All Dances
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const keyPoints = dance.keyPoints ? JSON.parse(dance.keyPoints) : [];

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
                <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">Dances</span>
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

      {/* Back Button */}
      <div className="container py-6">
        <Link href="/dances">
          <Button variant="ghost" className="text-[#B8A88A] hover:text-[#D4AF37] hover:bg-[#1a1512]/50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Dances
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="py-12 bg-[#1a1512] border-b-2 border-[#8B7355]/20">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-start gap-8">
              {/* Left: Title and Level */}
              <div className="flex-1">
                <LevelBadge level={dance.level as any} className="mb-4" />
                
                <h1 className="font-display text-5xl md:text-6xl font-bold text-[#E8DCC8] mb-4">
                  {dance.name}
                </h1>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-16 h-px bg-[#8B7355]/40" />
                  <div className="w-2 h-2 bg-[#D4AF37] rotate-45" />
                  <div className="w-16 h-px bg-[#8B7355]/40" />
                </div>
                
                <p className="text-[#B8A88A] text-lg font-serif leading-relaxed">
                  {dance.description}
                </p>
              </div>

              {/* Right: Quick Stats */}
              <div className="w-full md:w-80 bg-[#2a2520] border-2 border-[#8B7355]/40 rounded-lg p-6">
                <h3 className="font-display text-xl font-bold text-[#D4AF37] mb-4 uppercase tracking-wide">
                  Quick Facts
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Music className="w-5 h-5 text-[#8B7355]" />
                    <div>
                      <p className="text-xs text-[#8B7355] uppercase tracking-wide">Rhythm</p>
                      <p className="text-[#E8DCC8] font-semibold">{dance.rhythm}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Gauge className="w-5 h-5 text-[#8B7355]" />
                    <div>
                      <p className="text-xs text-[#8B7355] uppercase tracking-wide">Tempo</p>
                      <p className="text-[#E8DCC8] font-semibold">{dance.tempoBpm} BPM</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#8B7355]" />
                    <div>
                      <p className="text-xs text-[#8B7355] uppercase tracking-wide">Duration</p>
                      <p className="text-[#E8DCC8] font-semibold">
                        {Math.floor(dance.durationSeconds / 60)}:{(dance.durationSeconds % 60).toString().padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                  
                  {dance.yearIntroduced && (
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-[#8B7355]" />
                      <div>
                        <p className="text-xs text-[#8B7355] uppercase tracking-wide">Introduced</p>
                        <p className="text-[#E8DCC8] font-semibold">{dance.yearIntroduced}</p>
                      </div>
                    </div>
                  )}
                  
                  {dance.difficultyRating && (
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 text-[#8B7355]" />
                      <div>
                        <p className="text-xs text-[#8B7355] uppercase tracking-wide">Difficulty</p>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`text-lg ${
                                i < dance.difficultyRating! ? 'text-[#D4AF37]' : 'text-[#3a3530]'
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-12">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full bg-[#1a1512] border-2 border-[#8B7355]/30 p-2 grid grid-cols-2 md:grid-cols-5 gap-2">
                <TabsTrigger 
                  value="overview" 
                  className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1a1512] text-[#B8A88A] font-semibold"
                >
                  <Info className="w-4 h-4 mr-2" />
                  Overview
                </TabsTrigger>
                <TabsTrigger 
                  value="pattern" 
                  className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1a1512] text-[#B8A88A] font-semibold"
                >
                  <Map className="w-4 h-4 mr-2" />
                  Pattern
                </TabsTrigger>
                <TabsTrigger 
                  value="videos" 
                  className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1a1512] text-[#B8A88A] font-semibold"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Videos
                </TabsTrigger>
                <TabsTrigger 
                  value="music" 
                  className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1a1512] text-[#B8A88A] font-semibold"
                >
                  <Music className="w-4 h-4 mr-2" />
                  Music
                </TabsTrigger>
                <TabsTrigger 
                  value="technical" 
                  className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1a1512] text-[#B8A88A] font-semibold"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Technical
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-8">
                <div className="bg-[#1a1512] border-2 border-[#8B7355]/30 rounded-lg p-8">
                  <h2 className="font-display text-3xl font-bold text-[#D4AF37] mb-6">
                    About {dance.name}
                  </h2>
                  
                  <div className="prose prose-invert max-w-none">
                    <div className="mb-8">
                      <h3 className="font-display text-xl font-bold text-[#E8DCC8] mb-3">Description</h3>
                      <p className="text-[#B8A88A] leading-relaxed font-serif">
                        {dance.description}
                      </p>
                    </div>
                    
                    {dance.history && (
                      <div className="mb-8">
                        <h3 className="font-display text-xl font-bold text-[#E8DCC8] mb-3">History</h3>
                        <p className="text-[#B8A88A] leading-relaxed font-serif">
                          {dance.history}
                        </p>
                      </div>
                    )}
                    
                    {keyPoints.length > 0 && (
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#E8DCC8] mb-3">Key Points</h3>
                        <ul className="space-y-2">
                          {keyPoints.map((point: string, index: number) => (
                            <li key={index} className="flex items-start gap-3">
                              <span className="text-[#D4AF37] mt-1">▸</span>
                              <span className="text-[#B8A88A] font-serif">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Pattern Tab */}
              <TabsContent value="pattern" className="mt-8">
                <div className="bg-[#1a1512] border-2 border-[#8B7355]/30 rounded-lg p-8">
                  <h2 className="font-display text-3xl font-bold text-[#D4AF37] mb-6">
                    Pattern & Steps
                  </h2>
                  
                  <div className="text-center py-16">
                    <Map className="w-16 h-16 text-[#8B7355] mx-auto mb-4" />
                    <p className="text-[#B8A88A] font-serif">
                      Pattern diagrams and step-by-step breakdowns coming soon.
                    </p>
                  </div>
                </div>
              </TabsContent>

              {/* Videos Tab */}
              <TabsContent value="videos" className="mt-8">
                <div className="bg-[#1a1512] border-2 border-[#8B7355]/30 rounded-lg p-8">
                  <h2 className="font-display text-3xl font-bold text-[#D4AF37] mb-6">
                    Tutorial Videos
                  </h2>
                  
                  {dance.videos && dance.videos.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {dance.videos.map((video: any) => (
                        <div key={video.id} className="bg-[#2a2520] border border-[#8B7355]/30 rounded-lg overflow-hidden">
                          <div className="aspect-video bg-[#1a1512] flex items-center justify-center">
                            <Play className="w-12 h-12 text-[#8B7355]" />
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-[#E8DCC8] mb-2">{video.title}</h3>
                            {video.skaters && (
                              <p className="text-sm text-[#B8A88A]">{video.skaters}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <Play className="w-16 h-16 text-[#8B7355] mx-auto mb-4" />
                      <p className="text-[#B8A88A] font-serif">
                        Video tutorials coming soon.
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* Music Tab */}
              <TabsContent value="music" className="mt-8">
                <div className="bg-[#1a1512] border-2 border-[#8B7355]/30 rounded-lg p-8">
                  <h2 className="font-display text-3xl font-bold text-[#D4AF37] mb-6">
                    Musical Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-[#2a2520] border border-[#8B7355]/30 rounded-lg p-6 text-center">
                      <Music className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
                      <p className="text-xs text-[#8B7355] uppercase tracking-wide mb-1">Rhythm</p>
                      <p className="text-2xl font-display font-bold text-[#E8DCC8]">{dance.rhythm}</p>
                    </div>
                    
                    <div className="bg-[#2a2520] border border-[#8B7355]/30 rounded-lg p-6 text-center">
                      <Gauge className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
                      <p className="text-xs text-[#8B7355] uppercase tracking-wide mb-1">Tempo</p>
                      <p className="text-2xl font-display font-bold text-[#E8DCC8]">{dance.tempoBpm} BPM</p>
                    </div>
                    
                    <div className="bg-[#2a2520] border border-[#8B7355]/30 rounded-lg p-6 text-center">
                      <Clock className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
                      <p className="text-xs text-[#8B7355] uppercase tracking-wide mb-1">Duration</p>
                      <p className="text-2xl font-display font-bold text-[#E8DCC8]">
                        {Math.floor(dance.durationSeconds / 60)}:{(dance.durationSeconds % 60).toString().padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-center py-8">
                    <p className="text-[#B8A88A] font-serif">
                      Music tracks and timing information coming soon.
                    </p>
                  </div>
                </div>
              </TabsContent>

              {/* Technical Tab */}
              <TabsContent value="technical" className="mt-8">
                <div className="bg-[#1a1512] border-2 border-[#8B7355]/30 rounded-lg p-8">
                  <h2 className="font-display text-3xl font-bold text-[#D4AF37] mb-6">
                    Technical Requirements
                  </h2>
                  
                  {keyPoints.length > 0 && (
                    <div className="mb-8">
                      <h3 className="font-display text-xl font-bold text-[#E8DCC8] mb-4">Key Technical Points</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {keyPoints.map((point: string, index: number) => (
                          <div key={index} className="bg-[#2a2520] border border-[#8B7355]/30 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                              <span className="text-[#D4AF37] text-xl font-bold">{index + 1}</span>
                              <p className="text-[#B8A88A] font-serif">{point}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="text-center py-8">
                    <p className="text-[#B8A88A] font-serif">
                      Detailed technical requirements and judging criteria coming soon.
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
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
