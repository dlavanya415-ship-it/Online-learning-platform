import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { COURSES, INITIAL_QA_THREADS } from '../data/courses';
import {
  CheckoutTarget,
  ClassType,
  Course,
  CourseCategory,
  NoteEntry,
  QAQuestion,
  UserProfile,
} from '../types/learning';

export interface RouteState {
  path: string;
  page: 'landing' | 'courses' | 'course-detail' | 'dashboard';
  courseId?: string;
}

export type CatalogPriceFilter = 'all' | 'free' | 'paid' | 'pro';

interface LearningContextValue {
  route: RouteState;
  navigate: (to: string, hash?: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: CourseCategory | 'All';
  setSelectedCategory: (cat: CourseCategory | 'All') => void;
  catalogPriceFilter: CatalogPriceFilter;
  setCatalogPriceFilter: (f: CatalogPriceFilter) => void;
  catalogClassTypeFilter: ClassType | 'All';
  setCatalogClassTypeFilter: (t: ClassType | 'All') => void;
  user: UserProfile;
  isAuthModalOpen: boolean;
  authMode: 'login' | 'signup';
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  signInUser: (name: string, email: string) => void;
  signOutUser: () => void;
  checkoutTarget: CheckoutTarget | null;
  openCheckoutModal: (target: CheckoutTarget) => void;
  closeCheckoutModal: () => void;
  completeCheckout: (target: CheckoutTarget) => void;
  enrolledCourseIds: string[];
  enrollInCourse: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  hasCourseAccess: (courseId: string) => boolean;
  completedLessons: Record<string, boolean>;
  toggleLessonComplete: (lessonId: string) => void;
  setLessonComplete: (lessonId: string, complete: boolean) => void;
  activeCourseId: string;
  setActiveCourseId: (courseId: string) => void;
  activeLessonId: string;
  setActiveLessonId: (lessonId: string) => void;
  getCourseProgress: (courseId: string) => {
    completed: number;
    total: number;
    percentage: number;
  };
  notes: Record<string, NoteEntry[]>;
  addNote: (lessonId: string, timestamp: string, content: string) => void;
  deleteNote: (lessonId: string, noteId: string) => void;
  qaThreads: Record<string, QAQuestion[]>;
  addQuestion: (lessonId: string, question: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

function parseRoute(pathname: string): RouteState {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean === '/' || clean === '') {
    return { path: '/', page: 'landing' };
  }
  if (clean === '/courses') {
    return { path: '/courses', page: 'courses' };
  }
  if (clean === '/dashboard') {
    return { path: '/dashboard', page: 'dashboard' };
  }
  if (clean.startsWith('/course/')) {
    const id = clean.slice('/course/'.length);
    return { path: clean, page: 'course-detail', courseId: id };
  }
  return { path: '/', page: 'landing' };
}

const STORAGE_KEY = 'skillforge_learning_state_v2';

interface PersistedState {
  enrolledCourseIds: string[];
  completedLessons: Record<string, boolean>;
  activeCourseId: string;
  activeLessonId: string;
  notes: Record<string, NoteEntry[]>;
  qaThreads: Record<string, QAQuestion[]>;
  user: UserProfile;
}

const DEFAULT_PERSISTED: PersistedState = {
  enrolledCourseIds: [
    'fullstack-typescript-systems',
    'product-strategy-saas-economics',
    'editorial-typography-motion',
  ],
  completedLessons: {
    'fs-1-1': true,
    'fs-1-2': true,
    'et-1-1': true,
  },
  activeCourseId: 'fullstack-typescript-systems',
  activeLessonId: 'fs-1-3',
  notes: {
    'fs-1-3': [
      {
        id: 'note-seed-1',
        lessonId: 'fs-1-3',
        timestamp: '08:42',
        content:
          'Remember to validate transport DTOs at the edge before instantiating domain Result<T, E> objects.',
        createdAt: 'Yesterday',
      },
    ],
  },
  qaThreads: INITIAL_QA_THREADS,
  user: {
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    role: 'Product Engineer',
    isAuthenticated: false,
    isProMember: false,
  },
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed,
      qaThreads: { ...INITIAL_QA_THREADS, ...(parsed.qaThreads ?? {}) },
      user: { ...DEFAULT_PERSISTED.user, ...(parsed.user ?? {}) },
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>(() => parseRoute(window.location.pathname));
  const [persisted, setPersisted] = useState<PersistedState>(loadInitialState);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'All'>('All');
  const [catalogPriceFilter, setCatalogPriceFilter] = useState<CatalogPriceFilter>('all');
  const [catalogClassTypeFilter, setCatalogClassTypeFilter] = useState<ClassType | 'All'>('All');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [checkoutTarget, setCheckoutTarget] = useState<CheckoutTarget | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  }, []);

  const navigate = useCallback((to: string, hash?: string) => {
    const parsed = parseRoute(to);
    if (window.location.pathname !== parsed.path) {
      window.history.pushState({}, '', parsed.path);
    }
    setRoute(parsed);
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openAuthModal = useCallback((mode: 'login' | 'signup' = 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const signInUser = useCallback(
    (name: string, email: string) => {
      setPersisted((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          name: name.trim() || 'Alex Morgan',
          email: email.trim() || 'alex.morgan@example.com',
          role: 'Learner',
          isAuthenticated: true,
        },
      }));
      setIsAuthModalOpen(false);
      showToast(`Signed in as ${name.trim() || 'Alex Morgan'}`);
    },
    [showToast]
  );

  const signOutUser = useCallback(() => {
    setPersisted((prev) => ({
      ...prev,
      user: { ...prev.user, isAuthenticated: false },
    }));
    showToast('Signed out');
  }, [showToast]);

  const openCheckoutModal = useCallback((target: CheckoutTarget) => {
    setCheckoutTarget(target);
  }, []);

  const closeCheckoutModal = useCallback(() => {
    setCheckoutTarget(null);
  }, []);

  const enrollInCourse = useCallback(
    (courseId: string) => {
      const course = COURSES.find((c) => c.id === courseId);
      const firstLessonId = course?.modules[0]?.lessons[0]?.id;
      setPersisted((prev) => {
        const alreadyEnrolled = prev.enrolledCourseIds.includes(courseId);
        return {
          ...prev,
          enrolledCourseIds: alreadyEnrolled
            ? prev.enrolledCourseIds
            : [...prev.enrolledCourseIds, courseId],
          activeCourseId: courseId,
          activeLessonId: firstLessonId ?? prev.activeLessonId,
        };
      });
      if (course) {
        showToast(`Enrolled in ${course.title}`);
      }
    },
    [showToast]
  );

  const completeCheckout = useCallback(
    (target: CheckoutTarget) => {
      if (target.type === 'pro') {
        setPersisted((prev) => ({
          ...prev,
          user: { ...prev.user, isProMember: true, isAuthenticated: true },
        }));
        showToast('SkillForge Pro activated — unlimited access unlocked');
      } else if (target.courseId) {
        const course = COURSES.find((c) => c.id === target.courseId);
        const firstLessonId = course?.modules[0]?.lessons[0]?.id;
        setPersisted((prev) => ({
          ...prev,
          enrolledCourseIds: prev.enrolledCourseIds.includes(target.courseId!)
            ? prev.enrolledCourseIds
            : [...prev.enrolledCourseIds, target.courseId!],
          activeCourseId: target.courseId!,
          activeLessonId: firstLessonId ?? prev.activeLessonId,
        }));
        showToast(`Purchase confirmed! Enrolled in ${target.title}`);
      }
    },
    [showToast]
  );

  const isEnrolled = useCallback(
    (courseId: string) => persisted.enrolledCourseIds.includes(courseId),
    [persisted.enrolledCourseIds]
  );

  const hasCourseAccess = useCallback(
    (courseId: string) => {
      const course = COURSES.find((c) => c.id === courseId);
      if (!course) return false;
      return (
        persisted.enrolledCourseIds.includes(courseId) ||
        (persisted.user.isProMember && Boolean(course.includedInPro))
      );
    },
    [persisted.enrolledCourseIds, persisted.user.isProMember]
  );

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setPersisted((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: !prev.completedLessons[lessonId],
      },
    }));
  }, []);

  const setLessonComplete = useCallback((lessonId: string, complete: boolean) => {
    setPersisted((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: complete,
      },
    }));
  }, []);

  const setActiveCourseId = useCallback((courseId: string) => {
    const course = COURSES.find((c) => c.id === courseId);
    setPersisted((prev) => {
      const allLessons = course?.modules.flatMap((m) => m.lessons) ?? [];
      const firstIncomplete =
        allLessons.find((l) => !prev.completedLessons[l.id]) ?? allLessons[0];
      return {
        ...prev,
        activeCourseId: courseId,
        activeLessonId: firstIncomplete ? firstIncomplete.id : prev.activeLessonId,
      };
    });
  }, []);

  const setActiveLessonId = useCallback((lessonId: string) => {
    setPersisted((prev) => ({
      ...prev,
      activeLessonId: lessonId,
    }));
  }, []);

  const getCourseProgress = useCallback(
    (courseId: string) => {
      const course: Course | undefined = COURSES.find((c) => c.id === courseId);
      if (!course) return { completed: 0, total: 0, percentage: 0 };
      const allLessons = course.modules.flatMap((m) => m.lessons);
      const total = allLessons.length;
      if (total === 0) return { completed: 0, total: 0, percentage: 0 };
      const completed = allLessons.filter((l) => Boolean(persisted.completedLessons[l.id])).length;
      const percentage = Math.round((completed / total) * 100);
      return { completed, total, percentage };
    },
    [persisted.completedLessons]
  );

  const addNote = useCallback((lessonId: string, timestamp: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    const entry: NoteEntry = {
      id: `note-${Date.now()}`,
      lessonId,
      timestamp,
      content: trimmed,
      createdAt: 'Just now',
    };
    setPersisted((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [lessonId]: [entry, ...(prev.notes[lessonId] ?? [])],
      },
    }));
  }, []);

  const deleteNote = useCallback((lessonId: string, noteId: string) => {
    setPersisted((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [lessonId]: (prev.notes[lessonId] ?? []).filter((n) => n.id !== noteId),
      },
    }));
  }, []);

  const addQuestion = useCallback(
    (lessonId: string, question: string) => {
      const trimmed = question.trim();
      if (!trimmed) return;
      const newQ: QAQuestion = {
        id: `qa-${Date.now()}`,
        lessonId,
        author: persisted.user.name,
        role: persisted.user.role,
        question: trimmed,
        createdAt: 'Just now',
        replies: [],
      };
      setPersisted((prev) => ({
        ...prev,
        qaThreads: {
          ...prev.qaThreads,
          [lessonId]: [newQ, ...(prev.qaThreads[lessonId] ?? [])],
        },
      }));
      showToast('Question posted to course discussion');
    },
    [persisted.user.name, persisted.user.role, showToast]
  );

  return (
    <LearningContext.Provider
      value={{
        route,
        navigate,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        catalogPriceFilter,
        setCatalogPriceFilter,
        catalogClassTypeFilter,
        setCatalogClassTypeFilter,
        user: persisted.user,
        isAuthModalOpen,
        authMode,
        openAuthModal,
        closeAuthModal,
        signInUser,
        signOutUser,
        checkoutTarget,
        openCheckoutModal,
        closeCheckoutModal,
        completeCheckout,
        enrolledCourseIds: persisted.enrolledCourseIds,
        enrollInCourse,
        isEnrolled,
        hasCourseAccess,
        completedLessons: persisted.completedLessons,
        toggleLessonComplete,
        setLessonComplete,
        activeCourseId: persisted.activeCourseId,
        setActiveCourseId,
        activeLessonId: persisted.activeLessonId,
        setActiveLessonId,
        getCourseProgress,
        notes: persisted.notes,
        addNote,
        deleteNote,
        qaThreads: persisted.qaThreads,
        addQuestion,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}
