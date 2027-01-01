import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import { LuMail } from "react-icons/lu";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { GiConfirmed } from "react-icons/gi";
import "./signup.css";
import { useNavigate } from 'react-router-dom';

export default function SignupForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
 const navigate = useNavigate();
    const handleSignup = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
        
            const response = await fetch(
                'https://access-path.onrender.com/api/auth/signup',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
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

            // alert("Signup successful!");
            navigate("/");
           window.location.reload();

        } catch (error) {
            console.log("Signup error:", error);
            alert("Something went wrong!");
        }
    };

        return (
        <Form onSubmit={handleSignup}>
            <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><MdOutlineDriveFileRenameOutline /></span>
                    <Form.Control type="text" placeholder="Enter your full name" className="email"
                        value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
            </Form.Group>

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

            <Form.Group className="mb-3">
                <Form.Label>Confirm Password</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><GiConfirmed /></span>
                    <Form.Control type="password" placeholder="Confirm your password" className="email"
                        value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                </div>
            </Form.Group>

            <Button variant="success" type="submit">Signup</Button>
        </Form>
    );
}