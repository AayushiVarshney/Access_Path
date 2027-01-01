import "./accessbility.css";
import AccessCards from "./accessCards"
import { Gi3dStairs } from "react-icons/gi";
import { FaWheelchair } from "react-icons/fa6";
import { PiWaveTriangleLight } from "react-icons/pi";
import { TbGridDots } from "react-icons/tb";
import { MdWaves } from "react-icons/md";
import { PiTrafficSignal } from "react-icons/pi";
import { HiOutlineLightBulb } from "react-icons/hi";
import { LiaRouteSolid } from "react-icons/lia";
import { useState } from "react";
import Button from 'react-bootstrap/Button';

export default function Accessbility({preferences , setPreferences}) {
    
    const handlePreferenceChange = (id) => {
    setPreferences((prev) =>
        prev.includes(id)
            ? prev.filter((item) => item !== id)
            : [...prev, id]
    );
};
console.log(preferences);
    return(
       <div className="access text-start">
       <h3 style={{color:"#185c02"}}>What matters on your journey?</h3>
       <p  style={{color:"#8e8787"}}>Choose the features that makes your journey comfortable.</p>
       <div className="accesss">
        <AccessCards icon={<Gi3dStairs/>} title="Avoid stairs" checked={preferences.includes("avoid-stairs")} onChange={()=> handlePreferenceChange("avoid-stairs")}/>
        <AccessCards icon={<FaWheelchair/>} title="Prefer ramps" checked={preferences.includes("prefer-ramps")} onChange={()=> handlePreferenceChange("prefer-ramps")}/>
        <AccessCards icon={<PiWaveTriangleLight/>} title="Avoid steep slopes" checked={preferences.includes("avoid-steep-slopes")} onChange={()=> handlePreferenceChange("avoid-steep-slopes")}/>
        <AccessCards icon={<MdWaves/>} title="Prefer smooth surfaces" checked={preferences.includes("prefer-smooth-surfaces")} onChange={()=> handlePreferenceChange("prefer-smooth-surfaces")}/>
        <AccessCards icon={<TbGridDots/>} title="Tactile paving" checked={preferences.includes("tactile-paving")} onChange={()=> handlePreferenceChange("tactile-paving")}/>
        <AccessCards icon={<PiTrafficSignal/>} title="Visual crossing signals" checked={preferences.includes("visual-crossing-signals")} onChange={()=> handlePreferenceChange("visual-crossing-signals")}/>
        <AccessCards icon={<HiOutlineLightBulb/>} title="Well-lit routes" checked={preferences.includes("well-lit-routes")} onChange={()=> handlePreferenceChange("well-lit-routes")}/>
        <AccessCards icon={<LiaRouteSolid/>} title="Shorter routes" checked={preferences.includes("shorter-routes")} onChange={()=> handlePreferenceChange("shorter-routes")}/>
       </div>
       </div>
    )
}