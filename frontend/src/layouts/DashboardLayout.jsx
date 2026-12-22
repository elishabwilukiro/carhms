import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    GraduationCap,
    Users,
    Building2,
    Wallet,
    Settings,
    ShieldCheck,
    LogOut,
    Menu,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import { getUserRoles } from "../utils/authUtils";

const navigation = [
    {
        title: "Dashboard",
        path: null,
        icon: LayoutDashboard,
        roles: ["Admin", "Teacher", "Student", "Warden", "Cashier"],
        permission: null,
    },
    {
        title: "Academic Management",
        path: "/academic",
        icon: GraduationCap,
        roles: ["Admin", "Teacher"],
        permission: "academic.view",
    },
    {
        title: "Staff Management",
        path: "/staff",
        icon: Users,
        roles: ["Admin"],
        permission: "staff.view",
    },
    {
        title: "Hostel Management",
        path: "/hostel",
        icon: Building2,
        roles: ["Admin", "Warden"],
        permission: "hostel.view",
    },
    {
        title: "Finance",
        path: "/finance",
        icon: Wallet,
        roles: ["Admin", "Cashier"],
        permission: "finance.view",
    },
    {
        title: "Administration",
        path: "/administration",
        icon: Settings,
        roles: ["Admin"],
        permission: "administration.view",
    },
];

const DashboardLayout = () => {
    const { user, logout, hasPermission } = useAuth();
    const navigate = useNavigate();

    const roles = getUserRoles(user);

    const handleLogout = async () => {
        try {
            await logout();
        } finally {
            navigate("/login", { replace: true });
        }
    };

    const visibleNavigation = navigation.filter((item) => {
        const roleAllowed = item.roles.some((role) =>
            roles.includes(role)
        );

        const permissionAllowed =
            !item.permission || hasPermission(item.permission);

        return roleAllowed && permissionAllowed;
    });

    return (
        <div className="dashboard-shell">

            <aside className="dashboard-sidebar">
                <div className="sidebar-brand">
                    <div className="sidebar-logo">CMS</div>
                    <div>
                        <strong>College CMS</strong>
                        <small>Management Portal</small>
                    </div>
                </div>

                <div className="sidebar-menu">
                    <small className="sidebar-heading">
                        MAIN MENU
                    </small>

                    {visibleNavigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.title}
                                to={item.path || "/"}
                                end={item.path === null}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.title}</span>
                            </NavLink>
                        );
                    })}
                </div>

                <div className="sidebar-bottom">
                    <ShieldCheck size={18} />
                    <span>Secure System</span>
                </div>
            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <button
                        className="btn btn-light d-lg-none"
                        type="button"
                        aria-label="Open navigation"
                    >
                        <Menu size={20} />
                    </button>

                    <div className="header-user">
                        <div className="user-avatar">
                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <div className="user-details">
                            <strong>{user?.name}</strong>
                            <small>{roles.join(", ")}</small>
                        </div>

                        <button
                            className="btn btn-outline-danger btn-sm ms-3"
                            onClick={handleLogout}
                        >
                            <LogOut size={15} className="me-1" />
                            Logout
                        </button>
                    </div>
                </header>

                <section className="dashboard-content">
                    <Outlet />
                </section>

            </main>
        </div>
    );
};

export default DashboardLayout;