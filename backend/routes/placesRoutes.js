const express = require("express");
const router = express.Router();

const { searchPlaces } = require("../controllers/placesController");

router.get("/", searchPlaces);

module.exports = router;