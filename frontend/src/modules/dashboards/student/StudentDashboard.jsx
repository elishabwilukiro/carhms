import DashboardHome from "../../../components/common/DashboardHome";

const StudentDashboard = () => (
    <DashboardHome
        title="Student Dashboard"
        description="Access your academic and student services."
        cards={[
            {
                title: "Registered Courses",
                value: "—",
                description: "Your registered courses",
            },
            {
                title: "GPA",
                value: "—",
                description: "Current academic GPA",
            },
            {
                title: "Attendance",
                value: "—",
                description: "Your attendance records",
            },
            {
                title: "Fee Balance",
                value: "—",
                description: "Outstanding fee balance",
            },
        ]}
    />
);

export default StudentDashboard;