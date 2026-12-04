
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf,
  LayoutDashboard,
  Sprout,
  CloudSun,
  History,
  MessageCircle,
  Settings,
  LogOut,
  Menu,
  User,
  Bell,
  Search,
  ArrowUpRight,
  ArrowRight,
  Droplets,
  Sparkles,
  BookOpen,
  ChevronRight
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const firstName = user.name?.split(" ")[0] || "Farmer";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Crop Recommendation", icon: Sprout, path: "/recommendation" },
    { name: "Crop Library", icon: BookOpen, path: "/crop-info" },
    { name: "Weather", icon: CloudSun, path: null },
    { name: "History", icon: History, path: null },
    { name: "AI Assistant", icon: MessageCircle, path: null }
  ];

  const features = [
    {
      title: "AI Crop Recommendation",
      description: "Discover the top three crops for your soil and weather conditions using machine learning.",
      icon: Sprout,
      className: "new-feature-green",
      label: "AI POWERED",
      action: () => navigate("/recommendation"),
      button: "Explore recommendations"
    },
    {
      title: "Crop Information",
      description: "Explore crop varieties, growing seasons, soil preferences and water requirements.",
      icon: BookOpen,
      className: "new-feature-blue",
      label: "CROP KNOWLEDGE",
      action: () => navigate("/crop-info"),
      button: "Explore crop library"
    },
    {
      title: "Weather Insights",
      description: "Understand temperature, humidity and rainfall conditions for smarter farm planning.",
      icon: CloudSun,
      className: "new-feature-orange",
      label: "WEATHER",
      action: null,
      button: "Coming soon"
    },
    {
      title: "AI Agriculture Assistant",
      description: "Get help understanding agriculture topics and common farming questions.",
      icon: MessageCircle,
      className: "new-feature-purple",
      label: "SMART ASSISTANT",
      action: null,
      button: "Coming soon"
    }
  ];

  return (
    <div className={`new-dashboard ${sidebarOpen ? "" : "sidebar-collapsed"}`}>

      {/* Sidebar */}
      <aside className="new-sidebar">
        <div className="new-brand">
          <div className="new-brand-icon">
            <Leaf size={23} />
          </div>
          {sidebarOpen && (
            <div>
              <h2>AgroSmart</h2>
              <span>INTELLIGENT FARMING</span>
            </div>
          )}
        </div>

        {sidebarOpen && <p className="new-sidebar-label">WORKSPACE</p>}

        <nav className="new-sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = item.name === "Dashboard";

            return (
              <button
                key={item.name}
                className={`new-nav-link ${active ? "selected" : ""} ${!item.path ? "nav-disabled" : ""}`}
                title={item.name}
                onClick={() => item.path && navigate(item.path)}
              >
                <Icon size={19} />
                {sidebarOpen && <span>{item.name}</span>}
                {sidebarOpen && active && <ChevronRight size={16} className="nav-arrow" />}
              </button>
            );
          })}
        </nav>

        <div className="new-sidebar-bottom">
          {sidebarOpen && <p className="new-sidebar-label">PREFERENCES</p>}

          <button className="new-nav-link" title="Settings">
            <Settings size={19} />
            {sidebarOpen && <span>Settings</span>}
          </button>

          <button
            className="new-nav-link new-logout"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={19} />
            {sidebarOpen && <span>Logout</span>}
          </button>

          {sidebarOpen && (
            <div className="sidebar-version">
              <Leaf size={15} />
              <span>AgroSmart AI · Version 1.0</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main area */}
      <main className="new-dashboard-main">

        {/* Top navigation */}
        <header className="new-topbar">
          <div className="new-topbar-left">
            <button
              className="new-menu-button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              <Menu size={21} />
            </button>

            <div className="new-breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>Dashboard</strong>
            </div>
          </div>

          <div className="new-topbar-right">
            <div className="new-search">
              <Search size={17} />
              <input placeholder="Search AgroSmart..." />
              <kbd>⌘ K</kbd>
            </div>

            <button className="new-notification" title="Notifications">
              <Bell size={19} />
              <span />
            </button>

            <div className="new-profile">
              <div className="new-avatar">
                <User size={19} />
              </div>
              <div>
                <strong>{user.name || "Farmer"}</strong>
                <span>{user.role || "Farmer"}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="new-dashboard-content">

          {/* Welcome banner */}
          <section className="new-hero">
            <div className="new-hero-content">
              <div className="new-hero-badge">
                <Sparkles size={14} />
                YOUR SMART FARMING COMPANION
              </div>

              <h1>
                Growing smarter,
                <br />
                <span>farming better.</span>
              </h1>

              <p>
                Welcome back, {firstName}! Use the power of AI to make
                informed decisions for your farmland.
              </p>

              <button
                className="new-hero-button"
                onClick={() => navigate("/recommendation")}
              >
                Get crop recommendations
                <ArrowRight size={17} />
              </button>
            </div>

            <div className="new-hero-decoration">
              <div className="hero-circle hero-circle-one" />
              <div className="hero-circle hero-circle-two" />
              <div className="hero-plant">
                <Sprout size={145} strokeWidth={1.1} />
              </div>
              <div className="hero-floating-card">
                <Sparkles size={17} />
                <div>
                  <strong>AI Powered</strong>
                  <span>Smart crop insights</span>
                </div>
              </div>
            </div>
          </section>

          {/* Section heading */}
          <div className="new-section-heading">
            <div>
              <span className="new-eyebrow">OVERVIEW</span>
              <h2>Your farming workspace</h2>
              <p>A quick look at your AgroSmart activity.</p>
            </div>
            <div className="new-live-label">
              <span />
              PLATFORM ACTIVE
            </div>
          </div>

          {/* Stats */}
          <section className="new-stats-grid">
            <div className="new-stat-card">
              <div className="new-stat-top">
                <div className="new-stat-icon stat-green">
                  <Sprout size={22} />
                </div>
                <span className="new-stat-tag">AI MODEL</span>
              </div>
              <p>Total Recommendations</p>
              <h2>--</h2>
              <span className="new-stat-note">Your generated predictions</span>
            </div>

            <div className="new-stat-card">
              <div className="new-stat-top">
                <div className="new-stat-icon stat-blue">
                  <CloudSun size={22} />
                </div>
                <span className="new-stat-tag">WEATHER</span>
              </div>
              <p>Weather Status</p>
              <h2>--</h2>
              <span className="new-stat-note">Live weather data coming soon</span>
            </div>

            <div className="new-stat-card">
              <div className="new-stat-top">
                <div className="new-stat-icon stat-amber">
                  <History size={22} />
                </div>
                <span className="new-stat-tag">ACTIVITY</span>
              </div>
              <p>Recent Activities</p>
              <h2>--</h2>
              <span className="new-stat-note">Your recent farming activity</span>
            </div>

            <div className="new-stat-card">
              <div className="new-stat-top">
                <div className="new-stat-icon stat-purple">
                  <Droplets size={22} />
                </div>
                <span className="new-stat-tag">SMART TOOLS</span>
              </div>
              <p>Available Features</p>
              <h2>04</h2>
              <span className="new-stat-note">Explore your farming tools</span>
            </div>
          </section>

          {/* Feature section */}
          <div className="new-section-heading new-tools-heading">
            <div>
              <span className="new-eyebrow">DISCOVER</span>
              <h2>Explore AgroSmart</h2>
              <p>Everything you need to make smarter farming decisions.</p>
            </div>
            <span className="new-feature-count">04 FEATURES</span>
          </div>

          <section className="new-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className={`new-feature-card ${feature.className}`}
                  key={feature.title}
                >
                  <div className="new-feature-card-top">
                    <div className="new-feature-icon">
                      <Icon size={25} />
                    </div>
                    <span>{feature.label}</span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <button
                    className="new-feature-action"
                    onClick={feature.action || undefined}
                    disabled={!feature.action}
                  >
                    {feature.button}
                    <ArrowUpRight size={17} />
                  </button>
                </article>
              );
            })}
          </section>

          {/* Bottom banner */}
          <section className="new-bottom-banner">
            <div className="new-bottom-icon">
              <Leaf size={27} />
            </div>
            <div className="new-bottom-text">
              <span>THE FUTURE OF FARMING</span>
              <h2>Better insights. Smarter crops. Stronger harvests.</h2>
              <p>
                Let artificial intelligence help you explore suitable
                crops for your agricultural conditions.
              </p>
            </div>
            <button onClick={() => navigate("/recommendation")}>
              Start exploring <ArrowRight size={17} />
            </button>
          </section>

          <footer className="new-dashboard-footer">
            <span>© 2026 AgroSmart AI</span>
            <span>Built for smarter agriculture <Leaf size={14} /></span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;
