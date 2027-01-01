const searchPlaces = async (req, res) => {
  try {
    const { q = "", latitude, longitude } = req.query;

    const params = new URLSearchParams({
      text: q,
      "boundary.country": "IN",
      size: "5"
    });

    if (latitude && longitude) {
      params.set("focus.point.lat", latitude);
      params.set("focus.point.lon", longitude);
    }

    const response = await fetch(
      `https://api.heigit.org/pelias/v1/autocomplete?${params}`,
      {
        headers: {
          Authorization: process.env.ORS_API_KEY
        }
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        message: "Search failed"
      });
    }

    const data = await response.json();

    res.json(
      data.features.map(f => ({
        id: f.properties.gid,
        name: f.properties.name,
        full_address: f.properties.label,
        longitude: f.geometry.coordinates[0],
        latitude: f.geometry.coordinates[1]
      }))
    );

  } catch (error) {
    console.log("Places error:", error.message);
    res.status(500).json({ message: "Search failed" });
  }
};

module.exports = { searchPlaces };