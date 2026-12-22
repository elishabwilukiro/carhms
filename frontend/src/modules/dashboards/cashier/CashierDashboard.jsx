import DashboardHome from "../../../components/common/DashboardHome";

const CashierDashboard = () => (
    <DashboardHome
        title="Cashier Dashboard"
        description="Manage student payments and financial transactions."
        cards={[
            {
                title: "Today's Collections",
                value: "TZS —",
                description: "Daily payment collections",
            },
            {
                title: "Transactions",
                value: "—",
                description: "Transactions processed",
            },
            {
                title: "Pending Payments",
                value: "—",
                description: "Payments awaiting confirmation",
            },
            {
                title: "Receipts",
                value: "—",
                description: "Receipts issued",
            },
        ]}
    />
);

export default CashierDashboard;