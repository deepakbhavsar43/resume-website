import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (user === null) {
    return (
      <div className="min-h-screen bg-bone flex items-center justify-center" data-testid="auth-checking">
        <Loader2 className="animate-spin text-cobalt" size={28} />
      </div>
    );
  }
  if (!user || user.role !== "admin") {
    return <Navigate to="/admin" replace />;
  }
  return children;
}
