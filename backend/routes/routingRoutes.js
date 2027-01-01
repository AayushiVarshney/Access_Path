const express = require("express");
const router = express.Router();

const { generateRoutes } =
    require("../controllers/routingController");

router.get("/", generateRoutes);

module.exports = router;