export type CourseCategory = 'Development' | 'Design' | 'AI' | 'Business' | 'Marketing';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export type ClassType = 'Self-Paced Video' | 'Live Interactive Class';

export interface LessonResource {
  id: string;
  title: string;
  fileType: string;
  size: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  durationMinutes: number;
  isFreePreview?: boolean;
  summary: string;
  keyTakeaways: string[];
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
  resources: LessonResource[];
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Instructor {
  name: string;
  title: string;
  company: string;
  bio: string;
  initials: string;
  totalStudents: number;
  coursesCount: number;
  rating: number;
}

export interface CourseReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: CourseCategory;
  level: SkillLevel;
  classType: ClassType;
  liveSchedule?: string;
  price: number; // 0 for Free
  originalPrice?: number;
  includedInPro?: boolean;
  isBestClass?: boolean;
  badgeLabel?: 'Best Class' | 'Bestseller';
  rating: number;
  reviewCount: number;
  studentsCount: number;
  durationHours: number;
  durationLabel: string;
  lastUpdated: string;
  isNew?: boolean;
  isFeatured?: boolean;
  thumbnailUrl?: string;
  artworkVariant?: 'architecture-grid' | 'typography-matrix';
  instructor: Instructor;
  learningOutcomes: string[];
  modules: CourseModule[];
  reviews: CourseReview[];
}

export interface NoteEntry {
  id: string;
  lessonId: string;
  timestamp: string;
  content: string;
  createdAt: string;
}

export interface QAQuestion {
  id: string;
  lessonId: string;
  author: string;
  role: string;
  question: string;
  createdAt: string;
  replies: {
    id: string;
    author: string;
    isInstructor?: boolean;
    body: string;
    createdAt: string;
  }[];
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  isAuthenticated: boolean;
  isProMember: boolean;
}

export interface CheckoutTarget {
  type: 'course' | 'pro';
  courseId?: string;
  title: string;
  price: number;
  originalPrice?: number;
}
