const axios = require('axios');

const getAccessibilityData = async (routeCoordinates) => {
    try {
        // Sample points along the route
        const step = Math.max(1, Math.floor(routeCoordinates.length / 20));

        const samplePoints = routeCoordinates.filter(
            (_, index) => index % step === 0
        );

const queries = samplePoints.map(([lon, lat]) => `
    nwr(around:50,${lat},${lon})["ramp"];
    nwr(around:50,${lat},${lon})["tactile_paving"];
    nwr(around:50,${lat},${lon})["lit"];
    nwr(around:50,${lat},${lon})["crossing"];
    nwr(around:50,${lat},${lon})["traffic_signals"];
`).join('');

const query = `
    [out:json];
    way(around:100,23.2599,77.4126)["highway"];
    out center tags;
`;


        const response = await axios.post(
    'https://overpass.kumi.systems/api/interpreter',
    new URLSearchParams({
        data: query
    }).toString(),
    {
        headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Accept': 'application/json',
    'User-Agent': 'AccessPath/1.0 (Accessibility Route Planner)'
}
    }
);
console.log("Response status:", response.status);

console.log(
    "Response content type:",
    response.headers['content-type']
);

console.log(
    "Response preview:",
    typeof response.data === 'string'
        ? response.data.substring(0, 500)
        : response.data
);
      console.log("Response data type:", typeof response.data);
console.log("Full response data:", response.data);

if (typeof response.data === "string") {
    console.log("Response preview:", response.data.substring(0, 500));
}

console.log("OSM STATUS:", response.status);

console.log(
    "OSM CONTENT TYPE:",
    response.headers['content-type']
);

console.log(
    "OSM RESPONSE:",
    typeof response.data === "string"
        ? response.data.substring(0, 1000)
        : JSON.stringify(response.data).substring(0, 1000)
);
console.log("ACTUAL RESPONSE:", response.data);
console.log("RESPONSE TYPE:", typeof response.data);
console.log("RESPONSE HEADERS:", response.headers);

return response.data.elements||[];

    } catch (error) {
    console.log("OSM status:", error.response?.status);
    console.log("OSM response:", error.response?.data);
    console.log("OSM error:", error.message);
    throw error;
}
};

module.exports = getAccessibilityData;