import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../../lib/data';
import { cn } from '../../lib/utils';

export function Navigation() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-[1000] bg-adora-red shadow-lg shadow-black/20">
      <div className="relative mx-auto max-w-[1140px]">
        <button
          type="button"
          className="absolute right-3 top-1/2 z-10 -translate-y-1/2 p-2 text-white md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul
          className={cn(
            'flex items-center justify-center md:flex',
            mobileOpen
              ? 'absolute left-0 top-full w-full flex-col bg-adora-red-dark shadow-xl md:relative md:shadow-none'
              : 'hidden md:flex',
          )}
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            const hasChildren = 'children' in item;

            return (
              <li
                key={item.label}
                className="relative w-full md:w-auto"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={cn(
                    'flex items-center justify-center gap-1 border-b border-white/10 px-7 py-3.5 text-sm font-bold text-white transition-colors md:border-b-0 md:border-r md:border-white/15',
                    active && 'bg-adora-red-dark',
                    'hover:bg-adora-red-dark',
                  )}
                  onClick={(e) => {
                    if (hasChildren && window.innerWidth <= 768) {
                      e.preventDefault();
                      setOpenDropdown(openDropdown === item.label ? null : item.label);
                    } else {
                      setMobileOpen(false);
                    }
                  }}
                >
                  {item.label}
                  {hasChildren && <ChevronDown size={10} className="mt-0.5" />}
                </Link>

                {hasChildren && (
                  <AnimatePresence>
                    {(openDropdown === item.label || (mobileOpen && openDropdown === item.label)) && (
                      <motion.ul
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="bg-adora-red-dark md:absolute md:left-0 md:top-full md:min-w-[200px] md:shadow-xl"
                      >
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              to={child.path}
                              className="block border-b border-white/10 px-5 py-2.5 text-sm text-white transition-all hover:bg-black/20 hover:pl-6"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
