const getAccessibilityData = require("../services/osmService");

const testOSM = async (req, res) => {
  try {
    const data = await getAccessibilityData([
      [77.4126, 23.2599],
      [77.4130, 23.2600]
    ]);

    res.json({
      success: true,
      count: data.length,
      elements: data.slice(0, 5)
    });
  } catch (error) {
    console.log("OSM test error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { testOSM };