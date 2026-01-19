import { CourseCard } from "../Components/Coursecard"

export const Courses = ({isEnrolled, enrollCourse, dropCourse}) => {
    const courses = ["Mathematics", "English", "Biology", "Chemistry"]
    

    return (
        <>
            <ul>
                {courses.map((course, index) => {
                    return (
                       <CourseCard key={index} course ={course} addCourse={enrollCourse} dropCourse={dropCourse} isEnrolled={isEnrolled(course)} forCourses={true}/>

                    )
                })}
            </ul>

        </>
    )
}