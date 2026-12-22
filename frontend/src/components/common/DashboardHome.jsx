import {
    GraduationCap,
    Users,
    Building2,
    Wallet,
    ClipboardList,
    TrendingUp,
} from "lucide-react";

const availableIcons = {
    students: GraduationCap,
    staff: Users,
    departments: Building2,
    finance: Wallet,
    attendance: ClipboardList,
    reports: TrendingUp,
};

const DashboardHome = ({
    title,
    description,
    cards = [],
    children,
}) => {
    return (
        <div>
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold mb-1">{title}</h3>
                    <p className="text-muted mb-0">{description}</p>
                </div>
            </div>

            <div className="row g-3 mb-4">
                {cards.map((card, index) => {
                    const Icon =
                        availableIcons[card.icon] ?? ClipboardList;

                    return (
                        <div
                            className="col-sm-6 col-xl-3"
                            key={card.title}
                        >
                            <div className="card dashboard-stat-card border-0 shadow-sm h-100">
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between align-items-start">
                                        <div>
                                            <div className="text-muted small">
                                                {card.title}
                                            </div>

                                            <h3 className="fw-bold mt-2 mb-1">
                                                {card.value ?? "—"}
                                            </h3>

                                            <small className="text-muted">
                                                {card.description}
                                            </small>
                                        </div>

                                        <div className={`stat-icon stat-icon-${index % 4}`}>
                                            <Icon size={22} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {children}
        </div>
    );
};

export default DashboardHome;