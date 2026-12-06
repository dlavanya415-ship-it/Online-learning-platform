import React from 'react';
import { Star, ArrowUpRight, Video } from 'lucide-react';
import { Course } from '../types/learning';
import { CourseArtwork } from './CourseArtwork';
import { useLearning } from '../context/LearningContext';

interface CourseCardProps {
  course: Course;
  showRibbon?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, showRibbon = true }) => {
  const { navigate, hasCourseAccess } = useLearning();
  const unlocked = hasCourseAccess(course.id);

  return (
    <article
      onClick={() => navigate(`/course/${course.id}`)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-within:ring-2 focus-within:ring-indigo-600"
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-100">
        <CourseArtwork course={course} className="h-full w-full" />

        {showRibbon && course.badgeLabel && (
          <div className="absolute left-3 top-3 rounded-md bg-amber-400 px-2.5 py-1 text-xs font-bold text-slate-950 shadow-sm">
            {course.badgeLabel}
          </div>
        )}

        {course.price === 0 && (
          <div className="absolute right-3 top-3 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
            Free
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
          <span className="text-indigo-600">{course.category}</span>
          <span aria-hidden="true">·</span>
          <span>{course.level}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{course.durationLabel}</span>
          {course.classType === 'Live Interactive Class' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-indigo-700">
                <Video className="h-3 w-3" aria-hidden="true" />
                Live Class
              </span>
            </>
          )}
        </div>

        <h3 className="mt-2.5 text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-indigo-600 [text-wrap:balance]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/course/${course.id}`);
            }}
            className="text-left focus:outline-none"
          >
            {course.title}
          </button>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {course.subtitle}
        </p>

        {/* Instructor Avatar + Name */}
        <div className="mt-4 flex items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
            {course.instructor.initials}
          </div>
          <div className="min-w-0 truncate text-xs font-medium text-slate-700">
            {course.instructor.name} ·{' '}
            <span className="font-normal text-slate-500">{course.instructor.company}</span>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-slate-100 pt-3.5">
            <div className="flex items-center gap-2.5 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-900 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {course.rating.toFixed(1)}
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="tabular-nums text-slate-500">
                {course.studentsCount.toLocaleString()} students
              </span>
            </div>

            <div className="flex items-center gap-2">
              {unlocked ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                  Enrolled
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              ) : course.price === 0 ? (
                <span className="text-sm font-bold text-emerald-700 whitespace-nowrap">
                  Free
                </span>
              ) : (
                <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                  {course.originalPrice && (
                    <span className="text-xs text-slate-400 line-through tabular-nums">
                      ${course.originalPrice}
                    </span>
                  )}
                  <span className="text-sm font-bold text-slate-900 tabular-nums">
                    ${course.price}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
