import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const { user } = useAuth();
  return user ? <Navigate to="/mood" replace /> : <Navigate to="/login" replace />;
};

export default Index;
