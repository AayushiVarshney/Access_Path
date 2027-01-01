import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './navbar.css';

import { FaLocationDot } from "react-icons/fa6";
import Button from 'react-bootstrap/Button';
import { useNavigate, useLocation, Link } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import {useState} from "react";


export default function NavBar({ isLoggedIn, setIsLoggedIn }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

const confirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.setItem("logoutSuccess", "true"); 
    setShowLogoutModal(false);
    setIsLoggedIn(false);
    navigate("/");
};

    return (
        <div className="navibar">

           
            <div className="nav-brand" onClick={() => navigate("/")}>
                <FaLocationDot className="nav-logo" />
                <h4>AccessPath</h4>
            </div>

           
            <div className="navitabs">
                <Navbar>
                    <Container>
                        <Nav className="nav-links">
                            <Nav.Link as={Link} to="/" className={location.pathname === "/" ? "active" : ""}>
                                Home
                            </Nav.Link>

                            <Nav.Link as={Link} to="/about" className={location.pathname === "/about" ? "active" : ""}>
                                About Us
                            </Nav.Link>

                            <Nav.Link as={Link} to="/report" className={location.pathname === "/report" ? "active" : ""}>
                                Report a Barrier
                            </Nav.Link>
                        </Nav>
                    </Container>
                </Navbar>
            </div>

        
            <div className="nav-action">
                {isLoggedIn ? (
                    <Button className="logout-btn" onClick={() => setShowLogoutModal(true)}>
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
<Modal show={showLogoutModal} onHide={() => setShowLogoutModal(false)} centered>
    <Modal.Body>Are you sure you want to log out?</Modal.Body>
    <Modal.Footer>
        <Button variant="outline-secondary" onClick={() => setShowLogoutModal(false)}>
            No
        </Button>
        <Button variant="success" onClick={confirmLogout}>
            Yes
        </Button>
    </Modal.Footer>
</Modal>
        </div>
    );
}