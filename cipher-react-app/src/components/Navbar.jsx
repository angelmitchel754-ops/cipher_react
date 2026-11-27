import { NavLink } from "react-router-dom";
function Navbar(){
    return(
         <nav className="site-nav" aria-label="Main navigation">
            <div className="nav-inner">
                <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/" end>Home</NavLink>
                <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/students">Students</NavLink>
                <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/courses">Courses</NavLink>
                <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/contact">Contact</NavLink>
            </div>
         </nav>
    );
}
export default Navbar;