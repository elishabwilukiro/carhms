const AcademicHome = () => {
    return (
        <div>
            <h3 className="fw-bold">Academic Management</h3>

            <p className="text-muted">
                Manage the college's academic structure and activities.
            </p>

            <div className="row g-3">
                {[
                    ["Academic Levels", "/academic/levels"],
                    ["Faculties", "/academic/faculties"],
                    ["Departments", "/academic/departments"],
                    ["Programmes", "/academic/programmes"],
                    ["Courses", "/academic/courses"],
                    ["Subjects", "/academic/subjects"],
                    ["Academic Years", "/academic/years"],
                    ["Semesters", "/academic/semesters"],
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

export default AcademicHome;