const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const geocodingRoutes = require("./routes/geocodingRoutes");
const routingRoutes = require("./routes/routingRoutes");
const osmRoutes = require("./routes/osmRoutes");
const placesRoutes = require("./routes/placesRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/geocode" , geocodingRoutes);
app.use("/api/routes", routingRoutes);
app.use("/api/osm-test", osmRoutes);
app.use("/api/places" , placesRoutes);
app.use("/api/auth" , authRoutes);
connectDB();

app.get("/" , (req,res)=>{
    res.send("AccessPath Backend Running");
});

app.get("/api/test" , (req,res)=>{
    res.json({
        message:"AccessPath Backend Working!"
});
});

app.listen(5000 , ()=>{
    console.log("Server running on port 5000");
});

