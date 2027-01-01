import NavBar from "./navbar";
import Hero from "./Hero";
import Location from "./Location";
import SelectedPreferences from "./SelectedPreferences";
import Map from "./Map";
import RouteComparison from "./Routes";
import { useState , useEffect } from "react";
import {Modal , Button} from "react-bootstrap";
import Accessbility from "./Accessibility";

export default function HomePage({isLoggedIn , setIsLoggedIn}) {
     const [ routes , setRoutes] = useState([]);
     const [selectedRoute, setSelectedRoute] = useState(null);
     const [preferences, setPreferences] = useState([]);
     const [journey, setJourney] = useState(false);
     const [handleJourney , setHandleJourney] = useState(()=>{});
       


    return(
        <div>
        <NavBar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>
        <div style={{height:"3200px" , backgroundColor:"#f2f6f8"}}>
            <Hero>
            <Location setRoutes={setRoutes} preferences={preferences}  isLoggedIn={isLoggedIn} setPreferences={setPreferences} setJourney={setJourney} setHandleJourney={setHandleJourney} setSelectedRoute={setSelectedRoute} />
            </Hero>
            <SelectedPreferences preferences={preferences} setJourney={setJourney} handleJourney={handleJourney}/>
            
<Modal
    dialogClassName="modal-access"
    show={journey}
    onHide={()=> setJourney(false)}
    centered>
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
            <Accessbility preferences={preferences} setPreferences={setPreferences}/>
           
        </Modal.Body>
        <Modal.Footer>
    <Button variant="success" onClick={()=>{
        setJourney(false);
        handleJourney?.();
    }}>Find Routes</Button>
</Modal.Footer>
    </Modal>
             <RouteComparison routes={routes} selectedRoute={selectedRoute} setSelectedRoute={setSelectedRoute}/>
                 <Map routes={routes} selectedRoute={selectedRoute} />
                

        </div>
        
        </div>
    )
}