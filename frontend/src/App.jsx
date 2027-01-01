import { useState, useEffect } from 'react';
import './App.css';
import HomePage from './HomePage';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login_signup from "./signup";
import axios from "axios";
import About from "./About";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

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
    );
}

export default App;