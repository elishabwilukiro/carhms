import DashboardHome from "../../../components/common/DashboardHome";

const AdminDashboard = () => (
    <DashboardHome
        title="Administration Dashboard"
        description="Monitor and manage college-wide operations."
        cards={[
            {
                title: "Total Students",
                value: "—",
                description: "Registered students",
            },
            {
                title: "Teaching Staff",
                value: "—",
                description: "Active teachers",
            },
            {
                title: "Departments",
                value: "—",
                description: "Academic departments",
            },
            {
                title: "Hostels",
                value: "—",
                description: "Registered hostels",
            },
        ]}
    />
);

export default AdminDashboard;