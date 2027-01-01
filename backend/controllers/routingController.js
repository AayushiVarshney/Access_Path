const getRoutes = require("../services/routingService");
const axios = require("axios");

const generateRoutes = async (req, res) => {
    console.log("pref : " , req.query.preferences);
    try {
        const {
            latitude,
            longitude,
            endLatitude,
            endLongitude,
            preferences
        } = req.query;

        const selectedPreferences = preferences
            ? JSON.parse(preferences)
            : [];

        const lat = Number(latitude);
        const lon = Number(longitude);
        const destLat = Number(endLatitude);
        const destLon = Number(endLongitude);

        if (
            latitude === undefined ||
            longitude === undefined ||
            endLatitude === undefined ||
            endLongitude === undefined ||
            !Number.isFinite(lat) ||
            !Number.isFinite(lon) ||
            !Number.isFinite(destLat) ||
            !Number.isFinite(destLon)
        ) {
            return res.status(400).json({
                message: "Valid starting and destination coordinates are required"
            });
        }

        const startCoordinates = {
            latitude: lat,
            longitude: lon
        };

        const endCoordinates = {
            latitude: destLat,
            longitude: destLon
        };

        const routes = await getRoutes(
            startCoordinates,
            endCoordinates
        );

        console.log(
            "Start:",
            startCoordinates,
            "End:",
            endCoordinates
        );

        if (routes.length > 0) {
            console.log(
                "Summary:",
                routes[0].properties.summary
            );

            console.log(
                "Route extras:",
                JSON.stringify(
                    routes[0].properties.extras,
                    null,
                    2
                )
            );
        }

        const shortestRoute = routes.length > 0
            ? routes.reduce((shortest, current) =>
                current.properties.summary.distance <
                shortest.properties.summary.distance
                    ? current
                    : shortest
            )
            : null;

       const wants = p => selectedPreferences.includes(p);

// option: [OpenStreetMap tag, value, text on card]
const osmChecks = {
    "prefer-ramps": ["ramp", "yes", "Prefer Ramps (some mapped)"],
    "tactile-paving": ["tactile_paving", "yes", "Tactile Paving (some mapped)"],
    "well-lit-routes": ["lit", "yes", "Well Lit Routes (some sections)"],
    "visual-crossing-signals": ["crossing", "traffic_signals", "Visual Crossing Signals (some mapped)"]
};
const osmWanted = Object.keys(osmChecks).filter(wants);

const scoredRoutes = routes.map(route => {
    const extras = route.properties.extras || {};
    const ways = (extras.waytypes ?? extras.waytype)?.values;
    const steep = extras.steepness?.values;
    const surface = extras.surface?.values;
console.log("Stairs check:", ways ? ways.map(w => w[2]) : "NO DATA");
    const passed = {
        "avoid-stairs": ways && ways.every(([, , t]) => t !== 8),
        "avoid-steep-slopes": steep && steep.every(([, , s]) => Math.abs(s) <= 2),
        "prefer-smooth-surfaces": surface && surface.every(([, , s]) => [1, 3, 4].includes(s)),
        "shorter-routes": route === shortestRoute
    };

    const label = p => p.split("-")
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join(" ");

    return {
        ...route,
        preferenceMatches: selectedPreferences.filter(p => passed[p]).map(label),
        unavailablePreferences: selectedPreferences.filter(p => !passed[p]).map(label)
    };
});

        

        res.json({
            message: "Routes generated successfully",
            routes: scoredRoutes
        });

    } catch (error) {
        res.status(500).json({
            message: error.response?.data || error.message
        });
    }
};

module.exports = { generateRoutes };