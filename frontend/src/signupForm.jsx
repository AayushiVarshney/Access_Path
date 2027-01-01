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
    const [errors , setErrors] = useState({});
    const [showToast, setShowToast] = useState(false);
 const navigate = useNavigate();
    const handleSignup = async (e) => {
        e.preventDefault();
        if(!validateForm()){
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
localStorage.setItem('user', JSON.stringify(data.user));

sessionStorage.setItem("signupSuccess", "true");
navigate("/");

        } catch (error) {
            console.log("Signup error:", error);
            alert("Something went wrong!");
        }
    };

    const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
        newErrors.name = "Please enter your full name.";
    }

    if (!email.trim()) {
        newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
        newErrors.password = "Please enter a password.";
    } else if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)
    ) {
        newErrors.password =
            "Password must contain 8 characters, uppercase, lowercase, number and special character.";
    }

    if (!confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
};

        return (
            <>
          
            
            
        <Form noValidate onSubmit={handleSignup}>
            <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><MdOutlineDriveFileRenameOutline /></span>
                    <Form.Control
    type="text"
    placeholder="Enter your full name"
    className="email"
    value={name}
    isInvalid={!!errors.name}
    onChange={(e) => {
        setName(e.target.value);
        setErrors(prev => ({ ...prev, name: "" }));
    }}
/>


                </div>
                <Form.Control.Feedback type="invalid" className="d-block">
    {errors.name}
</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Email address</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><LuMail /></span>
                    <Form.Control
    type="email"
    placeholder="name@example.com"
    className="email"
    value={email}
    isInvalid={!!errors.email}
    onChange={(e) => {
        setEmail(e.target.value);
        setErrors(prev => ({ ...prev, email: "" }));
    }}
/>


                </div>
                <Form.Control.Feedback type="invalid" className="d-block">
    {errors.email}
</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><RiLockPasswordFill /></span>
                  <Form.Control
    type="password"
    placeholder="Enter your password"
    className="email"
    value={password}
    isInvalid={!!errors.password}
    onChange={(e) => {
        setPassword(e.target.value);
        setErrors(prev => ({ ...prev, password: "" }));
    }}
/>


                </div>
                <Form.Control.Feedback type="invalid" className="d-block">
    {errors.password}
</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Confirm Password</Form.Label>
                <div className="inputWrap">
                    <span className="fieldIcon"><GiConfirmed /></span>
                   <Form.Control
    type="password"
    placeholder="Confirm your password"
    className="email"
    value={confirmPassword}
    isInvalid={!!errors.confirmPassword}
    onChange={(e) => {
        setConfirmPassword(e.target.value);
        setErrors(prev => ({ ...prev, confirmPassword: "" }));
    }}
/>


                </div>
                <Form.Control.Feedback type="invalid" className="d-block">
    {errors.confirmPassword}
</Form.Control.Feedback>
            </Form.Group>

            <Button variant="success" type="submit">Signup</Button>
        </Form>
        </>
    );
}