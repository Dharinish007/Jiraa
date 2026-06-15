import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function DashBoardPage() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    // Get user initials for avatar
    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="dashboard-page">
            {/* Top Navigation */}
            <nav className="dashboard-nav" id="dashboard-nav">
                <div className="nav-brand">
                    <div className="nav-brand-icon">📋</div>
                    <h2>TeamFlow</h2>
                </div>

                <div className="nav-user">
                    <div className="user-info">
                        <div className="user-name">{user?.name}</div>
                        <span className={`role-badge ${user?.role}`}>
                            {user?.role === "manager" ? "📊" : user?.role === "admin" ? "👑" : "👤"}{" "}
                            {user?.role}
                        </span>
                    </div>
                    <div className="user-avatar" id="user-avatar">
                        {user?.name ? getInitials(user.name) : "?"}
                    </div>
                    <button
                        className="btn-logout"
                        onClick={handleLogout}
                        id="logout-btn"
                    >
                        Sign Out
                    </button>
                </div>
            </nav>

            {/* Dashboard Content */}
            <main className="dashboard-content">
                <div className="dashboard-welcome">
                    <h1>
                        Welcome back, {user?.name?.split(" ")[0]}! 👋
                    </h1>
                    <p>
                        Here's what's happening across your projects.
                    </p>
                </div>

                {/* Info Cards */}
                <div className="info-cards">
                    <div className="info-card">
                        <div className="card-icon purple">📊</div>
                        <h3>Projects</h3>
                        <p>
                            Your project management hub. Create, organize, and track all
                            your team projects in one place.
                        </p>
                    </div>

                    <div className="info-card">
                        <div className="card-icon blue">📝</div>
                        <h3>Tasks</h3>
                        <p>
                            Kanban board with drag-and-drop. Move tasks through
                            Todo → In Progress → Review → Done.
                        </p>
                    </div>

                    <div className="info-card">
                        <div className="card-icon green">👥</div>
                        <h3>Team</h3>
                        <p>
                            Collaborate with your team. Add members to projects,
                            assign tasks, and track progress together.
                        </p>
                    </div>
                </div>

                {/* Account Info */}
                <div className="info-cards" style={{ marginTop: "1.5rem" }}>
                    <div className="info-card">
                        <h3>📧 Account Details</h3>
                        <p style={{ marginTop: "0.75rem" }}>
                            <strong style={{ color: "var(--text-primary)" }}>Name:</strong> {user?.name}
                        </p>
                        <p>
                            <strong style={{ color: "var(--text-primary)" }}>Email:</strong> {user?.email}
                        </p>
                        <p>
                            <strong style={{ color: "var(--text-primary)" }}>Role:</strong>{" "}
                            <span className={`role-badge ${user?.role}`}>{user?.role}</span>
                        </p>
                        <p>
                            <strong style={{ color: "var(--text-primary)" }}>Joined:</strong>{" "}
                            {user?.createdAt
                                ? new Date(user.createdAt).toLocaleDateString("en-US", {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                  })
                                : "N/A"}
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default DashBoardPage;