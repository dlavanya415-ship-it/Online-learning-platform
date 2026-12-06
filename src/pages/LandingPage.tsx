import React, { useState } from 'react';
import {
  Play,
  Pause,
  CheckCircle2,
  ArrowRight,
  Code2,
  BookOpen,
  Award,
  Sparkles,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { CourseCard } from '../components/CourseCard';
import { useLearning } from '../context/LearningContext';

type ShowcaseTab = 'all' | 'free' | 'paid' | 'live';

const HERO_PREVIEW_CHAPTERS = [
  {
    id: 'ch-1',
    title: '01. Boundary Validation vs Domain Types',
    duration: '14:20',
    progress: 100,
    completed: true,
    snippet: `type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };`,
  },
  {
    id: 'ch-2',
    title: '02. The Transactional Outbox Pattern',
    duration: '19:50',
    progress: 64,
    completed: false,
    snippet: `await db.transaction(async (tx) => {\n  await tx.insert(orders).values(order);\n  await tx.insert(outbox).values({ event: 'order.created' });\n});`,
  },
  {
    id: 'ch-3',
    title: '03. Sliding Window Rate Limiters',
    duration: '16:40',
    progress: 0,
    completed: false,
    snippet: `const allowed = await redis.eval(SLIDING_WINDOW_LUA, [key], [now, windowMs]);`,
  },
];

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Marcus Vance',
    role: 'Senior Backend Engineer',
    company: 'Northstar Pay',
    outcome: 'Cut webhook duplicate incidents to zero in 3 weeks',
    quote:
      'The distributed systems and transactional outbox lessons directly solved a dual-write race condition we had been chasing for months.',
  },
  {
    id: 't2',
    name: 'Hannah Kim',
    role: 'Lead Product Designer',
    company: 'ClearDesk',
    outcome: '50% faster Figma-to-React handoff across 14 engineers',
    quote:
      'Soren breaks down semantic tokens and nested radius math with real engineering rigor. Our UI audit defects dropped immediately.',
  },
  {
    id: 't3',
    name: 'Devon Brooks',
    role: 'ML Platform Lead',
    company: 'FinStack',
    outcome: 'Shipped automated prompt eval CI across 18 workflows',
    quote:
      'Unlike surface-level AI tutorials, SkillForge focuses on hybrid retrieval, latency budgets, and regression harnesses that hold up in production.',
  },
];

export const LandingPage: React.FC = () => {
  const {
    navigate,
    setSelectedCategory,
    setCatalogPriceFilter,
    setCatalogClassTypeFilter,
    openAuthModal,
    openCheckoutModal,
    user,
  } = useLearning();

  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>('all');
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [previewTab, setPreviewTab] = useState<'video' | 'code'>('video');
  const [activeChapterIdx, setActiveChapterIdx] = useState(1);

  const activeChapter = HERO_PREVIEW_CHAPTERS[activeChapterIdx];

  const bestClasses = COURSES.filter((c) => c.isBestClass || c.rating >= 4.9).slice(0, 3);

  const showcaseCourses = COURSES.filter((course) => {
    if (showcaseTab === 'free') return course.price === 0;
    if (showcaseTab === 'paid') return course.price > 0;
    if (showcaseTab === 'live') return course.classType === 'Live Interactive Class';
    return true;
  }).slice(0, 6);

  const handleBrowseFree = () => {
    setSelectedCategory('All');
    setCatalogPriceFilter('free');
    setCatalogClassTypeFilter('All');
    navigate('/courses');
  };

  const handleExplorePro = () => {
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-indigo-600">
                Coding, Business & Creative Skills
              </p>
              <h1 className="mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
                Master in-demand craft through free and pro classes.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Start with 100% free foundational tracks or unlock live interactive workshops,
                mentor Q&amp;A, and verified certificates taught by industry practitioners.
              </p>

              {/* Dual CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleBrowseFree}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                  <span>Browse Free Courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleExplorePro}
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-indigo-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                >
                  Explore Pro Plans
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                <span>100% free starter tracks</span>
                <span aria-hidden="true">·</span>
                <span>Live interactive cohorts</span>
                <span aria-hidden="true">·</span>
                <span>Verified completion certificates</span>
              </div>
            </div>

            {/* Hero Right: Interactive Course Player Preview */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-slate-400">
                      Full-Stack TypeScript &amp; Distributed Systems
                    </div>
                    <div className="truncate text-sm font-semibold text-white">
                      {activeChapter.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-slate-900 p-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewTab('video')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        previewTab === 'video'
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Lesson</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('code')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        previewTab === 'code'
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Code</span>
                    </button>
                  </div>
                </div>

                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  {previewTab === 'video' ? (
                    <>
                      <img
                        src="/src/assets/images/course_fullstack_systems_1796569152530.jpg"
                        alt="Course Player Preview"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover opacity-85"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                      <button
                        type="button"
                        onClick={() => setPreviewPlaying((p) => !p)}
                        aria-label={previewPlaying ? 'Pause preview' : 'Play preview'}
                        className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-indigo-500"
                      >
                        {previewPlaying ? (
                          <Pause className="h-6 w-6" />
                        ) : (
                          <Play className="ml-0.5 h-6 w-6" />
                        )}
                      </button>
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <div className="mb-2 flex items-center justify-between text-xs text-slate-300 tabular-nums">
                          <span>{previewPlaying ? 'Playing preview · 1.25x' : 'Paused preview'}</span>
                          <span>{activeChapter.duration}</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-700/80">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                            style={{
                              width: `${activeChapter.progress || (previewPlaying ? 38 : 18)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full flex-col justify-between p-5 font-mono text-xs text-slate-200">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
                        <span>src/outbox/dispatch.ts</span>
                        <span className="text-emerald-400">TypeScript 5.8</span>
                      </div>
                      <pre className="my-auto overflow-x-auto whitespace-pre-wrap leading-relaxed text-indigo-200">
                        {activeChapter.snippet}
                      </pre>
                      <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px] text-slate-400">
                        <span>3 unit checks passing</span>
                        <button
                          type="button"
                          onClick={() => navigate('/dashboard')}
                          className="font-sans font-semibold text-emerald-400 hover:text-emerald-300"
                        >
                          Open in Full Player →
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="divide-y divide-slate-800/80 bg-slate-950 p-2">
                  {HERO_PREVIEW_CHAPTERS.map((ch, idx) => {
                    const isSelected = idx === activeChapterIdx;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterIdx(idx)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              ch.completed
                                ? 'text-emerald-400'
                                : isSelected
                                ? 'text-indigo-400'
                                : 'text-slate-600'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate text-xs font-medium">{ch.title}</span>
                        </div>
                        <span className="ml-3 shrink-0 font-mono text-[11px] tabular-nums text-slate-500">
                          {ch.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Trust Stats */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-200 pt-10 lg:grid-cols-4">
            <div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
                52,400+
              </div>
              <div className="mt-1 text-sm text-slate-600">Active learners worldwide</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
                4.9 / 5.0
              </div>
              <div className="mt-1 text-sm text-slate-600">Average Best Class rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-700 tabular-nums sm:text-3xl">
                94%
              </div>
              <div className="mt-1 text-sm text-slate-600">Learner completion rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
                180+
              </div>
              <div className="mt-1 text-sm text-slate-600">Partner teams &amp; studios</div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Classes (Top-Rated & Bestsellers) Section */}
      <section className="border-b border-slate-200 bg-amber-50/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-700">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Top-Rated &amp; Bestsellers</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Best Classes on SkillForge
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Highest-rated 4.9★ courses chosen by thousands of students—available both free and
                with Pro access.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setCatalogPriceFilter('all');
                setCatalogClassTypeFilter('All');
                navigate('/courses');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 whitespace-nowrap shrink-0"
            >
              <span>View all top-rated</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bestClasses.map((course) => (
              <CourseCard key={course.id} course={course} showRibbon />
            ))}
          </div>
        </div>
      </section>

      {/* Free vs. Paid Courses Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Explore Free &amp; Premium Courses
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Switch between 100% free tracks, full paid courses, and live interactive workshops.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setCatalogPriceFilter(
                showcaseTab === 'free' ? 'free' : showcaseTab === 'paid' ? 'paid' : 'all'
              );
              setCatalogClassTypeFilter(
                showcaseTab === 'live' ? 'Live Interactive Class' : 'All'
              );
              navigate('/courses');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 whitespace-nowrap shrink-0"
          >
            <span>Open full catalog ({COURSES.length})</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Tabbed Filter */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter courses by free, paid, or live format"
        >
          {(
            [
              { id: 'all', label: 'All Courses' },
              { id: 'free', label: '100% Free Courses' },
              { id: 'paid', label: 'Premium Courses' },
              { id: 'live', label: 'Live Classes' },
            ] as Array<{ id: ShowcaseTab; label: string }>
          ).map((tab) => {
            const active = showcaseTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setShowcaseTab(tab.id)}
                className={`h-10 rounded-lg px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? tab.id === 'free'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {showcaseCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Pricing & Membership Section (Free vs. Paid Plans) */}
      <section id="pricing" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Simple plans for every stage of your learning
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Start with free foundational classes or unlock unlimited Pro courses, live workshops,
              and verified certificates.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            {/* Free Plan */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-8">
              <div>
                <div className="text-sm font-semibold text-emerald-700">Free Plan</div>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-slate-900 tabular-nums">$0</span>
                  <span className="text-sm text-slate-500">/ month</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Ideal for exploring core topics and mastering foundational concepts at your own
                  pace.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Unlimited access to all 100% Free courses</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Community Q&amp;A forums and peer discussions</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Interactive quizzes and timestamped personal notes</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Free lesson previews on every premium class</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => (user.isAuthenticated ? handleBrowseFree() : openAuthModal('signup'))}
                className="mt-8 h-12 w-full rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
              >
                {user.isAuthenticated ? 'Browse Free Courses' : 'Start Free Account'}
              </button>
            </div>

            {/* Pro Plan */}
            <div className="relative flex flex-col justify-between rounded-2xl border-2 border-indigo-600 bg-white p-8 shadow-lg">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Pro Membership</span>
                  </span>
                  <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-slate-950">
                    Most Popular
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-slate-900 tabular-nums">$29</span>
                  <span className="text-sm text-slate-500">/ month · or buy courses individually</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Full access to every Best Class, live interactive workshops, downloadable code
                  templates, and verified certificates.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                    <span>Unlimited access to all Best Classes &amp; premium courses</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                    <span>Live interactive workshops with weekly instructor cohorts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                    <span>Downloadable starter repos, Figma kits &amp; financial models</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                    <span>1-on-1 mentor Q&amp;A priority responses &amp; verified certificates</span>
                  </li>
                </ul>
              </div>

              {user.isProMember ? (
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="mt-8 h-12 w-full rounded-lg bg-emerald-600 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  Pro Active · Open Dashboard
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openCheckoutModal({
                      type: 'pro',
                      title: 'SkillForge Pro Membership',
                      price: 29,
                    })
                  }
                  className="mt-8 h-12 w-full rounded-lg bg-indigo-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
                >
                  Upgrade to Pro — $29/mo
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Student Outcomes & Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Verified learner outcomes
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Real results from engineers, designers, and product leaders across partner teams.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 whitespace-nowrap"
          >
            Try the Student Dashboard →
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="text-xs font-semibold text-emerald-700">{item.outcome}</div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">“{item.quote}”</p>
              </div>
              <footer className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <div className="font-semibold text-slate-900">{item.name}</div>
                <div className="mt-0.5">
                  {item.role} · {item.company}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </main>
  );
};
