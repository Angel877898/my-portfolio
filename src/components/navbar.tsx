import { ThemeToggle } from "./theme-toggle";

const items = [
  { href: "#about", label: "about.md" },
  { href: "#projects", label: "projects/" },
  { href: "#skills", label: "package.json" },
  { href: "#experience", label: "experience.log" },
  { href: "#contact", label: "contact.sh" },
];

export function Navbar() {
  return (
    <header className="progress fixed inset-x-0 top-0 z-10 border-b border-border bg-surface font-mono text-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4">
        <a href="#top" className="flex min-h-14 items-center font-bold">
          <span className="text-accent">&lt;</span>AngelHernandez<span className="text-accent">&nbsp;/&gt;</span>
        </a>
        <div className="lg:order-last">
          <ThemeToggle />
        </div>
        <nav aria-label="Sections" className="w-full overflow-x-auto [scrollbar-width:none] lg:w-auto">
          <ul className="flex">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="flex min-h-11 items-center whitespace-nowrap border-b-2 border-transparent px-3 text-muted transition-colors hover:border-accent hover:text-foreground lg:min-h-14">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
