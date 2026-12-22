import DashboardHome from "../../../components/common/DashboardHome";

const WardenDashboard = () => (
    <DashboardHome
        title="Warden Dashboard"
        description="Manage hostel accommodation and student welfare."
        cards={[
            {
                title: "Hostels",
                value: "—",
                description: "Assigned hostels",
            },
            {
                title: "Occupied Beds",
                value: "—",
                description: "Current occupancy",
            },
            {
                title: "Available Beds",
                value: "—",
                description: "Available accommodation",
            },
            {
                title: "Maintenance",
                value: "—",
                description: "Open maintenance requests",
            },
        ]}
    />
);

export default WardenDashboard;