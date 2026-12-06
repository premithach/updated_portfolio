import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
      ? "font-medium text-[#c9f66f] underline decoration-2"
      : "text-[#a9b8ac] hover:text-[#c9f66f]"
  }`;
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
      className="fixed left-0 top-0 z-50 w-full border-b border-[#354438]/80 bg-[#101612]/90 px-4 py-3 backdrop-blur-md sm:px-8"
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
          className="font-display text-lg font-bold tracking-[-0.04em] text-[#edf1e8]"
        >
          Premitha<span className="text-[#c9f66f]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-4 md:flex lg:gap-7">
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

        {/* Desktop Resume */}
        <a
          href={RESUME_HREF}
          download={RESUME_FILENAME}
          target="_blank"
          rel="noreferrer"
          className="group hidden items-center min-h-11 gap-1.5 rounded-lg border border-[#425244] px-4 py-2 text-base font-medium text-[#d8e0d5] transition-all duration-200 hover:border-[#c9f66f] hover:bg-[#c9f66f] hover:text-[#172009] md:flex"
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
          className="flex size-11 items-center justify-center rounded-lg border border-[#354438] text-[#a9b8ac] transition-colors hover:bg-[#172019] hover:text-[#edf1e8] md:hidden"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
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
            className="mx-auto mt-2 max-w-6xl rounded-xl border border-[#354438] bg-[#101612] p-2 shadow-xl md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className={`block rounded-lg px-4 py-3 text-base transition-colors hover:bg-[#172019] hover:text-[#edf1e8] ${
                  currentItem(item)
                    ? "bg-[#172019] font-medium text-[#c9f66f] underline decoration-2"
                    : "text-[#a9b8ac]"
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
              className="mt-1 flex items-center justify-between rounded-lg bg-[#c9f66f] px-4 py-3 text-base font-semibold text-[#172009]"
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
