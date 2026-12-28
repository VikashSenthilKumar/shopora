import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Admin() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch(() => setError("Could not load dashboard data"));
  }, []);

  if (error) return <div className="empty">{error}</div>;
  if (!stats) return <div className="empty">Loading dashboard...</div>;

  return (
    <div className="admin-wrap">
      <h1>Admin Dashboard</h1>
      <p className="admin-sub">Welcome, {user.name}. Here is how your store is doing.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📦</span>
          <div>
            <strong>{stats.totalProducts}</strong>
            <small>Total products</small>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <div>
            <strong>{stats.totalUsers}</strong>
            <small>Registered customers</small>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⚠️</span>
          <div>
            <strong>{stats.lowStock.length}</strong>
            <small>Low stock items</small>
          </div>
        </div>
      </div>

      <div className="admin-panels">
        <div className="panel">
          <h3>Low stock products</h3>
          {stats.lowStock.length === 0 ? (
            <p className="muted">All products are well stocked.</p>
          ) : (
            <table>
              <thead>
                <tr><th>Product</th><th>Stock left</th></tr>
              </thead>
              <tbody>
                {stats.lowStock.map((p) => (
                  <tr key={p._id}>
                    <td>{p.emoji} {p.name}</td>
                    <td><span className="tag tag-warn">{p.stock}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="panel">
          <h3>Recent users</h3>
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th></tr>
            </thead>
            <tbody>
              {stats.recentUsers.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={u.role === "admin" ? "tag tag-admin" : "tag"}>{u.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="muted">Product management (add, edit, delete, images) arrives in Stage 3.</p>
    </div>
  );
}
