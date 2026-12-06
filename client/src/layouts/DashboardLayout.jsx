import { useState } from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  FileText,
  History,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import Logo from "../components/common/Logo";

const navItems = [
  {
    title: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Analyze Resume",
    path: "/analyze",
    icon: FileText,
  },
  {
    title: "Analysis History",
    path: "/history",
    icon: History,
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function DashboardLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="resumax-background min-h-screen text-white">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/[0.08] bg-[#0b0c0f] px-5 py-7 transition-transform duration-500 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-zinc-400 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="mt-12">
          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[2px] text-zinc-600">
            WORKSPACE
          </p>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/dashboard"}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-300 ${
                      isActive
                        ? "border border-white/10 bg-white/[0.09] text-white shadow-[0_0_20px_rgba(255,255,255,0.035)]"
                        : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200"
                    }`
                  }
                >
                  <Icon size={18} strokeWidth={1.7} />
                  {item.title}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            logout();
            navigate("/login", { replace: true });
          }}
          className="mt-60 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-zinc-500 transition-colors hover:bg-white/[0.04] hover:text-white"
        >
          <LogOut size={18} />
          Log out
        </button>
      </aside>

      {/* Main area */}
      <div className="min-h-screen lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#08090b]/80 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-zinc-400 hover:text-white lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm font-medium text-white">Workspace</p>
              <p className="text-[11px] text-zinc-500">
                Your career intelligence hub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-zinc-200">
                {user?.name || "Welcome back"}
              </p>
              <p className="text-[11px] text-zinc-500">
                {user?.email || "Resume Analyst"}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-sm font-semibold uppercase text-white">
              {user?.name?.charAt(0) || "U"}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
