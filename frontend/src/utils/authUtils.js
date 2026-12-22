export const extractUser = (response) => {
    return (
        response?.data?.user ??
        response?.user ??
        response?.data ??
        response
    );
};

export const getUserRoles = (user) => {
    if (!user?.roles) return [];

    return user.roles.map((role) =>
        typeof role === "string" ? role : role.name
    );
};

export const getUserPermissions = (user) => {
    if (!user?.permissions) return [];

    return user.permissions.map((permission) =>
        typeof permission === "string"
            ? permission
            : permission.name
    );
};

export const getDashboardPath = (user) => {
    const roles = getUserRoles(user);

    const dashboardPaths = {
        Admin: "/admin/dashboard",
        Teacher: "/teacher/dashboard",
        Student: "/student/dashboard",
        Warden: "/warden/dashboard",
        Cashier: "/cashier/dashboard",
    };

    // Use an explicitly designated primary role when supplied.
    if (user?.primary_role && dashboardPaths[user.primary_role]) {
        return dashboardPaths[user.primary_role];
    }

    // Deterministic fallback if the account has multiple roles.
    const rolePriority = [
        "Admin",
        "Teacher",
        "Student",
        "Warden",
        "Cashier",
    ];

    const primaryRole = rolePriority.find((role) =>
        roles.includes(role)
    );

    return primaryRole
        ? dashboardPaths[primaryRole]
        : "/unauthorized";
};