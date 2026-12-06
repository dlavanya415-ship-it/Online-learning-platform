import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LearningProvider, useLearning } from './context/LearningContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { LandingPage } from './pages/LandingPage';
import { CatalogPage } from './pages/CatalogPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { DashboardPage } from './pages/DashboardPage';

const AppShell: React.FC = () => {
  const { route, toastMessage } = useLearning();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <div className="flex-1">
        {route.page === 'landing' && <LandingPage />}
        {route.page === 'courses' && <CatalogPage />}
        {route.page === 'course-detail' && (
          <CourseDetailPage courseId={route.courseId ?? 'fullstack-typescript-systems'} />
        )}
        {route.page === 'dashboard' && <DashboardPage />}
      </div>

      <Footer />
      <AuthModal />
      <CheckoutModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <LearningProvider>
      <AppShell />
    </LearningProvider>
  );
}
