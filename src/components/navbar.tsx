import { ModeToggle } from "./dark-mode-toggle";
import { Layers } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="font-bold text-xl tracking-tight flex items-center gap-2">
          <span className="bg-primary text-white p-1.5 rounded-md"><Layers size={20} /></span>
          <span>Bala<span className="text-primary">.</span></span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">About</a>
          <a href="#skills" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">Skills</a>
          <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">Projects</a>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">Contact</a>
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
}
