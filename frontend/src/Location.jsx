import "./location.css"
import Form from 'react-bootstrap/Form';
import { FaLocationDot } from "react-icons/fa6";
import Button from 'react-bootstrap/Button';
import { useState , useEffect,useRef } from "react";
import axios from "axios";
import { Modal, ModalBody, ModalFooter } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Alert from 'react-bootstrap/Alert';
import Accessbility from "./Accessibility";


export default function Location({setRoutes , preferences,isLoggedIn,setPreferences,setJourney,setHandleJourney,setSelectedRoute}) {

  const [destination , setDestination] = useState("");
  const [ errorMessage , setErrorMessage]  = useState("");
  const [destinationCoordinates , setDestinationCoordinates] = useState(null);
  const [currentPosition , setCurrentPosition] = useState(null);
  const [showTrialModal, setShowTrialModal] = useState(false);
  const [ showEmptyModal , setShowEmptyModal] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
const [showSuggestions, setShowSuggestions] = useState(false);
const [loadingSuggestions, setLoadingSuggestions] = useState(false);
const searchTimer = useRef(null);

const navigate = useNavigate();
const fetchSuggestions = (query) => {
    clearTimeout(searchTimer.current);

    if (query.trim().length < 3) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
    }

    searchTimer.current = setTimeout(async () => {
        try {
            const response = await axios.get("https://access-path.onrender.com/api/places", {
                params: { q: query }
            });
            setSuggestions(response.data);
            setShowSuggestions(true);
        } catch (error) {
            console.log("Suggestion error:", error.response?.data || error.message);
        }
    }, 400);
};

const handleSelectSuggestion = (suggestion) => {
    clearTimeout(searchTimer.current);
    setDestinationCoordinates({
        longitude: suggestion.longitude,
        latitude: suggestion.latitude
    });
    setDestination(suggestion.full_address);
    setSuggestions([]);
    setShowSuggestions(false);
};


  const findRoutes = async () => {
    setSelectedRoute?.(null);
    setShowSuggestions(false);
    clearTimeout(searchTimer.current);

    if (destination.trim() === "") {
        setShowEmptyModal(true);
        return;
    }
    if (!isLoggedIn && localStorage.getItem("accessPathTrialUsed") === "true") {
        setShowTrialModal(true);
        return;
    }

    // a clicked suggestion is already a real place
    if (!destinationCoordinates) {
        try {
            const res = await axios.get("https://access-path.onrender.com/api/places", {
                params: { q: destination.trim() }
            });
            const words = destination.toLowerCase().split(/[\s,]+/).filter(Boolean);
            const place = res.data.find(p => {
    const text = `${p.name} ${p.full_address}`.toLowerCase();
    return words.some(word => word.length > 2 && text.includes(word));
});

            if (!place) {
               setErrorMessage("We couldn't find that place. Please check the spelling.");
                return;
            }
            setDestinationCoordinates({ longitude: place.longitude, latitude: place.latitude });
        } catch (error) {
            setErrorMessage("Couldn't check the location. Please try again.");
            return;
        }
    }

    setPreferences([]);
setJourney(true);
};

const handleJourney = async () => {
    setShowSuggestions(false);

    if (!destination.trim()) {
        setShowEmptyModal(true);
        return;
    }
    if (!isLoggedIn && localStorage.getItem("accessPathTrialUsed") === "true") {
    setJourney(false);
    setShowTrialModal(true);
    return;
}
    setRoutes([]);


    try {
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            });
        });
        const { latitude, longitude } = position.coords;
        setCurrentPosition([latitude, longitude]);

        // Use the clicked suggestion, otherwise search the typed words
        let coords = destinationCoordinates;

        if (!coords) {
    const search = await axios.get("https://access-path.onrender.com/api/places", {
        params: { q: destination, latitude, longitude }
    });
    const place = search.data[0];

    if (!place) {
        setJourney(false);
        setErrorMessage("Please enter a correct location.");
        return;
    }
    coords = { longitude: place.longitude, latitude: place.latitude };
}

        const response = await axios.get("https://access-path.onrender.com/api/routes", {
            params: {
                latitude,
                longitude,
                endLatitude: coords.latitude,
                endLongitude: coords.longitude,
                preferences: JSON.stringify(preferences)
            }
        });

        setRoutes(response.data.routes);

        if (!isLoggedIn) {
            localStorage.setItem("accessPathTrialUsed", "true");
        }
        setJourney(false);

    } catch (error) {
        console.log("Error:", error.response?.data || error.message);
        setJourney(false);
        setErrorMessage(
            error.code === 1
                ? "Please allow location access to find routes."
                : "Unable to find routes. Please enter a correct location and try again."
        );
    }
};

useEffect(() => {
    setHandleJourney(() => handleJourney);
}, [destination, destinationCoordinates, preferences, isLoggedIn]);



    return(
        <div className="location hero-location-box">
            <Form className="location-form" onSubmit={(e) => { e.preventDefault(); findRoutes(); }}>
      

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Enter destination</Form.Label>
        <div className="destination-wrapper">

    <FaLocationDot className="destination-icon" />

    <Form.Control
        value={destination}
        autoComplete="off"
        className="email"
        onChange={(e) => {
            setDestination(e.target.value);
            setDestinationCoordinates(null);
            fetchSuggestions(e.target.value);
        }}
        onBlur={()=>setShowSuggestions(false)}
        type="text"
        placeholder="Enter destination"
    />

   {showSuggestions && suggestions.length > 0 && (
    <div className="suggestions-list">
        {suggestions.map((suggestion) => (
            <div
                key={suggestion.id}
                className="suggestion-item"
                onMouseDown={(e) => {
                    e.preventDefault();
                    console.log("SUGGESTION CLICKED:", suggestion);
                    handleSelectSuggestion(suggestion);
                }}
            >
                <FaLocationDot />
                <div>
                    <strong>{suggestion.name}</strong>
                    <small>{suggestion.full_address}</small>
                </div>
            </div>
        ))}
    </div>
)}

</div>
      </Form.Group>
      
    </Form>
   <Button
    variant="success"
    className="find-routes-btn"
    onClick={() => {
        console.log("clicked");
        findRoutes();
    }}
>
    Find Routes
</Button>



    <Modal
    show={showEmptyModal}
    onHide={()=> setShowEmptyModal(false)}
    centered>
        <Modal.Body>
            <Alert variant="danger" onClose={()=>setShowEmptyModal(false)}  dismissible>
        <Alert.Heading >Missing Information!</Alert.Heading>
        <p>
          Please enter your Destination Location.
        </p>
      </Alert>
        </Modal.Body>
    </Modal>


      <Modal
    show={showTrialModal}
    onHide={() => setShowTrialModal(false)}
    centered>
    <Modal.Header closeButton>
        <Modal.Title className="modal-title">Free Trial Completed</Modal.Title>
    </Modal.Header>

    <Modal.Body>
        You've used your free route search. Please login or create an account to continue using AccessPath.
    </Modal.Body>

    <Modal.Footer>
        <Button className="login_button"
            variant="outline-success"
            onClick={() => navigate("/login")}
        >
            Login
        </Button>

        <Button
        className="signup_button"
            variant="success"
            onClick={() => navigate("/login")}
        >
            Signup
        </Button>
    </Modal.Footer>
</Modal>
<Modal show={errorMessage !== ""} onHide={() => setErrorMessage("")} centered>
    <Modal.Body>
        <Alert variant="danger" onClose={() => setErrorMessage("")} dismissible>
            {errorMessage}
        </Alert>
    </Modal.Body>
</Modal>
        </div>

      
    )
}