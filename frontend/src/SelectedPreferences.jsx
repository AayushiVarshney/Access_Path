import Button from "react-bootstrap/Button";
import "./selectedPreferences.css";
import { AiOutlinePlus } from "react-icons/ai";
import { FaWheelchair } from "react-icons/fa";
import { TiTick } from "react-icons/ti";
import { GiPencil } from "react-icons/gi";

export default function SelectedPreferences({ preferences, setJourney }) {

    const preferenceLabels = {
        "avoid-stairs": "Avoid stairs",
        "prefer-ramps": "Prefer ramps",
        "avoid-steep-slopes": "Avoid steep slopes",
        "prefer-smooth-surfaces": "Prefer smooth surfaces",
        "tactile-paving": "Tactile paving",
        "visual-crossing-signals": "Visual crossing signals",
        "well-lit-routes": "Well-lit routes",
        "shorter-routes": "Shorter routes"
    };

    return (
        <section className="selected-preferences">

            <div className="preferences-header">
                <div className="preferences-heading">
                    <div className="preferences-icon"><FaWheelchair /></div>

                    <div>
                        <h5>Your Accessibility Preferences</h5>
                        <p>Personalised to make your journey more comfortable.</p>
                    </div>
                </div>

                <span className="preference-count">
                    {preferences.length} Selected
                </span>
            </div>

            <div className="preferences-content">

                {preferences.length > 0 ? (
                    <div className="selected-preference-list">
                        {preferences.map((item) => (
                            <span key={item} className="selected-preference">
                                <span className="preference-check"><TiTick style={{fontSize:"20px"}} /></span>
                                {preferenceLabels[item] || item}
                            </span>
                        ))}
                    </div>
                ) : (
                    <div className="no-preferences">
                        <span><AiOutlinePlus /></span>
                        <p>No accessibility preferences selected yet.</p>
                    </div>
                )}

            </div>

            <div className="preferences-footer">
                <span className="preferences-note">
                    You can update these preferences anytime.
                </span>

                <Button
                    className="edit-preferences-btn"
                    onClick={() => setJourney(true)}
                >
                    <GiPencil /> &nbsp; Edit Preferences
                </Button>
            </div>

        </section>
    );
}