import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/experience", "Experience"],
  ["/projects", "Projects"],
  ["/knowledge", "Knowledge"],
  ["/blog", "Blog"],
  ["/resume", "Resume"],
  ["/contact", "Contact"],
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition duration-300 ${
        scrolled
          ? "border-[var(--border)] bg-[rgba(10,10,18,0.82)] backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12" aria-label="Main navigation">
        <NavLink to="/" className="font-heading text-sm font-semibold tracking-tight text-[var(--heading)]">
          Sarveshwar <span className="text-[var(--accent)]">Singh</span>
        </NavLink>
        <div className="hidden items-center gap-5 lg:flex">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative py-2 text-xs transition ${
                  isActive ? "text-white" : "text-[var(--muted)] hover:text-[var(--heading)]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && <span className="absolute -bottom-1 left-0 h-px w-full bg-[var(--accent)]" />}
                </>
              )}
            </NavLink>
          ))}
        </div>
        <button
          className="inline-flex p-2 text-[var(--heading)] lg:hidden"
          onClick={() => setOpen(value => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-8 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-2xl font-heading ${isActive ? "text-[var(--accent)]" : "text-[var(--heading)]"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;