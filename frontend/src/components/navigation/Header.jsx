import { useState } from "react";
import { Menu, Bell, LogOut, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import { getUserRoles } from "../../utils/authUtils";

const Header = ({ onMenuClick }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const roles = getUserRoles(user);

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login", { replace: true });
        } catch {
            navigate("/login", { replace: true });
        }
    };

    return (
        <header className="app-header">
            <div className="d-flex align-items-center gap-3">
                <button
                    type="button"
                    className="btn btn-light sidebar-toggle"
                    onClick={onMenuClick}
                    aria-label="Open navigation"
                >
                    <Menu size={21} />
                </button>

                <div className="header-heading">
                    <strong>College Management System</strong>
                    <small>Academic & Hostel Management</small>
                </div>
            </div>

            <div className="d-flex align-items-center gap-3">
                <button
                    type="button"
                    className="btn btn-light notification-button"
                    aria-label="Notifications"
                >
                    <Bell size={19} />
                </button>

                <div className="dropdown">
                    <button
                        type="button"
                        className="btn user-menu-button dropdown-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-expanded={menuOpen}
                    >
                        <span className="user-avatar">
                            {user?.name?.charAt(0)?.toUpperCase() ?? "U"}
                        </span>

                        <span className="user-menu-details text-start">
                            <strong>{user?.name ?? "User"}</strong>
                            <small>{roles.join(", ")}</small>
                        </span>
                    </button>

                    {menuOpen && (
                        <div className="dropdown-menu dropdown-menu-end show user-dropdown">
                            <div className="px-3 py-2">
                                <strong>{user?.name}</strong>
                                <div className="small text-muted">
                                    {user?.email}
                                </div>
                            </div>

                            <hr className="dropdown-divider" />

                            <button
                                type="button"
                                className="dropdown-item"
                                onClick={() => {
                                    setMenuOpen(false);
                                    navigate("/profile");
                                }}
                            >
                                <UserCircle size={17} className="me-2" />
                                My Profile
                            </button>

                            <button
                                type="button"
                                className="dropdown-item text-danger"
                                onClick={handleLogout}
                            >
                                <LogOut size={17} className="me-2" />
                                Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;