import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './navbar.css';

import { FaLocationDot } from "react-icons/fa6";
import Button from 'react-bootstrap/Button';
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function NavBar({ isLoggedIn, setIsLoggedIn }) {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className="navibar">

            {/* Logo */}
            <div className="nav-brand" onClick={() => navigate("/")}>
                <FaLocationDot className="nav-logo" />
                <h4>AccessPath</h4>
            </div>

            {/* Navigation links */}
            <div className="navitabs">
                <Navbar>
                    <Container>
                        <Nav className="nav-links">
                            <Nav.Link
                                as={Link}
                                to="/"
                                className={location.pathname === "/" ? "active" : ""}
                            >
                                Home
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/about"
                                className={location.pathname === "/about" ? "active" : ""}
                            >
                                About Us
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/report"
                                className={location.pathname === "/report" ? "active" : ""}
                            >
                                Report a Barrier
                            </Nav.Link>
                        </Nav>
                    </Container>
                </Navbar>
            </div>

            {/* Authentication button */}
            <div className="nav-action">
                {isLoggedIn ? (
                    <Button
                        className="logout-btn"
                        onClick={() => {
                            localStorage.removeItem("token");
                            localStorage.removeItem("user");
                            setIsLoggedIn(false);
                            navigate("/");
                        }}
                    >
                        Logout
                    </Button>
                ) : (
                    <Button
                        className="get-started-btn"
                        onClick={() => navigate("/login")}
                    >
                        Get Started
                    </Button>
                )}
            </div>

        </div>
    );
}