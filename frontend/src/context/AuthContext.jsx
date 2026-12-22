import {
    createContext,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import authService from "../modules/auth/services/authService";

import {
    extractUser,
    getUserRoles,
    getUserPermissions,
} from "../utils/authUtils";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = useCallback(async () => {
        try {
            const response = await authService.getUser();
            const authenticatedUser = extractUser(response);

            setUser(authenticatedUser);

            return authenticatedUser;
        } catch (error) {
            setUser(null);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const login = async (credentials) => {
        await authService.login(credentials);

        // Always retrieve the authenticated user from the backend.
        const authenticatedUser = await refreshUser();

        if (!authenticatedUser) {
            throw new Error(
                "Authentication succeeded, but the user session could not be loaded."
            );
        }

        return authenticatedUser;
    };

    const logout = async () => {
        try {
            await authService.logout();
        } finally {
            setUser(null);
        }
    };

    const hasRole = (role) => {
        return getUserRoles(user).includes(role);
    };

    const hasAnyRole = (roles = []) => {
        const userRoles = getUserRoles(user);

        return roles.some((role) => userRoles.includes(role));
    };

    const hasPermission = (permission) => {
        return getUserPermissions(user).includes(permission);
    };

    const hasAnyPermission = (permissions = []) => {
        const userPermissions = getUserPermissions(user);

        return permissions.some((permission) =>
            userPermissions.includes(permission)
        );
    };

    useEffect(() => {
        refreshUser();
    }, [refreshUser]);

    const value = useMemo(
        () => ({
            user,
            loading,
            login,
            logout,
            refreshUser,
            hasRole,
            hasAnyRole,
            hasPermission,
            hasAnyPermission,
        }),
        [user, loading]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};