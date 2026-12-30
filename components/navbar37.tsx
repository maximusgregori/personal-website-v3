import { Button } from "@/components/ui/button";

const links = [
  { label: "Experience", href: "#experience" },
  { label: "References", href: "#references" },
];

const Navbar37 = () => (
  <header className="sticky top-0 z-40 border-b bg-background">
    <div className="page-container flex h-16 items-center justify-between gap-6">
      <a href="#top" className="inline-flex h-11 items-center font-serif text-xl">
        Max Gregori
      </a>
      <nav aria-label="Main" className="flex items-center gap-2">
        <ul className="flex items-center max-md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex h-11 items-center px-4 text-sm text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Button asChild>
          <a href="#contact">Contact</a>
        </Button>
      </nav>
    </div>
  </header>
);

export { Navbar37 };
