import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { MoodProvider } from "@/contexts/MoodContext";
import { BookingsProvider } from "@/contexts/BookingsContext";
import { AppNavbar } from "@/components/AppNavbar";
import LoginPage from "@/pages/LoginPage";
import MoodCheckPage from "@/pages/MoodCheckPage";
import ActivitiesPage from "@/pages/ActivitiesPage";
import CarpoolPage from "@/pages/CarpoolPage";
import EstimationPage from "@/pages/EstimationPage";
import DashboardPage from "@/pages/DashboardPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <>
      <AppNavbar />
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
        />
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/mood" element={<ProtectedRoute><MoodCheckPage /></ProtectedRoute>} />
        <Route path="/activites" element={<ProtectedRoute><ActivitiesPage /></ProtectedRoute>} />
        <Route path="/covoiturage" element={<ProtectedRoute><CarpoolPage /></ProtectedRoute>} />
        <Route path="/estimation" element={<ProtectedRoute><EstimationPage /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <MoodProvider>
          <BookingsProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </BookingsProvider>
        </MoodProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
