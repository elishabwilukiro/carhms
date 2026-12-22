const StatusBadge = ({ status }) => {
    const normalizedStatus = String(status ?? "")
        .trim()
        .toLowerCase();

    const statusClasses = {
        active: "bg-success-subtle text-success",
        inactive: "bg-secondary-subtle text-secondary",
        pending: "bg-warning-subtle text-warning-emphasis",
        approved: "bg-success-subtle text-success",
        rejected: "bg-danger-subtle text-danger",
        suspended: "bg-danger-subtle text-danger",
        paid: "bg-success-subtle text-success",
        unpaid: "bg-danger-subtle text-danger",
        completed: "bg-primary-subtle text-primary",
        archived: "bg-dark-subtle text-dark",
    };

    const className =
        statusClasses[normalizedStatus] ??
        "bg-secondary-subtle text-secondary";

    return (
        <span className={`badge rounded-pill px-3 py-2 ${className}`}>
            {status || "Unknown"}
        </span>
    );
};

export default StatusBadge;