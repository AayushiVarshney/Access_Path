import { useState, useEffect } from 'react';
import './App.css';
import HomePage from './HomePage';
import { BrowserRouter, Routes, Route,useLocation } from "react-router-dom";
import Login_signup from "./signup";
import axios from "axios";
import About from "./About";
import 'bootstrap/dist/css/bootstrap.min.css';
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

function SignupWatcher({ onSignup, onLogin, onLogout }) {
    const location = useLocation();

    useEffect(() => {
        if (sessionStorage.getItem("logoutSuccess") === "true") {
    sessionStorage.removeItem("logoutSuccess");
    onLogout();
}
        if (sessionStorage.getItem("signupSuccess") === "true") {
            sessionStorage.removeItem("signupSuccess");
            onSignup();
        }
        if (sessionStorage.getItem("loginSuccess") === "true") {
            sessionStorage.removeItem("loginSuccess");
            onLogin();
        }
    }, [location]);

    return null;
}

function App() {
    console.log("App component is rendering!");
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
    const [showToast, setShowToast] = useState(false);
const [toastMessage, setToastMessage] = useState("");

    useEffect(() => {
        axios.get('https://access-path.onrender.com/api/test')
            .then(response => {
                console.log(response.data);
            })
            .catch(error => {
                console.log("Error : ", error);
            });
    }, []);
   
return (
    <BrowserRouter>
    <SignupWatcher
    onSignup={() => {
        setToastMessage("Successfully signed up!");
        setShowToast(true);
    }}
    onLogin={() => {
        setToastMessage("Login successful!");
        setShowToast(true);
    }}
    onLogout={() => {
    setToastMessage("You have logged out of your account.");
    setShowToast(true);
}}
/>
       <ToastContainer position="top-center" containerPosition="fixed" className="p-3" style={{ zIndex: 9999 }}>
            <Toast
    show={showToast}
    onClose={() => setShowToast(false)}
    delay={3000}
    autohide
    className="app-toast"
>
    <Toast.Body>{toastMessage}</Toast.Body>
</Toast>
        </ToastContainer>

        <Routes>
            <Route
                path="/login"
                element={<Login_signup setIsLoggedIn={setIsLoggedIn} />}
            />

            <Route
                path="/"
                element={
                    <HomePage
                        isLoggedIn={isLoggedIn}
                        setIsLoggedIn={setIsLoggedIn}
                    />
                }
            />

            <Route
                path="/about"
                element={
                    <About
                        isLoggedIn={isLoggedIn}
                        setIsLoggedIn={setIsLoggedIn}
                    />
                }
            />
        </Routes>
    </BrowserRouter>
    
);;
}

export default App;