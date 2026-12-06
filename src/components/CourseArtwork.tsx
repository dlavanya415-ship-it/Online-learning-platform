import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Course } from '../types/learning';

interface CourseArtworkProps {
  course: Course;
  className?: string;
}

export const CourseArtwork: React.FC<CourseArtworkProps> = ({ course, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (course.thumbnailUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (course.artworkVariant === 'architecture-grid') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-slate-950 p-6 ${className}`}
        aria-label={course.title}
      >
        <svg viewBox="0 0 320 180" className="h-full w-full" fill="none">
          <defs>
            <pattern id="grid-arch" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-arch)" />
          <circle cx="88" cy="90" r="28" stroke="#4F46E5" strokeWidth="1.5" fill="rgba(79,70,229,0.12)" />
          <circle cx="160" cy="54" r="22" stroke="#10B981" strokeWidth="1.5" fill="rgba(16,185,129,0.10)" />
          <circle cx="160" cy="126" r="22" stroke="#6366F1" strokeWidth="1.5" fill="rgba(99,102,241,0.10)" />
          <circle cx="232" cy="90" r="28" stroke="#38BDF8" strokeWidth="1.5" fill="rgba(56,189,248,0.10)" />
          <path d="M113 78 L140 62 M113 102 L140 118 M180 62 L207 78 M180 118 L207 102" stroke="rgba(226,232,240,0.45)" strokeWidth="1.2" />
          <circle cx="88" cy="90" r="4" fill="#818CF8" />
          <circle cx="160" cy="54" r="4" fill="#34D399" />
          <circle cx="160" cy="126" r="4" fill="#818CF8" />
          <circle cx="232" cy="90" r="4" fill="#38BDF8" />
        </svg>
      </div>
    );
  }

  if (course.artworkVariant === 'typography-matrix') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-slate-900 p-6 ${className}`}
        aria-label={course.title}
      >
        <svg viewBox="0 0 320 180" className="h-full w-full" fill="none">
          <rect x="24" y="20" width="272" height="140" stroke="rgba(248,250,252,0.14)" strokeWidth="1" />
          <line x1="115" y1="20" x2="115" y2="160" stroke="rgba(79,70,229,0.45)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="205" y1="20" x2="205" y2="160" stroke="rgba(79,70,229,0.45)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="24" y1="74" x2="296" y2="74" stroke="rgba(16,185,129,0.4)" strokeWidth="1" />
          <text x="38" y="62" fill="#F8FAFC" fontSize="34" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Aa
          </text>
          <text x="128" y="58" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            1.250 RATIO
          </text>
          <rect x="38" y="92" width="64" height="6" rx="2" fill="#4F46E5" />
          <rect x="38" y="106" width="52" height="4" rx="2" fill="rgba(248,250,252,0.3)" />
          <rect x="128" y="92" width="144" height="4" rx="2" fill="rgba(248,250,252,0.4)" />
          <rect x="128" y="104" width="120" height="4" rx="2" fill="rgba(248,250,252,0.22)" />
          <rect x="128" y="116" width="134" height="4" rx="2" fill="rgba(248,250,252,0.22)" />
          <rect x="128" y="128" width="90" height="4" rx="2" fill="#10B981" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col items-center justify-center bg-slate-900 p-6 text-slate-200 ${className}`}>
      <BookOpen className="mb-2 h-7 w-7 text-indigo-400" />
      <span className="text-center text-xs font-medium text-slate-300 line-clamp-2">{course.title}</span>
    </div>
  );
};
