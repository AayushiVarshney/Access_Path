const axios = require('axios');

const getCoordinates = async (location) => {
    try {
        const response = await axios.get(
            'https://nominatim.openstreetmap.org/search',
            {
                params: {
                    q: location,
                    format: 'json',
                    limit: 1
                },
                headers: {
                    'User-Agent': 'AccessPath/1.0'
                }
            }
        );
console.log("Nominatim searched:", location);
console.log("Nominatim response:", response.data);
        if (response.data.length === 0) {
            throw new Error('Location not found');
        }

        return {
            latitude: parseFloat(response.data[0].lat),
            longitude: parseFloat(response.data[0].lon)
        };

    } catch (error) {
        console.log('Geocoding error:', error.message);
        throw error;
    }
};

module.exports = getCoordinates;