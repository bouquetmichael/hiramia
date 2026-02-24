import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { UserProvider } from './contexts/UserContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import LanguageSelectPage from './pages/LanguageSelectPage';
import { AuthPage } from './pages/AuthPage';
import { GatekeeperPage } from './pages/GatekeeperPage';
import { WidowsTrunkPage } from './pages/WidowsTrunkPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { OraclePage } from './pages/OraclePage';
import { HistoryPage } from './pages/HistoryPage';
import { ProfilePage } from './pages/ProfilePage';
import { CreditsPage } from './pages/CreditsPage';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="sacred-geometry-bg"></div>
        <div className="loading-content">
          <h1>Oracle Hiramia</h1>
          <div className="separator">✧</div>
          <p className="subtitle">Chargement du sanctuaire...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return children;
};

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="sacred-geometry-bg"></div>
        <div className="loading-content">
          <h1>Oracle Hiramia</h1>
          <div className="separator">✧</div>
        </div>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/oracle" replace />;
  }

  return children;
};

const LanguageGate = ({ children }: { children: JSX.Element }) => {
  const { languageSelected } = useLanguage();

  if (!languageSelected) {
    return <LanguageSelectPage />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <LanguageGate>
          <AuthProvider>
            <UserProvider>
              <Routes>
                <Route path="/auth" element={<PublicRoute><AuthPage /></PublicRoute>} />
                <Route path="/gatekeeper" element={<ProtectedRoute><GatekeeperPage /></ProtectedRoute>} />
                <Route path="/widows-trunk" element={<PublicRoute><WidowsTrunkPage /></PublicRoute>} />

                <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
                <Route path="/oracle" element={<ProtectedRoute><OraclePage /></ProtectedRoute>} />
                <Route path="/history" element={<ProtectedRoute><HistoryPage /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
                <Route path="/credits" element={<ProtectedRoute><CreditsPage /></ProtectedRoute>} />

                <Route path="/" element={<Navigate to="/auth" replace />} />
                <Route path="*" element={<Navigate to="/auth" replace />} />
              </Routes>
            </UserProvider>
          </AuthProvider>
        </LanguageGate>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;