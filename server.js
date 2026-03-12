const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// Dynamic port for deployment
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

let vehicles = [];

// Home route (prevents "Cannot GET /")
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Get all vehicles
app.get("/vehicles", (req, res) => {
  res.json(vehicles);
});

// Add vehicle
app.post("/add-vehicle", (req, res) => {

  const vehicle = {
    id: Date.now(),
    name: req.body.name,
    type: req.body.type,
    price: req.body.price,
    image: req.body.image,
    available: true
  };

  vehicles.push(vehicle);

  res.json({
    message: "Vehicle Added Successfully",
    vehicle
  });
});

// Rent vehicle
app.post("/rent/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const vehicle = vehicles.find(v => v.id === id);

  if (vehicle && vehicle.available) {
    vehicle.available = false;

    res.json({
      message: "Vehicle Rented Successfully",
      vehicle
    });
  } else {
    res.json({
      message: "Vehicle Not Available"
    });
  }

});

// Return vehicle
app.post("/return/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const vehicle = vehicles.find(v => v.id === id);

  if (vehicle) {
    vehicle.available = true;

    res.json({
      message: "Vehicle Returned Successfully",
      vehicle
    });
  } else {
    res.json({
      message: "Vehicle Not Found"
    });
  }

});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});