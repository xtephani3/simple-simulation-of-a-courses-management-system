export const CourseCard = ({ course, addCourse, dropCourse, isEnrolled, forCourses }) => {
    return (
        <div>
            <p>{course}</p>
            {isEnrolled ? forCourses ? <p>Enrolled</p> : <button onClick={()=> dropCourse(course)}>delete course</button> : <button onClick={() => addCourse(course)}>enroll course</button>}

        </div>
    )
}