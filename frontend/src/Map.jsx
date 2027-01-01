import "./Map.css";
import "leaflet/dist/leaflet.css";
import {
    MapContainer,
    TileLayer,
    GeoJSON,
    Marker,
    Popup,
    useMap
} from "react-leaflet";
import L from "leaflet";
import { useState, useRef, useEffect } from "react";

const createPinIcon = (color) => L.divIcon({
    className: "custom-map-pin",
    html: `
        <svg width="38" height="48" viewBox="0 0 38 48"
             xmlns="http://www.w3.org/2000/svg">
            <path
                d="M19 1 C9 1 2 9 2 19 C2 31 19 46 19 46
                   C19 46 36 31 36 19 C36 9 29 1 19 1Z"
                fill="${color}"
                stroke="white"
                stroke-width="2"
            />
            <circle cx="19" cy="18" r="6" fill="white"/>
        </svg>
    `,
    iconSize: [38, 48],
    iconAnchor: [19, 46],
    popupAnchor: [0, -46]
});

const destinationIcon = createPinIcon("#dc2626");

const currentLocationIcon = L.divIcon({
    className: "current-location-marker",
    html: `
        <div style="
            width: 22px;
            height: 22px;
            background: #4285F4;
            border: 4px solid white;
            border-radius: 50%;
            box-shadow: 0 0 8px rgba(0,0,0,0.5);
        "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
});

function FollowUser({ currentPosition }) {
    const map = useMap();

    useEffect(() => {
        if (currentPosition) {
            map.flyTo(currentPosition, 16, {
                animate: true,
                duration: 1
            });
        }
    }, [currentPosition, map]);

    return null;
}

export default function Map({ routes, selectedRoute }) {

    const [currentPosition, setCurrentPosition] = useState(null);
    const [isNavigating, setIsNavigating] = useState(false);
    const watchId = useRef(null);

    const startNavigation = () => {

        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            return;
        }

        watchId.current = navigator.geolocation.watchPosition(
            (position) => {
                const newPosition = [
                    position.coords.latitude,
                    position.coords.longitude
                ];

                console.log("GPS POSITION:", newPosition);

                setCurrentPosition(newPosition);
                setIsNavigating(true);
            },
            (error) => {
                console.log("GPS Error:", error.message);
                alert("Unable to access your location. Please allow location permission.");
            },
            {
                enableHighAccuracy: true,
                maximumAge: 1000,
                timeout: 10000
            }
        );
    };

    const stopNavigation = () => {

        if (watchId.current !== null) {
            navigator.geolocation.clearWatch(watchId.current);
            watchId.current = null;
        }

        setIsNavigating(false);
    };

    useEffect(() => {
        stopNavigation();
        setCurrentPosition(null);
    }, [routes, selectedRoute]);

    const activeRoute =
        routes.find((route, index) => selectedRoute === index + 1)
        || routes[0];

    const coordinates = activeRoute?.geometry?.coordinates;

    const lineCoordinates = coordinates
        ? (Array.isArray(coordinates[0][0])
            ? coordinates.flat()
            : coordinates)
        : [];

    const destinationPosition = lineCoordinates.length > 0
        ? [
            lineCoordinates[lineCoordinates.length - 1][1],
            lineCoordinates[lineCoordinates.length - 1][0]
        ]
        : null;

    const startPosition = lineCoordinates.length > 0
        ? [
            lineCoordinates[0][1],
            lineCoordinates[0][0]
        ]
        : null;

    const routeColors = [
        "#d51d1d",
        "#16a34a",
        "#f97316",
        "#9333ea",
        "#db2777"
    ];

    const isRouteSelected =
        selectedRoute !== null &&
        selectedRoute !== undefined;

    return (
        <div className="map-section">

            {/* Compact Route Legend */}
            <div className="route-legend">
                {routes.map((_, i) => (
                    <div className="legend-item" key={i}>
                        <span
                            className="legend-line"
                            style={{
                                backgroundColor: routeColors[i % routeColors.length]
                            }}
                        />
                        <span>Route {i + 1}</span>
                    </div>
                ))}
            </div>

            {/* Map and Navigation Button */}
            <div className="map-wrapper">

                <MapContainer
                    center={[23.2599, 77.4126]}
                    zoom={13}
                    scrollWheelZoom={true}
                    zoomAnimation={false}
                    fadeAnimation={false}
                    markerZoomAnimation={false}
                    className="map-container"
                >
                    <TileLayer
    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    url="https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5xgf_1_27f75db7df5ead6c6810e49e"
/>

                    {isNavigating && currentPosition && (
                        <FollowUser currentPosition={currentPosition} />
                    )}

                    {routes.map((route, index) => {

                        if (
                            isRouteSelected &&
                            selectedRoute !== index + 1
                        ) {
                            return null;
                        }

                        return (
                            <GeoJSON
                                key={index}
                                data={route.geometry}
                                style={{
                                    color: isRouteSelected
                                        ? "#2563eb"
                                        : routeColors[index % routeColors.length],
                                    weight: 6,
                                    opacity: 1
                                }}
                            />
                        );
                    })}

                    {startPosition && (
                        <Marker
                            position={startPosition}
                            icon={currentLocationIcon}
                        >
                            <Popup>Starting Point</Popup>
                        </Marker>
                    )}

                    {destinationPosition && (
                        <Marker
                            position={destinationPosition}
                            icon={destinationIcon}
                        >
                            <Popup>Destination</Popup>
                        </Marker>
                    )}


                </MapContainer>

                {/* Navigation Button */}
                <div className="map-navigation-control">
                    {!isNavigating ? (
                        <button onClick={startNavigation}>
                            Start Navigation
                        </button>
                    ) : (
                        <button onClick={stopNavigation}>
                            End Navigation
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
}