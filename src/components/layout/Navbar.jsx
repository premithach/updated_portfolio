import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, SunMoon, X } from "lucide-react";
import { RESUME_FILENAME, RESUME_HREF } from "../../constants/site";
import { useActiveSection } from "../../hooks/useActiveSection";

const navItems = [
  { label: "Projects", href: "#work", sectionId: "work" },
  { label: "Experience", href: "#experience", sectionId: "experience" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Skills", href: "#skills", sectionId: "skills" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

const trackedSections = navItems.map(({ sectionId }) => sectionId);

function navLinkClass(isActive) {
  return `inline-flex min-h-10 items-center whitespace-nowrap text-base underline-offset-[7px] transition-colors duration-200 ${
    isActive
      ? "font-medium text-signal underline decoration-2"
      : "text-subtle-copy hover:text-signal"
  }`;
}

function ThemeSelect() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "system");

  function changeTheme(event) {
    const nextTheme = event.target.value;
    setTheme(nextTheme);

    if (nextTheme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = nextTheme;
    }

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The current page can still use the selected theme.
    }
  }

  return (
    <div className="relative">
      <SunMoon size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-signal" aria-hidden="true" />
      <select
        aria-label="Color theme"
        value={theme}
        onChange={changeTheme}
        className="min-h-11 cursor-pointer rounded-lg border border-line-strong bg-panel py-2 pr-2 pl-8 text-sm font-medium text-heading hover:border-signal"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const menuButton = useRef(null);
  const activeSection = useActiveSection(trackedSections);

  const currentItem = (item) =>
    item.sectionId === activeSection ? "location" : undefined;

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header
      className="fixed left-0 top-0 z-50 w-full border-b border-line/80 bg-page/90 px-4 py-3 backdrop-blur-md sm:px-8"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-1 py-1 sm:px-0">
        {/* Logo */}
        <a
          href="/"
          onClick={closeMenu}
          className="font-display text-lg font-bold tracking-[-0.04em] text-heading"
        >
          Premitha<span className="text-signal">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={navLinkClass(Boolean(currentItem(item)))}
              aria-current={currentItem(item)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeSelect />

          {/* Desktop Resume */}
          <a
            href={RESUME_HREF}
            download={RESUME_FILENAME}
            target="_blank"
            rel="noreferrer"
            className="group hidden items-center min-h-11 gap-1.5 rounded-lg border border-line-strong px-4 py-2 text-base font-medium text-detail-copy transition-all duration-200 hover:border-signal hover:bg-action-fill hover:text-action-ink lg:flex"
          >
            Resume
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          {/* Mobile Menu Button */}
          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            className="flex size-11 items-center justify-center rounded-lg border border-line text-subtle-copy transition-colors hover:bg-well hover:text-heading lg:hidden"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-xl border border-line bg-page p-2 shadow-xl lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className={`block rounded-lg px-4 py-3 text-base transition-colors hover:bg-well hover:text-heading ${
                  currentItem(item)
                    ? "bg-well font-medium text-signal underline decoration-2"
                    : "text-subtle-copy"
                }`}
                aria-current={currentItem(item)}
              >
                {item.label}
              </a>
            ))}

            <a
              href={RESUME_HREF}
              download={RESUME_FILENAME}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="mt-1 flex items-center justify-between rounded-lg bg-action-fill px-4 py-3 text-base font-semibold text-action-ink"
            >
              Resume
              <ArrowUpRight size={16} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
