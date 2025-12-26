import { useContext } from "react";
import { CourseContext } from "../context/CourseContext";

const EnrolledCourses = () => {
  const { state } = useContext(CourseContext);

  const enrolledCourses = state.courses.filter(c => c.enrolled);

  return (
    <div className="box">
      <h2>Enrolled Courses</h2>

      {enrolledCourses.length === 0 ? (
        <p>No courses enrolled</p>
      ) : (
        <ul>
          {enrolledCourses.map(course => (
            <li key={course.id}>{course.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EnrolledCourses;
