import { CourseProvider } from "../context/CourseContext";
import CourseList from "./components/CourseList";
import EnrolledCourses from "../components/EnrolledCourses";
import "../styles/dashboard.css";

const Dashboard = () => {
  return (
    <CourseProvider>
      <div className="dashboard">
        <CourseList />
        <EnrolledCourses />
      </div>
    </CourseProvider>
  );
};

export default Dashboard;
