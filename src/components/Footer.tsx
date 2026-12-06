import React from 'react';
import { useLearning } from '../context/LearningContext';
import { CourseCategory } from '../types/learning';

export const Footer: React.FC = () => {
  const {
    navigate,
    setSelectedCategory,
    setCatalogPriceFilter,
    setCatalogClassTypeFilter,
  } = useLearning();

  const goCategory = (cat: CourseCategory | 'All') => {
    setSelectedCategory(cat);
    setCatalogPriceFilter('all');
    setCatalogClassTypeFilter('All');
    navigate('/courses');
  };

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Skill<span className="text-indigo-600">Forge</span>
            </button>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
              Practical curricula for software engineers, product designers, and business builders.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Tracks</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => goCategory('Development')} className="hover:text-slate-900">
                  Development
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goCategory('Design')} className="hover:text-slate-900">
                  Design Systems
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goCategory('AI')} className="hover:text-slate-900">
                  AI Engineering
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goCategory('Business')} className="hover:text-slate-900">
                  Business & Strategy
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setCatalogPriceFilter('free');
                    setCatalogClassTypeFilter('All');
                    navigate('/courses');
                  }}
                  className="hover:text-slate-900"
                >
                  Free Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setCatalogPriceFilter('all');
                    setCatalogClassTypeFilter('Live Interactive Class');
                    navigate('/courses');
                  }}
                  className="hover:text-slate-900"
                >
                  Live Interactive Classes
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/', 'pricing')} className="hover:text-slate-900">
                  Free vs. Pro Pricing
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/dashboard')} className="hover:text-slate-900">
                  Student Dashboard
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Standards</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Verified Certificates</li>
              <li>30-Day Refund Guarantee</li>
              <li>WCAG AA Accessible</li>
              <li>San Francisco · London</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SkillForge Learning Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>support@skillforge.edu</span>
            <span>Terms & Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
