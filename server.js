const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let vehicles = [];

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

    res.json({message:"Vehicle Added"});
});

// Rent vehicle
app.post("/rent/:id", (req,res)=>{

    const id = parseInt(req.params.id);

    const vehicle = vehicles.find(v => v.id === id);

    if(vehicle && vehicle.available){
        vehicle.available = false;
        res.json({message:"Vehicle Rented"});
    }else{
        res.json({message:"Vehicle Not Available"});
    }

});

// Return vehicle
app.post("/return/:id",(req,res)=>{

    const id = parseInt(req.params.id);

    const vehicle = vehicles.find(v => v.id === id);

    if(vehicle){
        vehicle.available = true;
        res.json({message:"Vehicle Returned"});
    }

});

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});