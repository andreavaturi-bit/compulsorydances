import { Badge } from "@/components/ui/badge";

const levelColors = {
  preliminary: "bg-[#5C5449] hover:bg-[#6C6459] text-[#E8DCC8] border border-[#8B7355]",
  "pre-bronze": "bg-[#6B5D4F] hover:bg-[#7B6D5F] text-[#E8DCC8] border border-[#8B7355]",
  bronze: "bg-[#8B7355] hover:bg-[#9B8365] text-[#E8DCC8] border border-[#9B8365]",
  "pre-silver": "bg-[#7A7A7A] hover:bg-[#8A8A8A] text-[#E8DCC8] border border-[#9A9A9A]",
  silver: "bg-[#A0A0A0] hover:bg-[#B0B0B0] text-[#1a1512] border border-[#B0B0B0]",
  "pre-gold": "bg-[#B8941F] hover:bg-[#C8A42F] text-[#1a1512] border border-[#D4AF37]",
  gold: "bg-[#D4AF37] hover:bg-[#E4BF47] text-[#1a1512] border border-[#E4BF47]",
  international: "bg-[#8B1538] hover:bg-[#9B2548] text-[#E8DCC8] border border-[#9B2548]",
};

const levelLabels = {
  preliminary: "Preliminary",
  "pre-bronze": "Pre-Bronze",
  bronze: "Bronze",
  "pre-silver": "Pre-Silver",
  silver: "Silver",
  "pre-gold": "Pre-Gold",
  gold: "Gold",
  international: "International",
};

interface LevelBadgeProps {
  level: keyof typeof levelColors;
  className?: string;
}

export function LevelBadge({ level, className = "" }: LevelBadgeProps) {
  return (
    <Badge className={`${levelColors[level]} font-semibold uppercase tracking-wide ${className}`}>
      {levelLabels[level]}
    </Badge>
  );
}
