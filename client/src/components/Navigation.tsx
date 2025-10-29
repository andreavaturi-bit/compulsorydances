import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/dances", label: "Dances" },
    { href: "/performances", label: "Performances" },
    { href: "/history", label: "History" },
    { href: "/resources", label: "Resources" },
  ];

  return (
    <nav className="bg-[#1a1512]/95 backdrop-blur-sm border-b-2 border-[#8B7355]/30 sticky top-0 z-50">
      <div className="container py-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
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

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((link, index) => (
              <div key={link.href} className="flex items-center gap-6">
                <Link href={link.href}>
                  <span className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer">
                    {link.label}
                  </span>
                </Link>
                {index < navLinks.length - 1 && (
                  <span className="text-[#8B7355]">•</span>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Hamburger Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-[#E8DCC8] hover:text-[#D4AF37] hover:bg-[#2a2520]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>

        {/* Mobile Menu Drawer */}
        {isMenuOpen && (
          <div className="md:hidden mt-6 pb-4 border-t border-[#8B7355]/30 pt-6 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div
                    className="font-medium text-[#E8DCC8] hover:text-[#D4AF37] transition-colors cursor-pointer py-2 px-4 hover:bg-[#2a2520] rounded"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
