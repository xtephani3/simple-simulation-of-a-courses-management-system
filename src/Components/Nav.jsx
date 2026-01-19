import { Link } from "react-router-dom"

export const Nav = ({enrolledCoursesCount}) => {
    return (
        <nav>
            <Link to="/">| Home |</Link>
            <Link to="/enrolled">Enrolled ({enrolledCoursesCount}) |</Link>
            <Link to="/courses">Courses |</Link>
        </nav>
    )
}