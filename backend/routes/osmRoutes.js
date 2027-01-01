const express = require("express");
const router = express.Router();

const { testOSM } = require("../controllers/osmController");

router.get("/", testOSM);

module.exports = router;