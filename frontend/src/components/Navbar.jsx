import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    if (href.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate("/" + href);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(href);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        data-testid="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-bone/80 backdrop-blur-xl border-b border-ink/10" : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link
            to="/"
            data-testid="nav-logo"
            className="font-display text-xl md:text-2xl font-extrabold tracking-tighter text-ink"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            DB<span className="text-cobalt">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                onClick={() => handleNav(l.href)}
                className="font-mono-label text-xs uppercase tracking-widest text-ink-secondary hover:text-ink transition-colors link-sweep"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => handleNav("#contact")}
              data-testid="nav-hire-btn"
              className="group inline-flex items-center gap-1.5 bg-ink text-bone px-5 py-2.5 rounded-full text-sm font-medium transition-transform hover:scale-[0.97]"
            >
              Hire Me
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            className="md:hidden text-ink"
            onClick={() => setOpen(true)}
            data-testid="nav-menu-open"
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bone md:hidden flex flex-col"
            data-testid="mobile-menu"
          >
            <div className="h-16 px-6 flex items-center justify-between border-b border-ink/10">
              <span className="font-display text-xl font-extrabold">DB<span className="text-cobalt">.</span></span>
              <button onClick={() => setOpen(false)} data-testid="nav-menu-close" aria-label="Close menu">
                <X size={26} />
              </button>
            </div>
            <div className="flex flex-col p-8 gap-6">
              {NAV_LINKS.map((l, i) => (
                <motion.button
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => handleNav(l.href)}
                  className="text-left font-display text-4xl font-extrabold tracking-tight"
                  data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                >
                  {l.label}
                </motion.button>
              ))}
              <button
                onClick={() => handleNav("#contact")}
                className="mt-4 bg-cobalt text-white px-6 py-4 rounded-full font-medium"
                data-testid="mobile-hire-btn"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
