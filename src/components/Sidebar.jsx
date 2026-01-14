import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Sidebar({dark, setDark, setQuery, collapsed, setCollapsed}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  return (
    <aside
      className={`sidebar ${collapsed ? "collapsed" : ""} ${
        dark ? "sidebar-dark" : "sidebar-light"
      }`}
    >
  
      <button className="collapse-btn" onClick={() => setCollapsed(c => !c)}>
        {collapsed ? "➡️" : "⬅️"}
      </button>

     
      <h3 className="logo">{collapsed ? "📰" : "📰 News Monkey"}</h3>

    
      <div className="sidebar-group">
        {!collapsed && <p className="sidebar-title">Categories</p>}

        <Link className={`sidebar-link ${isActive("/category/business") ? "active" : ""}`} to="/category/business">
          💼 {!collapsed && "Business"}
        </Link>

        <Link className={`sidebar-link ${isActive("/category/technology") ? "active" : ""}`} to="/category/technology">
          💻 {!collapsed && "Technology"}
        </Link>

        <Link className={`sidebar-link ${isActive("/category/sports") ? "active" : ""}`} to="/category/sports">
          🏆 {!collapsed && "Sports"}
        </Link>

        <Link className={`sidebar-link ${isActive("/category/science") ? "active" : ""}`} to="/category/science">
          🔬 {!collapsed && "Science"}
        </Link>

        <Link className={`sidebar-link ${isActive("/category/entertainment") ? "active" : ""}`} to="/category/entertainment">
          🎬 {!collapsed && "Entertainment"}
        </Link>

        <Link className={`sidebar-link ${isActive("/category/health") ? "active" : ""}`} to="/category/health">
          ⚕️ {!collapsed && "Health"}
        </Link>

        <Link className={`sidebar-link ${isActive("/trending") ? "active" : ""}`} to="/trending">
          🔥 {!collapsed && "Trending"}
        </Link>

        <Link className={`sidebar-link ${isActive("/bookmarks") ? "active" : ""}`} to="/bookmarks">
          ⭐ {!collapsed && "Bookmarks"}
        </Link>

      </div>

  
      {!collapsed && (
        <input
          className="sidebar-search"
          placeholder="Search news…"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const value = e.target.value.trim();
              if (!value) return;
              setQuery(value);
              navigate(`/search?q=${value}`);
            }
          }}
        />
      )}

      
      <div className="sidebar-auth">
        {!user ? (
          <>
            <Link className="sidebar-link" to="/login">
              🔐 {!collapsed && "Login"}
            </Link>
            <Link className="sidebar-link" to="/register">
              📝 {!collapsed && "Register"}
            </Link>
          </>
        ) : (
          <>
            {!collapsed && (
              <p className="sidebar-user">👤 {user.email}</p>
            )}
            <button
              className="sidebar-toggle"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              🚪 {!collapsed && "Logout"}
            </button>
          </>
        )}
      </div>
      <button className="sidebar-toggle" onClick={() => setDark(d => !d)}>
        {dark ? "☀️" : "🌙"} {!collapsed && (dark ? "Light Mode" : "Dark Mode")}
      </button>
    </aside>
  );
}
