import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  PlayCircle,
  Star,
  Clock,
  FileText,
  Award,
  Share2,
  ArrowRight,
  Lock,
  Video,
  Sparkles,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { CourseArtwork } from '../components/CourseArtwork';
import { useLearning } from '../context/LearningContext';

interface CourseDetailPageProps {
  courseId: string;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({ courseId }) => {
  const {
    navigate,
    hasCourseAccess,
    enrollInCourse,
    setActiveCourseId,
    setActiveLessonId,
    openCheckoutModal,
    showToast,
  } = useLearning();

  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
  const unlocked = hasCourseAccess(course.id);

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    course.modules.forEach((m, idx) => {
      initial[m.id] = idx === 0;
    });
    return initial;
  });

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const totalResources = course.modules.reduce(
    (acc, m) => acc + m.lessons.reduce((lAcc, l) => lAcc + l.resources.length, 0),
    0
  );

  const discountPct =
    course.originalPrice && course.originalPrice > course.price
      ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
      : 0;

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const allExpanded = course.modules.every((m) => expandedModules[m.id]);
  const toggleAllModules = () => {
    const nextVal = !allExpanded;
    const next: Record<string, boolean> = {};
    course.modules.forEach((m) => {
      next[m.id] = nextVal;
    });
    setExpandedModules(next);
  };

  const handleEnrollFreeOrResume = () => {
    if (!unlocked) {
      enrollInCourse(course.id);
    } else {
      setActiveCourseId(course.id);
    }
    navigate('/dashboard');
  };

  const handleBuyNow = () => {
    openCheckoutModal({
      type: 'course',
      courseId: course.id,
      title: course.title,
      price: course.price,
      originalPrice: course.originalPrice,
    });
  };

  const handleStartFreePreview = () => {
    const previewLesson =
      course.modules.flatMap((m) => m.lessons).find((l) => l.isFreePreview) ??
      course.modules[0]?.lessons[0];
    setActiveCourseId(course.id);
    if (previewLesson) {
      setActiveLessonId(previewLesson.id);
    }
    showToast('Launched free preview lesson');
    navigate('/dashboard');
  };

  const handleLaunchLesson = (lessonId: string, isFreePreview?: boolean) => {
    if (unlocked || course.price === 0 || isFreePreview) {
      if (course.price === 0 && !unlocked) {
        enrollInCourse(course.id);
      } else {
        setActiveCourseId(course.id);
      }
      setActiveLessonId(lessonId);
      navigate('/dashboard');
    } else {
      handleBuyNow();
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast('Course link copied to clipboard');
  };

  return (
    <main>
      {/* Dark Slate Course Header */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => navigate('/courses')}
                  className="hover:text-white"
                >
                  Catalog
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-indigo-300">{course.category}</span>
                <span aria-hidden="true">/</span>
                <span>{course.level}</span>
                {course.badgeLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-amber-400">{course.badgeLabel}</span>
                  </>
                )}
              </nav>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                {course.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {course.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white tabular-nums">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  {course.rating.toFixed(1)}
                  <span className="font-normal text-slate-400">
                    ({course.reviewCount.toLocaleString()} reviews)
                  </span>
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="tabular-nums">{course.studentsCount.toLocaleString()} enrolled</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>Updated {course.lastUpdated}</span>
              </div>

              {course.classType === 'Live Interactive Class' && course.liveSchedule && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-950/60 px-3.5 py-2 text-xs font-medium text-indigo-200">
                  <Video className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  <span>Live Interactive Class · {course.liveSchedule}</span>
                </div>
              )}

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  {course.instructor.initials}
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-white">
                    Taught by {course.instructor.name}
                  </div>
                  <div className="text-xs text-slate-400">
                    {course.instructor.title}, {course.instructor.company}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enrollment & Payment Card */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {/* What You'll Learn */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">What you’ll learn</h2>
              <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {course.learningOutcomes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expandable Syllabus Accordion */}
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Course syllabus</h2>
                  <p className="mt-1 text-sm text-slate-600 tabular-nums">
                    {course.modules.length} modules · {totalLessons} lessons · {course.durationLabel}{' '}
                    total runtime
                  </p>
                </div>
                <button
                  type="button"
                  onClick={toggleAllModules}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  {allExpanded ? 'Collapse all modules' : 'Expand all modules'}
                </button>
              </div>

              <div className="mt-5 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                {course.modules.map((mod) => {
                  const isOpen = Boolean(expandedModules[mod.id]);
                  const modMins = mod.lessons.reduce((sum, l) => sum + l.durationMinutes, 0);
                  return (
                    <div key={mod.id}>
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 bg-slate-50/60 px-6 py-4 text-left transition-colors hover:bg-slate-50"
                      >
                        <div>
                          <div className="text-base font-semibold text-slate-900">{mod.title}</div>
                          <div className="mt-0.5 text-xs text-slate-500">{mod.description}</div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="hidden text-xs text-slate-500 tabular-nums sm:inline">
                            {mod.lessons.length} lessons · {modMins}m
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 text-slate-500 transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <ul className="divide-y divide-slate-100 border-t border-slate-200 bg-white">
                          {mod.lessons.map((lesson) => (
                            <li key={lesson.id}>
                              <button
                                type="button"
                                onClick={() => handleLaunchLesson(lesson.id, lesson.isFreePreview)}
                                className="flex w-full items-center justify-between gap-4 px-6 py-3.5 text-left transition-colors hover:bg-indigo-50/50"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {lesson.isFreePreview || unlocked || course.price === 0 ? (
                                    <PlayCircle
                                      className="h-4 w-4 shrink-0 text-indigo-600"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Lock
                                      className="h-4 w-4 shrink-0 text-slate-400"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span className="truncate text-sm font-medium text-slate-800">
                                    {lesson.title}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 shrink-0">
                                  {lesson.isFreePreview && !unlocked && course.price > 0 && (
                                    <span className="text-xs font-semibold text-emerald-700">
                                      Free preview
                                    </span>
                                  )}
                                  <span className="font-mono text-xs tabular-nums text-slate-500">
                                    {lesson.duration}
                                  </span>
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Instructor Bio */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">Your instructor</h2>
              <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-900 text-lg font-bold text-white">
                  {course.instructor.initials}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{course.instructor.name}</h3>
                  <p className="text-sm font-medium text-indigo-600">
                    {course.instructor.title} · {course.instructor.company}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600 tabular-nums">
                    <span>{course.instructor.rating.toFixed(1)} Instructor Rating</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.instructor.totalStudents.toLocaleString()} Students</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.instructor.coursesCount} Courses</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {course.instructor.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Student Reviews */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Student reviews</h2>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 tabular-nums">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  {course.rating.toFixed(1)} overall ({course.reviewCount.toLocaleString()})
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {course.reviews.map((rev) => (
                  <div key={rev.id} className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{rev.author}</div>
                        <div className="text-xs text-slate-500">{rev.role}</div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 tabular-nums">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                        {rev.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{rev.comment}</p>
                    <div className="mt-3 text-xs text-slate-400">{rev.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Enrollment & Payment Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-video w-full border-b border-slate-100">
                <CourseArtwork course={course} className="h-full w-full" />
                {course.badgeLabel && (
                  <div className="absolute left-3 top-3 rounded-md bg-amber-400 px-2.5 py-1 text-xs font-bold text-slate-950">
                    {course.badgeLabel}
                  </div>
                )}
              </div>

              <div className="p-6">
                {/* Price Row */}
                <div className="flex items-baseline justify-between gap-2">
                  {course.price === 0 ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-emerald-700">Free</span>
                      <span className="text-xs font-medium text-slate-500">100% open access</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-slate-900 tabular-nums">
                        ${course.price}
                      </span>
                      {course.originalPrice && (
                        <span className="text-base text-slate-400 line-through tabular-nums">
                          ${course.originalPrice}
                        </span>
                      )}
                      {discountPct > 0 && (
                        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 tabular-nums">
                          {discountPct}% off
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Enrollment / Checkout Actions */}
                {unlocked ? (
                  <button
                    type="button"
                    onClick={handleEnrollFreeOrResume}
                    className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    <span>Resume Class in Player</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : course.price === 0 ? (
                  <button
                    type="button"
                    onClick={handleEnrollFreeOrResume}
                    className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    <span>Enroll for Free</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="mt-5 space-y-2.5">
                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
                    >
                      <span>Buy Now — ${course.price}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleStartFreePreview}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                    >
                      <PlayCircle className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                      <span>Start Free Preview</span>
                    </button>

                    {course.includedInPro && (
                      <button
                        type="button"
                        onClick={() =>
                          openCheckoutModal({
                            type: 'pro',
                            title: 'SkillForge Pro Membership',
                            price: 29,
                          })
                        }
                        className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-indigo-50 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Or unlock all courses with Pro ($29/mo)</span>
                      </button>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleShare}
                  className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share course link</span>
                </button>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h3 className="text-xs font-semibold text-slate-900">This class includes</h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="tabular-nums">{course.durationLabel} HD video &amp; labs</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="tabular-nums">
                        {totalResources} downloadable resources
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>Verified certificate of completion</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};
