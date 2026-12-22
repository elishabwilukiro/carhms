import {
    GraduationCap,
    Users,
    Building2,
    Wallet,
    ShieldCheck,
} from "lucide-react";

import LoginForm from "../components/LoginForm";

const Login = () => {
    return (
        <div className="login-page">
            <div className="container-fluid">
                <div className="row min-vh-100">

                    <div className="col-lg-6 login-left-panel d-none d-lg-flex">
                        <div className="login-brand-content">
                            <div className="login-logo">
                                CMS
                            </div>

                            <div className="mb-5">
                                <h1>
                                    College Management System
                                </h1>

                                <p>
                                    One integrated platform for academic
                                    administration, student services,
                                    hostel management and financial operations.
                                </p>
                            </div>

                            <div className="login-feature">
                                <GraduationCap />
                                <span>Academic Management</span>
                            </div>

                            <div className="login-feature">
                                <Users />
                                <span>Student and Staff Management</span>
                            </div>

                            <div className="login-feature">
                                <Building2 />
                                <span>Hostel and Facility Management</span>
                            </div>

                            <div className="login-feature">
                                <Wallet />
                                <span>Finance and Payments</span>
                            </div>

                            <div className="login-left-footer">
                                <ShieldCheck size={17} />
                                Secure Institutional Management
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 login-right-panel">
                        <div className="login-card">

                            <div className="d-lg-none mobile-login-brand">
                                <div className="login-logo">CMS</div>
                                <h4>College Management System</h4>
                            </div>

                            <div className="mb-4">
                                <span className="login-welcome">
                                    WELCOME BACK
                                </span>

                                <h2>Sign in to your account</h2>

                                <p>
                                    Enter your credentials to access
                                    the college management portal.
                                </p>
                            </div>

                            <LoginForm />

                            <div className="login-security">
                                <ShieldCheck size={17} />
                                Your account is protected by secure
                                authentication.
                            </div>

                            <div className="login-copyright">
                                © {new Date().getFullYear()} College
                                Management System. All rights reserved.
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Login;