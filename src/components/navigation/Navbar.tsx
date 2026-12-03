import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Database,
  GraduationCap,
  Languages,
  Menu,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function Navbar() {
  const { bookmarks, toggleLanguage, t, openDemoDataModal } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('navHome'), end: true },
    { to: '/find-scholarships', label: t('navFind') },
    { to: '/scholarships', label: t('navBrowse') },
    { to: '/saved', label: t('navSaved'), badge: bookmarks.length },
    { to: '/faq', label: t('navFaq') },
    { to: '/about', label: t('navAbout') },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0A2540] to-[#1E40AF] text-white shadow-sm sm:h-11 sm:w-11">
            <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-extrabold tracking-tight text-[#0A2540] sm:text-lg">
              {t('brandTitle')}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {t('brandSubtitle')}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 xl:flex xl:gap-1" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap xl:px-3 xl:text-sm ${
                  isActive
                    ? 'bg-blue-50 font-semibold text-[#1E40AF]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0A2540]'
                }`
              }
            >
              <span>{item.label}</span>
              {typeof item.badge === 'number' && (
                <span
                  className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                    item.badge > 0
                      ? 'bg-[#0D9488] text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Saved quick link on mobile/tablet */}
          <Link
            to="/saved"
            aria-label={t('navSaved')}
            className="relative inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-50 xl:hidden"
          >
            <Bookmark className="h-4 w-4 text-[#1E40AF]" />
            {bookmarks.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0D9488] px-1 text-[10px] font-bold text-white">
                {bookmarks.length}
              </span>
            )}
          </Link>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0A2540] shadow-xs transition-all hover:border-blue-300 hover:bg-blue-50/50 hover:text-[#1E40AF] sm:px-3 sm:text-sm"
            title="Switch between English and Telugu"
          >
            <Languages className="h-4 w-4 text-[#0D9488]" />
            <span>{t('langSwitchLabel')}</span>
          </button>

          {/* Demo Data Button */}
          <button
            type="button"
            onClick={openDemoDataModal}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 sm:inline-flex"
            title="Inspect prototype dataset"
          >
            <Database className="h-3.5 w-3.5 text-slate-500" />
            <span>{t('navDemo')}</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-100 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200 bg-white xl:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 font-semibold text-[#1E40AF]'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-2 py-0.5 text-xs font-bold ${
                        item.badge > 0
                          ? 'bg-[#0D9488] text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openDemoDataModal();
                }}
                className="mt-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 sm:hidden"
              >
                <Database className="h-4 w-4 text-slate-500" />
                <span>{t('navDemo')}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

