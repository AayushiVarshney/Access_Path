import "./loginForm2.css";
import { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { Intro1, Intro2 } from "./Intro1";
import Button from "react-bootstrap/Button";
import LoginForm3 from "./loginForm3";
import SignupForm from "./signupForm";

export default function LoginForm2({setIsLoggedIn}) {
    const [option, setOption] = useState("login");

    return (
        <div className="loginForm2">
            <div style={{ display: "flex" }}>
                <FaLocationDot style={{ color: "#046424", fontSize: "42px", marginRight: "10px" }} />
                <div>
                    <h5 className="mb-0">AccessPath</h5>
                    <p style={{ color: "#716e6e" }}>Navigate Without Barriers.</p>
                </div>
            </div>

            {option === "login" ? <Intro1 /> : <Intro2 />}

            <div className="button">
                <Button className={option === "login" ? "Button bgwhite" : "Button"}
                    onClick={() => setOption("login")}>Login</Button>
                <Button className={option === "signup" ? "Button bgwhite" : "Button"}
                    onClick={() => setOption("signup")}>Signup</Button>
            </div>

            <div className="form">
                {option === "login" ? <LoginForm3 setIsLoggedIn={setIsLoggedIn} /> : <SignupForm setIsLoggedIn={setIsLoggedIn} />}
            </div>
        </div>
    );
}