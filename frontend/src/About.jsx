import "./About.css";
import {LuUsers,LuSettings2,LuRoute,LuHeart,LuTarget,LuMapPin,LuArrowRight,LuAccessibility, LuEye,LuEar,LuFootprints,LuLeaf} from "react-icons/lu";
import Navbar from "./navbar"
import { FaBlind } from "react-icons/fa";
import { FaWheelchairMove } from "react-icons/fa6";

export default function About({isLoggedIn , setIsLoggedIn}) {
    const features = [
        {
            icon: <LuUsers />,
            title: "Navigation for Everyone",
            description: "Routes designed around different needs and abilities."
        },
        {
            icon: <LuSettings2 />,
            title: "Personalized Preferences",
            description: "Choose what matters most for your journey."
        },
        {
            icon: <LuRoute />,
            title: "Smarter Route Comparison",
            description: "Compare routes before deciding where to go."
        },
        {
            icon: <LuHeart />,
            title: "Inclusive Communities",
            description: "Making everyday journeys more accessible."
        }
    ];

    const audiences = [
        { icon: <LuAccessibility />, title: "Wheelchair Users" },
        { icon: <LuUsers />, title: "Elderly People" },
        { icon: <LuEye />, title: "Visually Impaired" },
        { icon: <LuEar />, title: "Hearing Impaired" },
        { icon: <LuFootprints />, title: "Everyday Pedestrians" }
    ];

    return (
        
        <div className="about-page">
            <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>

            
            <section className="about-hero">
                <div className="hero-content">
                    <span className="about-tag">
                        <LuLeaf /> About AccessPath
                    </span>

                    <h1>
                        Making Every Journey
                        <span> Accessible.</span>
                    </h1>

                    <p>
                        AccessPath helps you find routes that work
                        for you — because everyone deserves to
                        move freely.
                    </p>

                    <a href="/" className="about-button">
                        Explore AccessPath <LuArrowRight />
                    </a>
                </div>

                <div className="hero-visual">
                    <div className="hero-circle circle-one"></div>
                    <div className="hero-circle circle-two"></div>

                    <div className="hero-route">
                        <LuMapPin className="hero-pin" />
                        <div className="route-line"></div>
                        <LuMapPin className="hero-pin second-pin" />
                    </div>

                    <div className="hero-people">
                        
                        <span>{<FaBlind/>}</span>
                        <span>{<FaWheelchairMove/>}</span>
                    </div>

                    <div className="hero-leaf">
                        <LuLeaf />
                    </div>
                </div>
            </section>

           
            <section className="mission-section">
                <div className="mission-icon">
                    <LuTarget />
                </div>

                <div>
                    <h2>Our Mission</h2>
                    <p>
                        To make navigation more inclusive by helping
                        everyone choose routes according to their needs.
                    </p>
                </div>
            </section>

            
            <section className="about-features">
                <div className="section-heading">
                    <span></span>
                    <h2>Why <strong>AccessPath?</strong></h2>
                    <span></span>
                </div>

                <div className="feature-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">
                                {feature.icon}
                            </div>

                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

           
            <section className="audience-section">
                <div className="section-heading">
                    <span></span>
                    <h2>Who Is It For?</h2>
                    <span></span>
                </div>

                <div className="audience-grid">
                    {audiences.map((person, index) => (
                        <div className="audience-card" key={index}>
                            <div className="audience-icon">
                                {person.icon}
                            </div>
                            <h3>{person.title}</h3>
                        </div>
                    ))}
                </div>
            </section>

          
            <section className="vision-section">
                <div className="vision-content">
                    <span className="vision-tag">
                        <LuLeaf /> Our Vision
                    </span>

                    <h2>A World Without Barriers.</h2>

                    <p>
                        We envision a world where accessibility
                        is a part of every journey, not an exception.
                    </p>
                </div>

                <div className="vision-decoration">
                    <LuAccessibility />
                    <LuHeart />
                </div>
            </section>

         
            <footer className="about-footer">
                <p>
                    <LuLeaf /> AccessPath — Every Journey Matters.
                </p>
            </footer>

        </div>
    );
}