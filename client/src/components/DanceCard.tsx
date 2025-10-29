import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { LevelBadge } from "./LevelBadge";
import { Music, Clock, Gauge } from "lucide-react";
import { Link } from "wouter";

interface DanceCardProps {
  dance: {
    id: number;
    name: string;
    slug: string;
    level: string;
    rhythm: string;
    tempoBpm: number;
    durationSeconds: number | null;
    description: string;
    difficultyRating: number | null;
  };
}

export function DanceCard({ dance }: DanceCardProps) {
  const formatDuration = (seconds: number | null) => {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Link href={`/dances/${dance.level}/${dance.slug}`}>
      <Card className="h-full transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer border-2 border-border hover:border-primary/60 bg-card relative overflow-hidden group">
        {/* Decorative corner elements */}
        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-primary/20 group-hover:border-primary/50 transition-colors" />
        <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-primary/20 group-hover:border-primary/50 transition-colors" />
        
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
              {dance.name}
            </h3>
            <LevelBadge level={dance.level as any} />
          </div>
        </CardHeader>
        
        <CardContent className="pb-4">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-5 font-serif italic leading-relaxed">
            {dance.description}
          </p>
          
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Music className="w-4 h-4 text-primary" />
              <span className="font-semibold text-foreground">{dance.rhythm}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-primary" />
              <span className="font-mono font-semibold text-foreground">{dance.tempoBpm} BPM</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-mono font-semibold text-foreground">{formatDuration(dance.durationSeconds)}</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="pt-4 border-t border-border/50 bg-muted/20">
          <div className="flex items-center justify-between w-full">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-xl ${
                    i < (dance.difficultyRating || 0) ? "text-primary" : "text-border"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-xs text-primary uppercase tracking-widest font-semibold group-hover:translate-x-1 transition-transform">
              Explore →
            </span>
          </div>
        </CardFooter>
        
        {/* Bottom decorative corners */}
        <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-primary/20 group-hover:border-primary/50 transition-colors" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-primary/20 group-hover:border-primary/50 transition-colors" />
      </Card>
    </Link>
  );
}
