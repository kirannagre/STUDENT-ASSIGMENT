import { useContext } from "react";
import { CourseContext } from "../context/CourseContext";

const CourseList = () => {
  const { state, dispatch } = useContext(CourseContext);

  return (
    <div className="box">
      <h2>All Courses</h2>

      {state.courses.map(course => (
        <div key={course.id} className="course">
          <span>{course.name}</span>

          {course.enrolled ? (
            <button
              className="drop"
              onClick={() => dispatch({ type: "DROP", payload: course.id })}
            >
              Drop
            </button>
          ) : (
            <button
              onClick={() => dispatch({ type: "ENROLL", payload: course.id })}
            >
              Enroll
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default CourseList;
