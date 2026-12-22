import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import { getDashboardPath } from "../utils/authUtils";

const ProtectedRoute = ({
    allowedRoles = [],
    requiredPermission = null,
    requiredPermissions = [],
}) => {
    const {
        user,
        loading,
        hasAnyRole,
        hasPermission,
        hasAnyPermission,
    } = useAuth();

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles.length > 0 &&
        !hasAnyRole(allowedRoles)
    ) {
        return <Navigate to={getDashboardPath(user)} replace />;
    }

    if (
        requiredPermission &&
        !hasPermission(requiredPermission)
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    if (
        requiredPermissions.length > 0 &&
        !hasAnyPermission(requiredPermissions)
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;