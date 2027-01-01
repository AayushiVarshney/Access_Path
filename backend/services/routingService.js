const axios = require('axios');

const getRoutes = async (start, end) => {
    try {
        const response = await axios.post(
           'https://api.heigit.org/openrouteservice/v2/directions/foot-walking/geojson',

            {
                coordinates: [
                    [start.longitude, start.latitude],
                    [end.longitude, end.latitude]
                ],
                alternative_routes: {
        target_count: 3,
        weight_factor: 2,
        share_factor: 0.6
    },
                extra_info:["surface","steepness","waytype"]

            },

            {
                headers: {
                    Authorization: process.env.ORS_API_KEY,
                    'Content-Type': 'application/json'
                }
            }
        );
console.log(
    "RAW ORS EXTRAS:",
    JSON.stringify(
        response.data.features[0]?.properties?.extras,
        null,
        2
    )
);
console.log("ROUTES FROM ORS:", response.data.features.length);
return response.data.features;

    } catch (error) {
        console.log(
            'Routing error:',
            error.response?.data || error.message
        );
        throw error;
    }
};

module.exports = getRoutes;