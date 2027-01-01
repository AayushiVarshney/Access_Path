import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import "./loginForm3.css";
import { LuMail } from "react-icons/lu";
import { RiLockPasswordFill } from "react-icons/ri";

export default function LoginForm3({setIsLoggedIn}) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});


    const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
        newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newErrors.email = "Please enter a valid email address.";
    }
    if (!password) {
        newErrors.password = "Please enter your password.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        try {
            const response = await fetch(
                'https://access-path.onrender.com/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
               setErrors({ password: data.message });
                return;
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem(
                'user',
                JSON.stringify(data.user)
            );
            setIsLoggedIn(true);

            // alert("Login successful!");
           sessionStorage.setItem("loginSuccess", "true");
window.location.assign("/");

        } catch (error) {
            console.log("Login error:", error);
            alert("Something went wrong!");
        }
    };

        return (
        <Form noValidate onSubmit={handleLogin}>
            <Form.Group className="mb-3">
    <Form.Label>Email address</Form.Label>
    <div className="inputWrap">
        <span className="fieldIcon"><LuMail /></span>
        <Form.Control type="email" placeholder="name@example.com" className="email"
            value={email}
            isInvalid={!!errors.email}
            onChange={(e) => {
                setEmail(e.target.value);
                setErrors(prev => ({ ...prev, email: "" }));
            }} />
    </div>

    
    <Form.Control.Feedback type="invalid" className="d-block">
        {errors.email}
    </Form.Control.Feedback>
</Form.Group>

<Form.Group className="mb-3">
    <Form.Label>Password</Form.Label>
    <div className="inputWrap">
        <span className="fieldIcon"><RiLockPasswordFill /></span>
        <Form.Control type="password" placeholder="Enter your password" className="email"
            value={password}
            isInvalid={!!errors.password}
            onChange={(e) => {
                setPassword(e.target.value);
                setErrors(prev => ({ ...prev, password: "" }));
            }} />
    </div>

   
    <Form.Control.Feedback type="invalid" className="d-block">
        {errors.password}
    </Form.Control.Feedback>
</Form.Group>

            <Button variant="success" type="submit">Login</Button>
        </Form>
    );
}