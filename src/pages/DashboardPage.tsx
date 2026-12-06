import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  MessageSquare,
  Bookmark,
  BookOpen,
  Code2,
  Trash2,
  Plus,
  Send,
  Award,
  Video,
  X,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { CourseArtwork } from '../components/CourseArtwork';
import { useLearning } from '../context/LearningContext';

type PlayerTab = 'overview' | 'resources' | 'notes' | 'qa';

function formatSeconds(totalSecs: number): string {
  const mins = Math.floor(totalSecs / 60);
  const secs = Math.floor(totalSecs % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const DashboardPage: React.FC = () => {
  const {
    navigate,
    enrolledCourseIds,
    hasCourseAccess,
    activeCourseId,
    setActiveCourseId,
    activeLessonId,
    setActiveLessonId,
    completedLessons,
    toggleLessonComplete,
    getCourseProgress,
    notes,
    addNote,
    deleteNote,
    qaThreads,
    addQuestion,
    showToast,
    user,
  } = useLearning();

  const accessibleCourses = useMemo(
    () =>
      COURSES.filter(
        (c) => enrolledCourseIds.includes(c.id) || hasCourseAccess(c.id)
      ),
    [enrolledCourseIds, hasCourseAccess]
  );

  const activeCourse =
    accessibleCourses.find((c) => c.id === activeCourseId) ??
    COURSES.find((c) => c.id === activeCourseId) ??
    COURSES[0];

  const earnedCertificates = useMemo(
    () =>
      accessibleCourses.filter((c) => getCourseProgress(c.id).percentage === 100),
    [accessibleCourses, getCourseProgress]
  );

  const flatLessons = useMemo(
    () =>
      activeCourse.modules.flatMap((m) =>
        m.lessons.map((l) => ({ ...l, moduleTitle: m.title, moduleId: m.id }))
      ),
    [activeCourse]
  );

  const currentLessonIndex = Math.max(
    0,
    flatLessons.findIndex((l) => l.id === activeLessonId)
  );
  const currentLesson = flatLessons[currentLessonIndex] ?? flatLessons[0];

  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<PlayerTab>('overview');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [showCodeOverlay, setShowCodeOverlay] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(142);
  const [noteInput, setNoteInput] = useState('');
  const [qaInput, setQaInput] = useState('');
  const [certificatePreviewCourseId, setCertificatePreviewCourseId] = useState<string | null>(null);

  const totalDurationSeconds = Math.max(60, (currentLesson?.durationMinutes ?? 15) * 60);

  useEffect(() => {
    if (currentLesson?.moduleId) {
      setOpenModules((prev) => ({ ...prev, [currentLesson.moduleId]: true }));
    }
    setElapsedSeconds(0);
    setIsPlaying(false);
    setShowCodeOverlay(false);
  }, [currentLesson?.id, currentLesson?.moduleId]);

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = Math.round(1000 / playbackSpeed);
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= totalDurationSeconds) {
          setIsPlaying(false);
          return totalDurationSeconds;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isPlaying, playbackSpeed, totalDurationSeconds]);

  const activeCourseProgress = getCourseProgress(activeCourse.id);
  const isCurrentLessonComplete = Boolean(completedLessons[currentLesson.id]);

  const handleToggleModule = (modId: string) => {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const handlePrevLesson = () => {
    if (currentLessonIndex > 0) {
      setActiveLessonId(flatLessons[currentLessonIndex - 1].id);
    }
  };

  const handleNextLesson = () => {
    if (currentLessonIndex < flatLessons.length - 1) {
      setActiveLessonId(flatLessons[currentLessonIndex + 1].id);
    }
  };

  const handleToggleComplete = () => {
    const nextState = !isCurrentLessonComplete;
    toggleLessonComplete(currentLesson.id);
    if (nextState) {
      showToast(`Completed: ${currentLesson.title}`);
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addNote(currentLesson.id, formatSeconds(elapsedSeconds), noteInput);
    setNoteInput('');
    showToast('Timestamped note saved');
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaInput.trim()) return;
    addQuestion(currentLesson.id, qaInput);
    setQaInput('');
  };

  const handleDownloadResource = (title: string, fileType: string) => {
    const content = `SkillForge Course Resource\nCourse: ${activeCourse.title}\nLesson: ${currentLesson.title}\nResource: ${title} (${fileType})\n\nPrepared for ${user.name}.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${title}`);
  };

  const lessonNotes = notes[currentLesson.id] ?? [];
  const lessonQA = qaThreads[currentLesson.id] ?? [];
  const certificateCourse = COURSES.find((c) => c.id === certificatePreviewCourseId);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* My Learning Section */}
      <section aria-labelledby="my-learning-heading" className="mb-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <h1
                id="my-learning-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                My Learning
              </h1>
              {user.isProMember && (
                <span className="rounded-md bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
                  Pro Member
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Welcome back, {user.name}. Track free &amp; paid classes, certificates, and live
              sessions below.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/courses')}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            Browse More Courses
          </button>
        </div>

        {/* Enrolled Courses Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {accessibleCourses.map((course) => {
            const prog = getCourseProgress(course.id);
            const isSelected = course.id === activeCourse.id;
            return (
              <div
                key={course.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-4 transition-all ${
                  isSelected
                    ? 'border-indigo-600 ring-1 ring-indigo-600/20 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-100">
                    <CourseArtwork course={course} className="h-full w-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium">
                      <span className="text-indigo-600">{course.category}</span>
                      <span
                        className={
                          course.price === 0 ? 'font-semibold text-emerald-700' : 'text-slate-500'
                        }
                      >
                        {course.price === 0 ? 'Free' : 'Purchased'}
                      </span>
                    </div>
                    <h2 className="mt-0.5 line-clamp-2 text-sm font-semibold text-slate-900">
                      {course.title}
                    </h2>
                    <div className="mt-1 text-xs text-slate-500">{course.instructor.name}</div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                    <span>
                      {prog.completed} of {prog.total} lessons
                    </span>
                    <span className="font-semibold text-emerald-700">{prog.percentage}%</span>
                  </div>
                  <div
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-valuenow={prog.percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${prog.percentage}%` }}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCourseId(course.id)}
                      className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isSelected ? 'Active in Player' : 'Resume Class'}</span>
                    </button>
                    {prog.percentage === 100 ? (
                      <button
                        type="button"
                        onClick={() => setCertificatePreviewCourseId(course.id)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg bg-amber-100 px-3 text-xs font-semibold text-amber-900 hover:bg-amber-200"
                      >
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Certificate</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigate(`/course/${course.id}`)}
                        className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Syllabus
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Earned Certificates Strip */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-amber-500" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Earned Certificates ({earnedCertificates.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Complete 100% of lessons in any course to unlock your shareable credential.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {earnedCertificates.length === 0 ? (
                <span className="text-xs text-slate-500">
                  Finish any active course to earn your first certificate.
                </span>
              ) : (
                earnedCertificates.map((certCourse) => (
                  <button
                    key={certCourse.id}
                    type="button"
                    onClick={() => setCertificatePreviewCourseId(certCourse.id)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                  >
                    <Award className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                    <span>View: {certCourse.title}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Class View */}
      <section aria-label="Course Player" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-white shadow-md">
            <div className="relative aspect-video w-full bg-slate-900">
              {showCodeOverlay && currentLesson.codeSnippet ? (
                <div className="flex h-full flex-col justify-between bg-slate-950 p-6 font-mono text-xs sm:text-sm">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-slate-300">{currentLesson.codeSnippet.filename}</span>
                    <button
                      type="button"
                      onClick={() => setShowCodeOverlay(false)}
                      className="rounded-md bg-slate-800 px-2.5 py-1 font-sans text-xs font-medium text-slate-200 hover:bg-slate-700"
                    >
                      Back to Video
                    </button>
                  </div>
                  <pre className="my-auto overflow-x-auto whitespace-pre-wrap leading-relaxed text-indigo-200">
                    {currentLesson.codeSnippet.code}
                  </pre>
                  <div className="border-t border-slate-800 pt-2.5 font-sans text-xs text-slate-400">
                    Interactive lesson code reference · {currentLesson.codeSnippet.language}
                  </div>
                </div>
              ) : (
                <>
                  <CourseArtwork course={activeCourse} className="h-full w-full opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/40" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:p-5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 truncate text-xs font-medium text-slate-300">
                        {activeCourse.classType === 'Live Interactive Class' && (
                          <span className="inline-flex items-center gap-1 rounded bg-indigo-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                            <Video className="h-3 w-3" aria-hidden="true" />
                            Live Stream
                          </span>
                        )}
                        <span className="truncate">{currentLesson.moduleTitle}</span>
                      </div>
                      <div className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                        {currentLesson.title}
                      </div>
                    </div>
                    {currentLesson.codeSnippet && (
                      <button
                        type="button"
                        onClick={() => setShowCodeOverlay(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/15 hover:bg-slate-800 shrink-0"
                      >
                        <Code2 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                        <span>View Lesson Code</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause lesson' : 'Play lesson'}
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-indigo-500"
                  >
                    {isPlaying ? (
                      <Pause className="h-7 w-7" />
                    ) : (
                      <Play className="ml-0.5 h-7 w-7" />
                    )}
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-slate-800 bg-slate-950 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {formatSeconds(elapsedSeconds)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={totalDurationSeconds}
                  value={elapsedSeconds}
                  onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                  aria-label="Lesson playback timeline"
                  className="h-1.5 flex-1 cursor-pointer accent-emerald-500"
                />
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {currentLesson.duration}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-indigo-300"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1">
                    {[1, 1.25, 1.5, 2].map((speed) => (
                      <button
                        key={speed}
                        type="button"
                        onClick={() => setPlaybackSpeed(speed)}
                        className={`rounded px-2 py-0.5 font-mono text-[11px] tabular-nums transition-colors ${
                          playbackSpeed === speed
                            ? 'bg-slate-800 text-emerald-400 font-semibold'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevLesson}
                    disabled={currentLessonIndex === 0}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-300 hover:bg-slate-900 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextLesson}
                    disabled={currentLessonIndex >= flatLessons.length - 1}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-300 hover:bg-slate-900 disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-500">
                {activeCourse.title} · Lesson {currentLessonIndex + 1} of {flatLessons.length}
              </div>
              <h2 className="mt-1 text-lg font-bold text-slate-900">{currentLesson.title}</h2>
            </div>

            <button
              type="button"
              onClick={handleToggleComplete}
              className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors whitespace-nowrap ${
                isCurrentLessonComplete
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{isCurrentLessonComplete ? 'Completed' : 'Mark Lesson Complete'}</span>
            </button>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div
              className="flex overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-2"
              role="tablist"
              aria-label="Lesson workspace tabs"
            >
              {(
                [
                  { id: 'overview', label: 'Overview', icon: BookOpen },
                  {
                    id: 'resources',
                    label: `Downloadable Resources (${currentLesson.resources.length})`,
                    icon: FileText,
                  },
                  { id: 'notes', label: `Notes (${lessonNotes.length})`, icon: Bookmark },
                  { id: 'qa', label: `Q&A Discussion (${lessonQA.length})`, icon: MessageSquare },
                ] as Array<{
                  id: PlayerTab;
                  label: string;
                  icon: React.ComponentType<{ className?: string }>;
                }>
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex h-12 items-center gap-2 border-b-2 px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-indigo-600 text-indigo-600 bg-white'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">About this lesson</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {currentLesson.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Key takeaways</h4>
                    <ul className="mt-3 space-y-2.5">
                      {currentLesson.keyTakeaways.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'resources' && (
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Files &amp; starter templates
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Download source files, architecture diagrams, and checklists for this lesson.
                  </p>
                  <ul className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200">
                    {currentLesson.resources.map((res) => (
                      <li
                        key={res.id}
                        className="flex items-center justify-between gap-4 px-4 py-3.5"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">
                            {res.title}
                          </div>
                          <div className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
                            {res.fileType} · {res.size}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownloadResource(res.title, res.fileType)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'notes' && (
                <div>
                  <form onSubmit={handleAddNote} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="lesson-note-input" className="text-sm font-semibold text-slate-900">
                        Add note at{' '}
                        <span className="font-mono text-indigo-600 tabular-nums">
                          {formatSeconds(elapsedSeconds)}
                        </span>
                      </label>
                    </div>
                    <textarea
                      id="lesson-note-input"
                      rows={3}
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder="Capture an insight, formula, or implementation reminder..."
                      className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save Note</span>
                      </button>
                    </div>
                  </form>

                  <div className="mt-6 space-y-3">
                    {lessonNotes.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No notes saved for this lesson yet.
                      </p>
                    ) : (
                      lessonNotes.map((note) => (
                        <div
                          key={note.id}
                          className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4"
                        >
                          <div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <span className="font-mono font-semibold text-indigo-600 tabular-nums">
                                {note.timestamp}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{note.createdAt}</span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                              {note.content}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteNote(currentLesson.id, note.id)}
                            aria-label="Delete note"
                            className="rounded p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'qa' && (
                <div>
                  <form onSubmit={handleAddQuestion} className="space-y-3">
                    <label htmlFor="lesson-qa-input" className="block text-sm font-semibold text-slate-900">
                      Ask the instructor &amp; cohort
                    </label>
                    <textarea
                      id="lesson-qa-input"
                      rows={3}
                      value={qaInput}
                      onChange={(e) => setQaInput(e.target.value)}
                      placeholder="Share a question about this lesson's architecture or code..."
                      className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Post Question</span>
                      </button>
                    </div>
                  </form>

                  <div className="mt-6 space-y-4">
                    {lessonQA.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No questions yet for this lesson. Be the first to start a discussion.
                      </p>
                    ) : (
                      lessonQA.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-lg border border-slate-200 bg-white p-4"
                        >
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span className="font-semibold text-slate-900">
                              {item.author} · <span className="font-normal text-slate-500">{item.role}</span>
                            </span>
                            <span>{item.createdAt}</span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-slate-800">
                            {item.question}
                          </p>

                          {item.replies.length > 0 && (
                            <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                              {item.replies.map((reply) => (
                                <div key={reply.id} className="rounded-lg bg-slate-50 p-3">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="font-semibold text-indigo-700">
                                      {reply.author} {reply.isInstructor ? '· Instructor' : ''}
                                    </span>
                                    <span className="text-slate-400">{reply.createdAt}</span>
                                  </div>
                                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                                    {reply.body}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Collapsible Module & Lesson Playlist */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">Course content</h2>
                <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                  {activeCourseProgress.percentage}% complete
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${activeCourseProgress.percentage}%` }}
                />
              </div>
              <div className="mt-2 text-xs text-slate-500 tabular-nums">
                {activeCourseProgress.completed} of {activeCourseProgress.total} lessons finished
              </div>
            </div>

            <div className="max-h-[640px] divide-y divide-slate-200 overflow-y-auto">
              {activeCourse.modules.map((mod) => {
                const isOpen = Boolean(openModules[mod.id]);
                const modCompleted = mod.lessons.filter((l) => completedLessons[l.id]).length;
                return (
                  <div key={mod.id}>
                    <button
                      type="button"
                      onClick={() => handleToggleModule(mod.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 bg-slate-50/70 px-5 py-3.5 text-left transition-colors hover:bg-slate-100/70"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-slate-900">
                          {mod.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                          {modCompleted}/{mod.lessons.length} completed
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <ul className="divide-y divide-slate-100 border-t border-slate-200">
                        {mod.lessons.map((lesson) => {
                          const isActive = lesson.id === currentLesson.id;
                          const done = Boolean(completedLessons[lesson.id]);
                          return (
                            <li
                              key={lesson.id}
                              className={`flex items-start gap-2.5 px-4 py-3 transition-colors ${
                                isActive ? 'bg-indigo-50/70' : 'hover:bg-slate-50'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => toggleLessonComplete(lesson.id)}
                                aria-label={
                                  done
                                    ? `Mark ${lesson.title} incomplete`
                                    : `Mark ${lesson.title} complete`
                                }
                                className="mt-0.5 shrink-0 text-slate-400 hover:text-emerald-600 focus:outline-none"
                              >
                                {done ? (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                ) : (
                                  <Circle className="h-4 w-4" />
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => setActiveLessonId(lesson.id)}
                                className="min-w-0 flex-1 text-left focus:outline-none"
                              >
                                <div
                                  className={`text-sm leading-snug ${
                                    isActive
                                      ? 'font-semibold text-indigo-700'
                                      : done
                                      ? 'text-slate-600'
                                      : 'font-medium text-slate-800'
                                  }`}
                                >
                                  {lesson.title}
                                </div>
                                <div className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                                  {lesson.duration}
                                </div>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </section>

      {/* Verified Certificate Preview Modal */}
      {certificateCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setCertificatePreviewCourseId(null)}
              aria-label="Close certificate"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="rounded-xl border-2 border-slate-200 bg-slate-50/70 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <Award className="h-6 w-6" />
              </div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-indigo-600">
                SkillForge Verified Certificate
              </div>
              <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                {user.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                has successfully completed all coursework and assessments for
              </p>
              <div className="mt-3 text-lg font-bold text-slate-900">
                {certificateCourse.title}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-t border-slate-200 pt-5 text-xs text-slate-500">
                <span>Instructor: {certificateCourse.instructor.name}</span>
                <span>Duration: {certificateCourse.durationLabel}</span>
                <span className="font-mono">ID: SF-{certificateCourse.id.slice(0, 6).toUpperCase()}-2026</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() =>
                  handleDownloadResource(
                    `Certificate-${certificateCourse.title}`,
                    'VERIFIED CREDENTIAL'
                  )
                }
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Credential</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
