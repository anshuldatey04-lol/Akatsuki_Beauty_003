import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  GraduationCap,
  LogIn,
  LogOut,
} from 'lucide-react';
import LoginModal, { clearSession, loadSession } from './LoginModal';

export default function Navbar({
  darkMode,
  onToggleDarkMode,
  onFocusSearch,
  activeNav,
  onSelectNav,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState(() => loadSession());
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 16) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 4) {
        setIsVisible(false);
        setMobileMenuOpen(false);
      } else if (currentScrollY < lastScrollY.current - 4) {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'events', label: 'Events' },
    { id: 'clubs', label: 'Clubs' },
  ];

  const handleNavClick = (id) => {
    onSelectNav(id);
    setMobileMenuOpen(false);
  };

  const handleCloseLogin = useCallback(() => setIsLoginOpen(false), []);

  const handleAuth = (session) => {
    setUser(session);
    setProfileMenuOpen(false);
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setProfileMenuOpen(false);
  };

  useEffect(() => {
    if (!profileMenuOpen) return;
    const handleOutsideClick = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setProfileMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [profileMenuOpen]);

  const displayName = user?.name || user?.collegeId || '';
  const initials = user?.name
    ? user.name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join('')
    : (user?.collegeId || '').slice(0, 2).toUpperCase();

  return (
    <>
    <header
      className={`sticky top-0 z-40 w-full bg-transparent transition-transform duration-300 ease-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            onSelectNav('events');
          }}
          aria-label="Campus Hub Home"
          className="flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          <img
            src="/logo.png"
            alt="Campus Hub"
            className="h-8 w-auto object-contain sm:h-10 dark:invert"
          />
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Search icon, Theme toggle, Avatar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Focus search"
            title="Search events"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-all hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-white cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const origin =
                e.clientX || e.clientY
                  ? { x: e.clientX, y: e.clientY }
                  : { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
              onToggleDarkMode(origin);
            }}
            aria-label="Toggle theme"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-all hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-white cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {user ? (
            <div ref={profileMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                aria-label="Account menu"
                aria-haspopup="menu"
                aria-expanded={profileMenuOpen}
                title={displayName}
                className="flex h-9 items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-1.5 text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white dark:bg-neutral-100 dark:text-neutral-900">
                  {initials}
                </span>
                <span className="hidden max-w-[110px] truncate pr-1.5 text-xs font-semibold sm:inline">
                  {displayName}
                </span>
              </button>

              {profileMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <div className="px-2.5 py-2">
                    <p className="truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {user.name || 'Student'}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                      {user.collegeId}
                    </p>
                  </div>
                  <div className="my-1 h-px bg-neutral-200 dark:bg-neutral-800" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsLoginOpen(true)}
              aria-label="Login or Sign Up"
              title="Login / Sign Up"
              className="flex h-9 items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-900 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-700 dark:border-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 cursor-pointer sm:px-3.5"
            >
              <LogIn className="h-4 w-4" />
              <span className="hidden sm:inline">Login / Sign Up</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 md:hidden dark:border-neutral-800 dark:text-neutral-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                      : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="mt-2 border-t border-neutral-200 pt-2 dark:border-neutral-800">
            {user ? (
              <div className="flex items-center justify-between gap-2 px-3 py-1.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {user.name || 'Student'}
                  </p>
                  <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                    {user.collegeId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Log out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsLoginOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                Login / Sign Up
              </button>
            )}
          </div>
        </div>
      )}
    </header>
    <LoginModal
      open={isLoginOpen}
      onClose={handleCloseLogin}
      onAuth={handleAuth}
    />
    </>
  );
}
