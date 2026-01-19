import { CourseCard } from "../Components/Coursecard"

export const Enrolled = ({ isEnrolled, enrollCourse, dropCourse, enrolledCourses }) => {
    const defaultEnrollState = enrolledCourses.length < 1

    return (
        <>
            {defaultEnrollState ? <p>No enrolled courses</p> : <ul>
                {enrolledCourses.map((course, index) => {
                    return (
                        <CourseCard key={index} course={course} addCourse={enrollCourse} dropCourse={dropCourse} isEnrolled={isEnrolled(course)} />

                    )
                })}
            </ul>
            }
        </>
    )
}