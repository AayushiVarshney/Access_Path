const getCoordinates = require("../services/geocodingService");

const geocodeLocation = async (req, res) => {
    try {
        const location = req.query.location;

        if (!location) {
            return res.status(400).json({
                message: "Please enter a location"
            });
        }

        const coordinates = await getCoordinates(location);

        res.json(coordinates);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { geocodeLocation };