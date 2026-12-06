import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Menu, X, ArrowRight, User, Award } from 'lucide-react';
import { CATEGORIES } from '../data/courses';
import { useLearning } from '../context/LearningContext';

export const Navbar: React.FC = () => {
  const {
    route,
    navigate,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    setCatalogPriceFilter,
    setCatalogClassTypeFilter,
    user,
    openAuthModal,
    signOutUser,
    enrolledCourseIds,
  } = useLearning();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setSelectedCategory('All');
    setCatalogPriceFilter('all');
    setCatalogClassTypeFilter('All');
    navigate('/courses');
    setMobileMenuOpen(false);
  };

  const handleCategoryPick = (
    cat: 'Development' | 'Design' | 'AI' | 'Business' | 'Marketing' | 'All',
    priceFilter: 'all' | 'free' = 'all'
  ) => {
    setSelectedCategory(cat);
    setCatalogPriceFilter(priceFilter);
    setCatalogClassTypeFilter('All');
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/courses');
  };

  const handleLiveClassesClick = () => {
    setSelectedCategory('All');
    setCatalogPriceFilter('all');
    setCatalogClassTypeFilter('Live Interactive Class');
    setMobileMenuOpen(false);
    navigate('/courses');
  };

  const handlePricingClick = () => {
    setMobileMenuOpen(false);
    navigate('/', 'pricing');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left Zone: Wordmark + Explore Dropdown + Search */}
        <div className="flex items-center gap-5 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md px-1 -ml-1"
          >
            Skill<span className="text-indigo-600">Forge</span>
          </button>

          <div className="relative hidden md:block shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              <span>Explore Courses</span>
              <ChevronDown
                className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full mt-2 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <div className="px-3 py-2 text-xs font-semibold text-slate-500">
                  Browse by Discipline
                </div>
                <div className="space-y-0.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => handleCategoryPick(cat.name)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors hover:bg-slate-50"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{cat.name}</div>
                        <div className="text-xs text-slate-500">{cat.description}</div>
                      </div>
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        {cat.courseCount}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-1.5 space-y-1 border-t border-slate-100 pt-1.5">
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('All', 'free')}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
                  >
                    <span>100% Free Courses</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('All', 'all')}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
                  >
                    <span>Full Course Catalog</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSearchSubmit} className="relative hidden xl:block w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search TypeScript, Figma, AI..."
              aria-label="Search courses"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </form>
        </div>

        {/* Right Zone: Nav Links & Auth/Start Free */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={handleLiveClassesClick}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 py-1"
            >
              Live Classes
            </button>
            <button
              type="button"
              onClick={handlePricingClick}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 py-1"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 py-1 ${
                route.page === 'dashboard' ? 'text-indigo-600 font-semibold' : ''
              }`}
            >
              My Learning ({enrolledCourseIds.length})
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {user.isAuthenticated ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  {user.isProMember ? (
                    <Award className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  ) : (
                    <User className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  )}
                  <span>
                    {user.name.split(' ')[0]}
                    {user.isProMember ? ' · Pro' : ''}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={signOutUser}
                  className="h-10 px-2 text-sm font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="h-10 px-2.5 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-lg"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('signup')}
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                >
                  Start Free
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden hover:bg-slate-50"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search courses..."
              aria-label="Search courses"
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </form>

          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleCategoryPick('All')}
              className="flex h-11 w-full items-center justify-between rounded-lg px-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              <span>Explore Courses</span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>
            <button
              type="button"
              onClick={handleLiveClassesClick}
              className="flex h-11 w-full items-center justify-between rounded-lg px-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              <span>Live Classes</span>
            </button>
            <button
              type="button"
              onClick={handlePricingClick}
              className="flex h-11 w-full items-center justify-between rounded-lg px-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              <span>Pricing & Pro Plans</span>
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/dashboard');
                setMobileMenuOpen(false);
              }}
              className="flex h-11 w-full items-center justify-between rounded-lg px-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              <span>My Learning ({enrolledCourseIds.length})</span>
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            {user.isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  signOutUser();
                  setMobileMenuOpen(false);
                }}
                className="h-11 w-full rounded-lg border border-slate-200 text-sm font-semibold text-slate-700"
              >
                Log Out ({user.name})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('login');
                  }}
                  className="h-11 w-full rounded-lg border border-slate-200 text-sm font-semibold text-slate-700"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('signup');
                  }}
                  className="h-11 w-full rounded-lg bg-indigo-600 text-sm font-semibold text-white"
                >
                  Start Free
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
