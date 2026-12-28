import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap a page with this to keep it private.
// <ProtectedRoute adminOnly> ... </ProtectedRoute>  -> only admins can open it
export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="empty">Loading...</div>;

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (adminOnly && user.role !== "admin") {
    return (
      <div className="empty">
        <div className="empty-icon">🚫</div>
        <h3>Access denied</h3>
        <p>This page is only for store admins.</p>
        <Link to="/" className="btn-primary">Back to store</Link>
      </div>
    );
  }

  return children;
}
