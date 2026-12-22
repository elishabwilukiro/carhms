import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { getDashboardPath } from "../../utils/authUtils";
import { getDashboardPath } from "../../utils/authUtils";

import {
    LayoutDashboard,
    GraduationCap,
    Users,
    UserRound,
    Building2,
    Wallet,
    Settings,
    ClipboardList,
    X,
} from "lucide-react";


const menuItems = [
    // {
    //     label: "Dashboard",
    //     path: "/dashboard",
    //     icon: LayoutDashboard,
    //     roles: ["Admin", "Teacher", "Student", "Warden", "Cashier"],
    // },
    {
        label: "Dashboard",
        path: dashboardPath,
        icon: LayoutDashboard,
        roles: ["Admin", "Teacher", "Student", "Warden", "Cashier"],
    },
    {
        label: "Academic Management",
        path: "/academic",
        icon: GraduationCap,
        roles: ["Admin", "Teacher"],
        permission: "academic.view",
    },
    {
        label: "Staff Management",
        path: "/staff",
        icon: Users,
        roles: ["Admin"],
        permission: "staff.view",
    },
    {
        label: "Students",
        path: "/students",
        icon: UserRound,
        roles: ["Admin", "Teacher"],
        permission: "students.view",
    },
    {
        label: "Hostel Management",
        path: "/hostel",
        icon: Building2,
        roles: ["Admin", "Warden"],
        permission: "hostel.view",
    },
    {
        label: "Finance",
        path: "/finance",
        icon: Wallet,
        roles: ["Admin", "Cashier"],
        permission: "finance.view",
    },
    {
        label: "Reports",
        path: "/reports",
        icon: ClipboardList,
        roles: ["Admin", "Teacher", "Warden", "Cashier"],
        permission: "reports.view",
    },
    {
        label: "Administration",
        path: "/administration",
        icon: Settings,
        roles: ["Admin"],
        permission: "administration.view",
    },
];

const Sidebar = ({ open = true, onClose }) => {

    const { hasAnyRole, hasPermission, user } = useAuth();
    const dashboardPath = getDashboardPath(user);

    const visibleItems = menuItems.filter((item) => {
        const roleAllowed = hasAnyRole(item.roles);

        const permissionAllowed =
            !item.permission || hasPermission(item.permission);

        return roleAllowed && permissionAllowed;
    });

    return (
        <>
            {open && (
                <div
                    className="sidebar-backdrop d-lg-none"
                    onClick={onClose}
                />
            )}

            <aside className={`app-sidebar ${open ? "sidebar-open" : ""}`}>
                <div className="sidebar-brand">
                    <div className="sidebar-logo">CMS</div>

                    <div>
                        <strong>College CMS</strong>
                        <small>Management Portal</small>
                    </div>

                    <button
                        type="button"
                        className="btn btn-link text-white ms-auto d-lg-none"
                        onClick={onClose}
                        aria-label="Close navigation"
                    >
                        <X size={21} />
                    </button>
                </div>

                <div className="sidebar-section-label">
                    MAIN MENU
                </div>

                <nav className="sidebar-navigation">
                    {visibleItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="sidebar-footer">
                    <span className="sidebar-status-dot" />
                    System Online
                </div>
            </aside>
        </>
    );
};

export default Sidebar;