import { Link } from "react-router-dom";

function Header(){
    return(
        <header className="site-header">
            <div className="header-inner">
                <Link className="brand" to="/" aria-label="Cipher Academy home">
                    <span className="brand-mark" aria-hidden="true">C.</span>
                    <span>
                        <span className="brand-name">Cipher Academy</span>
                        <span className="brand-caption">Learning, managed with care</span>
                    </span>
                </Link>
                <p className="header-note">Student Management System</p>
            </div>
        </header>
    );
}
export default Header;