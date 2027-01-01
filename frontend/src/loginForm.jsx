import "./loginForm.css"
import LoginForm2 from "./LoginForm2"

export default function LoginForm({setIsLoggedIn}) {
    return(
        <>
        <div style={{width:"50%"}}>
        <div style={{display:"flex",marginBottom:"10px"}}>
                <div className="dot"></div>
            <span style={{marginLeft:"20px" , color:"#046403"}}>ACCESS FOR EVERYONE</span>
            </div>

            <h1>Your Journey Without <span style={{color:"#046a1a"}}>Barriers.</span></h1>
            <p className="desc">Sign in to make your journeys smarter,safer and more accessible.</p>
            <LoginForm2 setIsLoggedIn={setIsLoggedIn} />
            </div>
            </>
    )
}