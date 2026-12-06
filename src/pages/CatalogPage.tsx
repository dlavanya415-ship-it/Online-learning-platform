import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, Search, X, RotateCcw } from 'lucide-react';
import { COURSES, CATEGORIES } from '../data/courses';
import { ClassType, CourseCategory, SkillLevel } from '../types/learning';
import { CourseCard } from '../components/CourseCard';
import { CatalogPriceFilter, useLearning } from '../context/LearningContext';

type SortOption = 'best' | 'popular' | 'newest' | 'price-asc';

const SKILL_LEVELS: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];

export const CatalogPage: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    catalogPriceFilter,
    setCatalogPriceFilter,
    catalogClassTypeFilter,
    setCatalogClassTypeFilter,
  } = useLearning();

  const [selectedLevels, setSelectedLevels] = useState<SkillLevel[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('best');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleLevel = (level: SkillLevel) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSelectedLevels([]);
    setCatalogPriceFilter('all');
    setCatalogClassTypeFilter('All');
    setMinRating(0);
    setSortBy('best');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    selectedLevels.length > 0 ||
    catalogPriceFilter !== 'all' ||
    catalogClassTypeFilter !== 'All' ||
    minRating > 0;

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = COURSES.filter((course) => {
      if (selectedCategory !== 'All' && course.category !== selectedCategory) return false;

      if (q) {
        const matchTitle = course.title.toLowerCase().includes(q);
        const matchSub = course.subtitle.toLowerCase().includes(q);
        const matchInst = course.instructor.name.toLowerCase().includes(q);
        const matchCat = course.category.toLowerCase().includes(q);
        if (!matchTitle && !matchSub && !matchInst && !matchCat) return false;
      }

      if (selectedLevels.length > 0 && !selectedLevels.includes(course.level)) return false;

      if (catalogPriceFilter === 'free' && course.price > 0) return false;
      if (catalogPriceFilter === 'paid' && course.price === 0) return false;
      if (catalogPriceFilter === 'pro' && !course.includedInPro) return false;

      if (catalogClassTypeFilter !== 'All' && course.classType !== catalogClassTypeFilter) {
        return false;
      }

      if (minRating > 0 && course.rating < minRating) return false;

      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'best':
          return (
            (b.isBestClass ? 1 : 0) - (a.isBestClass ? 1 : 0) ||
            b.rating - a.rating ||
            b.reviewCount - a.reviewCount
          );
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.studentsCount - a.studentsCount;
        case 'price-asc':
          return a.price - b.price || b.rating - a.rating;
        case 'popular':
        default:
          return b.studentsCount - a.studentsCount;
      }
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedLevels,
    catalogPriceFilter,
    catalogClassTypeFilter,
    minRating,
    sortBy,
  ]);

  const filterSidebarContent = (
    <div className="space-y-6">
      {/* Price Filter */}
      <div>
        <h3 className="text-xs font-semibold text-slate-900">Price</h3>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'all', label: 'All Prices' },
              { id: 'free', label: '100% Free' },
              { id: 'paid', label: 'Paid' },
              { id: 'pro', label: 'Pro Included' },
            ] as Array<{ id: CatalogPriceFilter; label: string }>
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCatalogPriceFilter(opt.id)}
              className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                catalogPriceFilter === opt.id
                  ? opt.id === 'free'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700 font-semibold'
                    : 'border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Class Type */}
      <div className="border-t border-slate-200 pt-5">
        <h3 className="text-xs font-semibold text-slate-900">Class Type</h3>
        <div className="mt-2.5 space-y-2">
          {(['All', 'Self-Paced Video', 'Live Interactive Class'] as Array<ClassType | 'All'>).map(
            (type) => (
              <label
                key={type}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="class-type"
                  checked={catalogClassTypeFilter === type}
                  onChange={() => setCatalogClassTypeFilter(type)}
                  className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-600"
                />
                <span>{type === 'All' ? 'All Class Formats' : type}</span>
              </label>
            )
          )}
        </div>
      </div>

      {/* Category */}
      <div className="border-t border-slate-200 pt-5">
        <h3 className="text-xs font-semibold text-slate-900">Category</h3>
        <div className="mt-2.5 space-y-1">
          {(['All', ...CATEGORIES.map((c) => c.name)] as Array<CourseCategory | 'All'>).map(
            (cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    active
                      ? 'bg-indigo-50 font-semibold text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Categories' : cat}</span>
                  <span className="text-xs tabular-nums text-slate-400">
                    {cat === 'All'
                      ? COURSES.length
                      : COURSES.filter((c) => c.category === cat).length}
                  </span>
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Skill Level */}
      <div className="border-t border-slate-200 pt-5">
        <h3 className="text-xs font-semibold text-slate-900">Skill Level</h3>
        <div className="mt-2.5 space-y-2">
          {SKILL_LEVELS.map((level) => (
            <label
              key={level}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 hover:text-slate-900"
            >
              <input
                type="checkbox"
                checked={selectedLevels.includes(level)}
                onChange={() => toggleLevel(level)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span>{level}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="border-t border-slate-200 pt-5">
        <h3 className="text-xs font-semibold text-slate-900">Minimum Rating</h3>
        <div className="mt-2.5 space-y-2">
          {[
            { value: 0, label: 'Any rating' },
            { value: 4.9, label: '4.9 stars (Best Classes)' },
            { value: 4.5, label: '4.5 stars & up' },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
            >
              <input
                type="radio"
                name="min-rating"
                checked={minRating === opt.value}
                onChange={() => setMinRating(opt.value)}
                className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span className="tabular-nums">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset all filters</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Course Catalog</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Filter free and paid classes across self-paced video tracks and live interactive cohorts.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, topic, or instructor..."
              aria-label="Filter catalog courses"
              className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-courses" className="text-xs font-medium text-slate-500 whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-courses"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
              >
                <option value="best">Best Classes (Highest Rated)</option>
                <option value="popular">Most Popular</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-5">
            {filterSidebarContent}
          </div>
        </aside>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <div className="relative z-10 flex h-full w-80 max-w-full flex-col overflow-y-auto bg-white p-6 shadow-xl">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="text-base font-semibold text-slate-900">Filter Courses</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filterSidebarContent}
            </div>
          </div>
        )}

        <div className="lg:col-span-9">
          <div className="mb-5 flex items-center justify-between text-sm text-slate-600">
            <span className="tabular-nums">
              Showing <strong className="font-semibold text-slate-900">{filteredCourses.length}</strong>{' '}
              {filteredCourses.length === 1 ? 'course' : 'courses'}
              {catalogClassTypeFilter !== 'All' ? ` · ${catalogClassTypeFilter}` : ''}
              {catalogPriceFilter === 'free' ? ' · Free' : ''}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredCourses.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
              <h3 className="text-lg font-semibold text-slate-900">No matching courses found</h3>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing one of your active filters or searching with broader keywords.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
