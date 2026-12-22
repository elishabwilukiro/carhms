const StaffHome = () => {
    return (
        <div>
            <h3 className="fw-bold">Staff Management</h3>

            <p className="text-muted">
                Manage college staff and administrative personnel.
            </p>

            <div className="row g-3">
                {[
                    ["Teachers", "/staff/teachers"],
                    ["Wardens", "/staff/wardens"],
                    ["Cashiers", "/staff/cashiers"],
                    ["Administrators", "/staff/administrators"],
                ].map(([title, path]) => (
                    <div className="col-md-4 col-xl-3" key={path}>
                        <a
                            href={path}
                            className="card border-0 shadow-sm text-decoration-none h-100"
                        >
                            <div className="card-body p-4">
                                <h6 className="fw-bold text-dark">
                                    {title}
                                </h6>

                                <span className="small text-primary">
                                    Manage records →
                                </span>
                            </div>
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StaffHome;