import { Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 bg-card border-t border-[var(--border)] w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm font-medium">
          © 2026 Balasubramanian M. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-muted">
          <a href="https://www.linkedin.com/in/balasubramanian-m-699779244/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="https://www.behance.net/balasubramanian9789" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            <span className="sr-only">Behance</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.908 5.152 4.962h-7.218c.081 1.761 1.491 2.906 3.193 2.906 1.53 0 2.534-.725 2.957-1.52l3.115 1.247zm-8.086-4.996h4.156c-.198-1.589-1.343-2.618-2.695-2.618-1.42 0-2.43 1.055-2.583 2.61801h1.122zm-10.023 2.457c0 1.921-1.385 3.039-3.486 3.039h-4.631v-12h4.631c2.101 0 3.486 1.118 3.486 3.039 0 1.346-.86 2.215-2.08 2.502 1.22.287 2.08 1.156 2.08 2.50201v.918zm-2.08-4.957c0-1.01-.659-1.554-1.79-1.554h-2.551v3.108h2.551c1.131 0 1.79-.544 1.79-1.554zm.198 4.957c0-1.04-.687-1.604-1.89-1.604h-2.65v3.208h2.65c1.203 0 1.89-.564 1.89-1.604z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
