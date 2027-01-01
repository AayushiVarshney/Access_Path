import { useState, useEffect } from 'react';
import './App.css';
import HomePage from './HomePage';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login_signup from "./signup";
import axios from "axios";
import About from "./About";
import 'bootstrap/dist/css/bootstrap.min.css';
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );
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
    useEffect(() => {
    if (sessionStorage.getItem("signupSuccess") === "true") {
        setToastMessage("Successfully signed up!");
        setShowToast(true);

        sessionStorage.removeItem("signupSuccess");
    }
}, []);
return (
    <BrowserRouter>
        <ToastContainer position="top-center" className="p-3">
            <Toast
                show={showToast}
                onClose={() => setShowToast(false)}
                delay={3000}
                autohide
                bg="success"
            >
                <Toast.Body className="text-white">
                    {toastMessage}
                </Toast.Body>
            </Toast>
        </ToastContainer>

        <Routes>
            <Route
                path="/login"
                element={<Login_signup />}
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