import { Routes, Route } from "react-router-dom"
import { Home } from "./Pages/Home"
import { Enrolled } from "./Pages/Enrolled"
import { Courses } from "./Pages/Courses"
import { Nav } from "./Components/Nav"
import { useState } from "react"


function App() {
  const [enrolledCourses, setEnrolledCourses] = useState([])

  function enrollCourse(course) {
    setEnrolledCourses([...enrolledCourses, course])
    
  }

  function isEnrolled(course) {
    return enrolledCourses.includes(course)
  }

  function dropCourse(course) {
   const newCourses = enrolledCourses.filter((enrolledCourse) => course != enrolledCourse)
   setEnrolledCourses(newCourses)

  }
  return (
    <>
      <Nav enrolledCoursesCount={enrolledCourses.length} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/enrolled' element={<Enrolled isEnrolled={isEnrolled} enrollCourse={enrollCourse} dropCourse={dropCourse} enrolledCourses={enrolledCourses} />} />
        <Route path='/courses' element={<Courses isEnrolled={isEnrolled} enrollCourse={enrollCourse} dropCourse={dropCourse} />} />
      </Routes>
    </>
  ) 
}

export default App
