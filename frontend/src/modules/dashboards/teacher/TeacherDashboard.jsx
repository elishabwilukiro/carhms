import DashboardHome from "../../../components/common/DashboardHome";

const TeacherDashboard = () => (
    <DashboardHome
        title="Teacher Dashboard"
        description="Manage teaching activities and academic records."
        cards={[
            {
                title: "My Courses",
                value: "—",
                description: "Assigned courses",
            },
            {
                title: "My Students",
                value: "—",
                description: "Students in assigned classes",
            },
            {
                title: "Attendance",
                value: "—",
                description: "Attendance records",
            },
            {
                title: "Results",
                value: "—",
                description: "Academic results",
            },
        ]}
    />
);

export default TeacherDashboard;