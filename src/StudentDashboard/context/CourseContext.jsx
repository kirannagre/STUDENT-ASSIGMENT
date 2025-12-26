import { createContext, useReducer, useEffect } from "react";

export const CourseContext = createContext();

const initialState = {
  courses: [
    { id: 1, name: "Mathematics", enrolled: false },
    { id: 2, name: "Physics", enrolled: false },
    { id: 3, name: "Chemistry", enrolled: false }
  ]
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ENROLL":
      return {
        courses: state.courses.map(course =>
          course.id === action.payload
            ? { ...course, enrolled: true }
            : course
        )
      };

    case "DROP":
      return {
        courses: state.courses.map(course =>
          course.id === action.payload
            ? { ...course, enrolled: false }
            : course
        )
      };

    case "LOAD":
      return action.payload;

    default:
      return state;
  }
};

export const CourseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("courses");
    if (saved) dispatch({ type: "LOAD", payload: JSON.parse(saved) });
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(state));
  }, [state]);

  return (
    <CourseContext.Provider value={{ state, dispatch }}>
      {children}
    </CourseContext.Provider>
  );
};
