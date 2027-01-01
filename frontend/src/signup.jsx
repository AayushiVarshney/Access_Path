import "./signup.css";
import LoginForm from "./loginForm";

export default function Login_signup({setIsLoggedIn}) {
    return (
        <div className="login text-start">
            <LoginForm setIsLoggedIn={setIsLoggedIn} />
        </div>
    );
}