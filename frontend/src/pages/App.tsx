import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './LandingPage';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import DashboardPage from './DashboardPage';
import QuizPage from './QuizPage';
import ResultsPage from './ResultsPage';
import { useAuth } from '../store/auth-context';
import ProtectedLayout from '../components/layout/ProtectedLayout';
import PublicLayout from '../components/layout/PublicLayout';

const App = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route element={<PublicLayout /> }>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>
      <Route
        element={
          <ProtectedLayout />
        }
      >
        <Route
          path="dashboard"
          element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="quiz/:unitId"
          element={isAuthenticated ? <QuizPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="results/:sessionId"
          element={isAuthenticated ? <ResultsPage /> : <Navigate to="/login" replace />}
        />
      </Route>
      <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/'} replace />} />
    </Routes>
  );
};

export default App;
