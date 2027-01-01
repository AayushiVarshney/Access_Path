import './routesCard.css';
import { GiPathDistance } from "react-icons/gi";
import { MdAccessTime } from "react-icons/md";

const formatDistance = (distance) => {
  if (distance < 1000) {
    return `${Math.round(distance)} m`;
  }

  return `${(distance / 1000).toFixed(2)} km`;
};

const formatDuration = (duration) => {
  const minutes = Math.round(duration / 60);

  if (minutes < 1) {
    return `${Math.round(duration)} sec`;
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes === 0
    ? `${hours} hr`
    : `${hours} hr ${remainingMinutes} min`;
};


export default function RouteCard({ route, onClick , selected }) {
console.log("RAW DIS :" , route.distance);
console.log("Time : " , route.duration);
console.log("Card route:", route);
const { distance = 0, duration = 0 } = route?.properties?.summary || {};
const km = (distance / 1000).toFixed(1);
const minutes = Math.round(duration / 60);
  return (
    <div className="route-card">

      <div className="route-header">
        <h3 style={{color:route.title=="Route 1"?"#d51d1d":route.title=="Route 2"?"#16a34a":"#f97316"}}>{route.title}</h3>
<div style={{display:"flex" , justifyContent:"space-around"}}>
   {route.fastest && (
    <span className="route-badge">Fastest Route</span>
)}&nbsp;

{route.shortest && (
    <span className="route-badge">Shortest Route</span>
)}
</div>
       

        {route.recommended && (
          <span className="recommended-badge">
            Recommended
          </span>
        )}
      </div>

      <div className="route-info">

       



        <div className="info">
          <h3><GiPathDistance style={{fontSize:"20px" , color:"#ec4808"}}/>&nbsp;&nbsp;{formatDistance(route.distance)}</h3>
          <p>Distance</p>
        </div>

        <div className="info">
          <h3><MdAccessTime style={{fontSize:"20px" , color:"#ec4808"}}/>&nbsp;&nbsp;{formatDuration(route.duration)}</h3>
          <p>Estimated Time</p>
        </div>

      </div>

      <div className="preference-matches">
    <strong style={{color:"#ef0427" , marginBottom:"20px"}}>Preference Matches</strong><br></br>

    {route.preferenceMatches.length > 0 ? (
        route.preferenceMatches.map((match, index) => (
            <span key={index} className="match-badge">
                ✓ {match}
            </span>
        ))
    ) : (
        <p>No confirmed matches for selected preferences.</p>
    )}

    {route.unavailablePreferences?.length > 0 && (
        <div className="unavailable-preferences">
            <strong>Not enough data for:</strong>

            {route.unavailablePreferences.map((item, index) => (
                <span key={index}>
                    {item}
                </span>
            ))}
        </div>
    )}
</div>
<br></br>
      <button
    className={`select-route-btn ${selected ? "selected" : ""}`}
    onClick={onClick}
>
    {selected ? "Route Selected ✓" : "Select Route"}
</button>

    </div>
  );
}

