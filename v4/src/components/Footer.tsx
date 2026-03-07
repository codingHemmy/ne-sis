"use client";

const footerLinks = {
  Products: [
    { name: "Helios ERP", href: "#" },
    { name: "Atlas Transfer", href: "#" },
    { name: "Apollo Analytics", href: "#" },
    { name: "Prometheus Monitor", href: "#" },
  ],
  Services: [
    { name: "Custom ERP", href: "#" },
    { name: "Enterprise Platforms", href: "#" },
    { name: "Industrial Software", href: "#" },
    { name: "Machine Integration", href: "#" },
  ],
  Company: [
    { name: "About", href: "#about" },
    { name: "Case Studies", href: "#cases" },
    { name: "Technology", href: "#technology" },
    { name: "Contact", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#050508]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-teal to-accent-purple flex items-center justify-center">
                <span className="text-white font-bold text-sm font-mono">N</span>
              </div>
              <span className="text-foreground font-semibold text-lg tracking-tight">
                NOESIS
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Building the digital infrastructure of modern industry.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-foreground transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} Noesis Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted/60 hover:text-muted transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted/60 hover:text-muted transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-muted/60 hover:text-muted transition-colors">
              Imprint
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
