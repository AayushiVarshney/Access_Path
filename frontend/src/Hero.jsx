import "./Hero.css";
import { TbLocationPin } from "react-icons/tb";
import { FaBookOpen,FaWheelchair } from "react-icons/fa";

export default function Hero({ children }) {
    return (
        <section className="hero">

            <div className="hero-content">

                <span className="hero-tag">
                    <span className="hero-tag-dot"></span>
                    ACCESSIBLE ROUTE NAVIGATION
                </span>

                <h1>
                    Navigate Without
                    <span> Barriers.</span>
                </h1>

                <p>
                    Discover routes designed around your accessibility
                    needs. Travel with greater comfort, confidence
                    and independence.
                </p>

                <div className="hero-location">
                    {children}
                </div>

                <div className="hero-features">
                    <span><FaWheelchair style={{color:"blue" , marginBottom:"2px"}}/>&nbsp; Accessibility preferences</span>
                    <span><FaBookOpen style={{color:"blue" , marginBottom:"2px"}}/>&nbsp; Compare routes</span>
                    <span><TbLocationPin style={{color:"blue" , marginBottom:"2px"}}/>&nbsp; Live location</span>
                </div>

            </div>

        </section>
    );
}