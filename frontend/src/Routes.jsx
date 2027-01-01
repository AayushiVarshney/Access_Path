import RouteCard from './routeCard';
import './routes.css';
import {useEffect} from 'react';

export default function RouteComparison({routes,selectedRoute,setSelectedRoute}) {

const fastestRoute = routes.length > 0
    ? routes.reduce((fastest, current) =>
        current.properties.summary.duration <
        fastest.properties.summary.duration
            ? current
            : fastest
    )
    : null;

const shortestRoute = routes.length > 0
    ? routes.reduce((shortest, current) =>
        current.properties.summary.distance <
        shortest.properties.summary.distance
            ? current
            : shortest
    )
    : null;
  const formattedRoutes = routes.map((route, index) => ({
    id: index + 1,
    title: `Route ${index + 1}`,
    fastest: route === fastestRoute,
    shortest: route === shortestRoute,
    distance: route.properties.summary.distance,
    duration: route.properties.summary.duration,
    geometry: route.geometry,
    preferenceMatches: route.preferenceMatches ?? [],
    unavailablePreferences: route.unavailablePreferences ?? [],
    recommended: false
}));
console.log("MATCH:", routes[0]?.preferenceMatches, routes[0]?.unavailablePreferences);
useEffect(() => {
    setSelectedRoute(null);
}, [routes, setSelectedRoute]);
console.log("ROUTE CARDS:", routes.length);
  return (
    <div className="route-comparison">

      <h2>Compare Your Routes</h2>

      <p>Choose the route that best suits your preferences.</p>

      <div className="route-list">

        {formattedRoutes.map((route) => (

          <RouteCard
            key={`${routes[0]?.properties?.summary?.distance}-${route.id}`}
            route={route}
            selected={selectedRoute===route.id}
            onClick={() => {
    if (selectedRoute === route.id) {
        setSelectedRoute(null);
    } else {
        setSelectedRoute(route.id);
    }
}}
          />

        ))}

      </div>

      {selectedRoute !== null && (
        <p>Selected Route: {selectedRoute}</p>
      )}

    </div>
  );
}

