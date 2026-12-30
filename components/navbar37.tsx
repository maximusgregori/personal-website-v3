"use client";

import { CornerDownLeft, Mail, Search } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "cn";

type Props = Partial<Navbar37Props>;

const person8 = {
  name: "Kim Jihoon",
  firstName: "Kim",
  lastName: "Jihoon",
  initials: "KJ",
  email: "kim.jihoon@example.com",
  username: "kimjihoon",
  role: "Software Engineer",
  company: "Saehan Electronics",
  location: "Seoul, South Korea",
  avatar: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar8.webp",
};

interface NavLink {
  label: string;
  href: string;
}

interface CommandItem {
  group: string;
  label: string;
  hint?: string;
  href: string;
}

interface Navbar37Props {
  name: string;
  nameHref: string;
  links: NavLink[];
  commands: CommandItem[];
  email: string;
  activeHref?: string;
  className?: string;
}

const defaultProps: Navbar37Props = {
  name: person8.lastName,
  nameHref: "#",
  links: [
    { label: "Writing", href: "#" },
    { label: "Projects", href: "#" },
    { label: "About", href: "#" },
    { label: "Resume", href: "#" },
  ],
  commands: [
    { group: "Pages", label: "Home", href: "#" },
    { group: "Pages", label: "Writing", href: "#" },
    { group: "Pages", label: "Projects", href: "#" },
    { group: "Pages", label: "About", href: "#" },
    { group: "Pages", label: "Resume", href: "#" },
    {
      group: "Writing",
      label: "Every animation needs an exit",
      hint: "Essay",
      href: "#",
    },
    {
      group: "Writing",
      label: "The quiet cost of a loading spinner",
      hint: "Essay",
      href: "#",
    },
    {
      group: "Writing",
      label: "Line length is a design decision",
      hint: "Essay",
      href: "#",
    },
    {
      group: "Projects",
      label: "Modulo",
      hint: "Responsive grid generator",
      href: "#",
    },
    {
      group: "Projects",
      label: "Recoil",
      hint: "Spring motion tuner",
      href: "#",
    },
    {
      group: "Projects",
      label: "Hush",
      hint: "Distraction-free notes",
      href: "#",
    },
  ],
  email: person8.email,
};

const Kbd = ({ children }: { children: React.ReactNode }) => (
  <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] border bg-card px-1 font-sans text-[11px] font-medium text-muted-foreground shadow-[0_1px_0_0_var(--border)]">
    {children}
  </kbd>
);

const CommandMenu = ({
  open,
  onOpenChange,
  items,
  email,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  email: string;
}) => {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const listRef = useRef<React.ComponentRef<"div">>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all: CommandItem[] = [
      ...items,
      { group: "Actions", label: "Copy email address", hint: email, href: "" },
    ];
    if (!q) return all;
    return all.filter((item) =>
      `${item.label} ${item.hint ?? ""}`.toLowerCase().includes(q),
    );
  }, [items, query, email]);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) {
      setQuery("");
      setActive(0);
      setCopied(false);
    }
  }

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (item: CommandItem) => {
    if (!item.href) {
      navigator.clipboard?.writeText(email);
      setCopied(true);
      window.setTimeout(() => onOpenChange(false), 650);
      return;
    }
    onOpenChange(false);
    window.location.href = item.href;
  };

  const groups = [...new Set(results.map((item) => item.group))];
  let index = -1;

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-black/10 backdrop-blur-[2px] dark:bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the site"
            className="absolute top-[14vh] left-1/2 w-[calc(100%-2rem)] max-w-[34rem] -translate-x-1/2 overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-[0_24px_60px_-20px_oklch(0_0_0/0.25),0_2px_6px_-2px_oklch(0_0_0/0.06)]"
            initial={
              reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2.5 border-b px-4">
              <Search className="size-4 shrink-0 text-muted-foreground/70" />
              <input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setActive((value) =>
                      Math.min(value + 1, results.length - 1),
                    );
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setActive((value) => Math.max(value - 1, 0));
                  } else if (event.key === "Enter" && results[active]) {
                    event.preventDefault();
                    run(results[active]);
                  } else if (event.key === "Escape") {
                    onOpenChange(false);
                  }
                }}
                placeholder="Search articles, projects and pages…"
                aria-label="Search"
                role="combobox"
                aria-expanded
                aria-controls="navbar37-results"
                aria-activedescendant={
                  results[active] ? `navbar37-item-${active}` : undefined
                }
                className="h-12 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground/70"
              />
              <Kbd>esc</Kbd>
            </div>

            <div
              ref={listRef}
              id="navbar37-results"
              role="listbox"
              className="max-h-[min(22rem,55vh)] overflow-y-auto p-1.5"
            >
              {groups.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                  Nothing matches “{query}”.
                </p>
              ) : (
                groups.map((group) => (
                  <div key={group} className="pb-1">
                    <p className="px-2.5 pt-2.5 pb-1.5 text-xs font-medium text-muted-foreground/70">
                      {group}
                    </p>
                    {results
                      .filter((item) => item.group === group)
                      .map((item) => {
                        index += 1;
                        const i = index;
                        const selected = i === active;
                        const isCopy = !item.href;
                        return (
                          <div
                            key={`${item.group}-${item.label}`}
                            id={`navbar37-item-${i}`}
                            data-index={i}
                            role="option"
                            aria-selected={selected}
                            onMouseMove={() => setActive(i)}
                            onClick={() => run(item)}
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors",
                              selected
                                ? "bg-accent text-foreground"
                                : "text-muted-foreground",
                            )}
                          >
                            {isCopy ? (
                              <Mail className="size-4 shrink-0" />
                            ) : (
                              <span
                                aria-hidden
                                className="size-1.5 shrink-0 rounded-full bg-current opacity-50"
                              />
                            )}
                            <span className="min-w-0 flex-1 truncate">
                              {isCopy && copied ? "Copied" : item.label}
                            </span>
                            {item.hint ? (
                              <span className="truncate text-xs text-muted-foreground/70 max-sm:hidden">
                                {item.hint}
                              </span>
                            ) : null}
                            {selected ? (
                              <CornerDownLeft className="size-3.5 shrink-0 text-muted-foreground/70" />
                            ) : null}
                          </div>
                        );
                      })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
};

const Navbar37 = (props: Props) => {
  const { name, nameHref, links, commands, email, activeHref, className } = {
    ...defaultProps,
    ...props,
  };
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: {
      key: string;
      metaKey: boolean;
      ctrlKey: boolean;
      preventDefault: () => void;
    }) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setSearchOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={cn("relative z-40 bg-background", className)}>
      <div className="mx-auto flex h-16 w-full max-w-[43rem] items-center justify-between gap-6 px-6 sm:h-20">
        <a
          href={nameHref}
          className="text-[15px] font-medium tracking-[-0.005em] text-foreground"
        >
          {name}
        </a>

        <nav aria-label="Main" className="flex items-center gap-1">
          <ul className="flex items-center max-sm:hidden">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={activeHref === link.href ? "page" : undefined}
                  className={cn(
                    "rounded-md px-2.5 py-1.5 text-sm transition-colors",
                    activeHref === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="ml-1 flex h-8 items-center gap-0.5 rounded-lg px-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
            <span className="sr-only">Search</span>
          </button>

          <button
            type="button"
            className="-mr-1.5 grid size-8 place-items-center rounded-lg text-muted-foreground hover:text-foreground sm:hidden"
            aria-expanded={open}
            aria-controls="navbar37-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-2.5 w-4" aria-hidden>
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300",
                  open && "translate-y-[5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300",
                  open && "-translate-y-[4px] -rotate-45",
                )}
              />
            </span>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </nav>
      </div>

      <div
        id="navbar37-menu"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out sm:hidden",
          open
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0",
        )}
        inert={!open}
      >
        <div className="overflow-hidden">
          <ul className="mx-auto w-full max-w-[43rem] px-6 pb-6">
            {links.map((link, i) => (
              <li key={link.label} className="border-b last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block py-3 text-[15px] transition-[color,transform] duration-300",
                    activeHref === link.href
                      ? "text-foreground"
                      : "text-muted-foreground",
                    open ? "translate-y-0" : "-translate-y-1",
                  )}
                  style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CommandMenu
        open={searchOpen}
        onOpenChange={setSearchOpen}
        items={commands}
        email={email}
      />
    </header>
  );
};

export { Navbar37 };
