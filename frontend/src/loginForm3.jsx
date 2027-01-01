import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import "./loginForm3.css";
import { LuMail } from "react-icons/lu";
import { RiLockPasswordFill } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';

export default function LoginForm3() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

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
                alert(data.message);
                return;
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem(
                'user',
                JSON.stringify(data.user)
            );

            // alert("Login successful!");
           navigate("/");
           window.location.reload();

        } catch (error) {
            console.log("Login error:", error);
            alert("Something went wrong!");
        }
    };

        return (
        <Form onSubmit={handleLogin}>
            <Form.Group className="mb-3">
                <Form.Label>Email address</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><LuMail /></span>
                    <Form.Control type="email" placeholder="name@example.com" className="email"
                        value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><RiLockPasswordFill /></span>
                    <Form.Control type="password" placeholder="Enter your password" className="email"
                        value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
            </Form.Group>

            <Button variant="success" type="submit">Login</Button>
        </Form>
    );
}