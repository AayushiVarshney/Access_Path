const getRoutes = require("../services/routingService");
// const calculateAccessibilityScore = require("../services/accessibilityServices");

const generateRoutes = async (req, res) => {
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

        const scoredRoutes = routes.map(route => ({
            ...route,
            
        }));

        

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