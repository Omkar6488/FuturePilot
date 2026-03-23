import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AppLayout from './layouts/AppLayout';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const TrajectoryPage = lazy(() => import('./pages/TrajectoryPage'));
const SkillRadarPage = lazy(() => import('./pages/SkillRadarPage'));
const FlightPlanPage = lazy(() => import('./pages/FlightPlanPage'));
const MarketInsightsPage = lazy(() => import('./pages/MarketInsightsPage'));
const AIMentorPage = lazy(() => import('./pages/AIMentorPage'));
const ResumeAnalyzerPage = lazy(() => import('./pages/ResumeAnalyzerPage'));
const CareerComparisonPage = lazy(() => import('./pages/CareerComparisonPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));

function AnimatedRoute({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

function RouteView({ children }) {
  return (
    <Suspense
      fallback={
        <div className="glass rounded-md p-4 text-sm text-muted" role="status" aria-live="polite">
          Loading module...
        </div>
      }
    >
      <AnimatedRoute>{children}</AnimatedRoute>
    </Suspense>
  );
}

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <RouteView>
              <LandingPage />
            </RouteView>
          }
        />
        <Route
          path="/onboarding"
          element={
            <RouteView>
              <OnboardingPage />
            </RouteView>
          }
        />
        <Route path="/" element={<AppLayout />}>
          <Route
            path="dashboard"
            element={
              <RouteView>
                <DashboardPage />
              </RouteView>
            }
          />
          <Route
            path="trajectory"
            element={
              <RouteView>
                <TrajectoryPage />
              </RouteView>
            }
          />
          <Route
            path="skill-radar"
            element={
              <RouteView>
                <SkillRadarPage />
              </RouteView>
            }
          />
          <Route
            path="flight-plan"
            element={
              <RouteView>
                <FlightPlanPage />
              </RouteView>
            }
          />
          <Route
            path="market-insights"
            element={
              <RouteView>
                <MarketInsightsPage />
              </RouteView>
            }
          />
          <Route
            path="ai-mentor"
            element={
              <RouteView>
                <AIMentorPage />
              </RouteView>
            }
          />
          <Route
            path="resume-analyzer"
            element={
              <RouteView>
                <ResumeAnalyzerPage />
              </RouteView>
            }
          />
          <Route
            path="compare-careers"
            element={
              <RouteView>
                <CareerComparisonPage />
              </RouteView>
            }
          />
          <Route
            path="profile"
            element={
              <RouteView>
                <ProfilePage />
              </RouteView>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
