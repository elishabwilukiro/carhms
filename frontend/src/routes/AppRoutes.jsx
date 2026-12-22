import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import useAuth from "../hooks/useAuth";
import { getDashboardPath } from "../utils/authUtils";

import ProtectedRoute from "./ProtectedRoute";

import Login from "../modules/auth/pages/Login";

import DashboardLayout from "../layouts/DashboardLayout";

import AdminDashboard from "../modules/dashboards/admin/AdminDashboard";
import TeacherDashboard from "../modules/dashboards/teacher/TeacherDashboard";
import StudentDashboard from "../modules/dashboards/student/StudentDashboard";
import WardenDashboard from "../modules/dashboards/warden/WardenDashboard";
import CashierDashboard from "../modules/dashboards/cashier/CashierDashboard";

import AcademicHome from "../modules/academic/AcademicHome";
import StaffHome from "../modules/staff/StaffHome";

const HomeRedirect = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="text-center p-5">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <Navigate
            to={getDashboardPath(user)}
            replace
        />
    );
};

const GuestRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="text-center p-5">Loading...</div>;
    }

    if (user) {
        return <Navigate to={getDashboardPath(user)} replace />;
    }

    return children;
};

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public routes */}
                <Route
                    path="/login"
                    element={
                        <GuestRoute>
                            <Login />
                        </GuestRoute>
                    }
                />

                {/* Authenticated application */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<DashboardLayout />}>

                        {/* Admin dashboard */}
                        <Route
                            element={
                                <ProtectedRoute allowedRoles={["Admin"]} />
                            }
                        >
                            <Route
                                path="/admin/dashboard"
                                element={<AdminDashboard />}
                            />
                        </Route>

                        {/* Teacher dashboard */}
                        <Route
                            element={
                                <ProtectedRoute allowedRoles={["Teacher"]} />
                            }
                        >
                            <Route
                                path="/teacher/dashboard"
                                element={<TeacherDashboard />}
                            />
                        </Route>

                        {/* Student dashboard */}
                        <Route
                            element={
                                <ProtectedRoute allowedRoles={["Student"]} />
                            }
                        >
                            <Route
                                path="/student/dashboard"
                                element={<StudentDashboard />}
                            />
                        </Route>

                        {/* Warden dashboard */}
                        <Route
                            element={
                                <ProtectedRoute allowedRoles={["Warden"]} />
                            }
                        >
                            <Route
                                path="/warden/dashboard"
                                element={<WardenDashboard />}
                            />
                        </Route>

                        {/* Cashier dashboard */}
                        <Route
                            element={
                                <ProtectedRoute allowedRoles={["Cashier"]} />
                            }
                        >
                            <Route
                                path="/cashier/dashboard"
                                element={<CashierDashboard />}
                            />
                        </Route>

                        {/* Academic module */}
                        <Route
                            element={
                                <ProtectedRoute
                                    allowedRoles={["Admin", "Teacher"]}
                                    requiredPermission="academic.view"
                                />
                            }
                        >
                            <Route
                                path="/academic"
                                element={<AcademicHome />}
                            />
                        </Route>

                        {/* Staff module */}
                        <Route
                            element={
                                <ProtectedRoute
                                    allowedRoles={["Admin"]}
                                    requiredPermission="staff.view"
                                />
                            }
                        >
                            <Route
                                path="/staff"
                                element={<StaffHome />}
                            />
                        </Route>

                        {/* Other modules will be added here */}

                    </Route>
                </Route>

                {/* General routes */}
                <Route
                    path="/"
                    element={<HomeRedirect />}
                />

                <Route
                    path="/unauthorized"
                    element={
                        <div className="container text-center py-5">
                            <h2>Access Denied</h2>
                            <p>
                                You do not have permission to access this page.
                            </p>
                            <a href="/">Return to dashboard</a>
                        </div>
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;