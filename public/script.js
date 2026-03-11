const API = "http://localhost:3000";

// Add vehicle
async function addVehicle(){

const name = document.getElementById("name").value;
const type = document.getElementById("type").value;
const price = document.getElementById("price").value;
const image = document.getElementById("image").value;

await fetch(API + "/add-vehicle",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,type,price,image})
});

alert("Vehicle Added");

window.location.href="vehicles.html";

}

// Load vehicles
async function loadVehicles(){

const res = await fetch(API + "/vehicles");

const vehicles = await res.json();

const container = document.getElementById("vehicles");

container.innerHTML="";

vehicles.forEach(v=>{

const div = document.createElement("div");

div.innerHTML=`

<img src="${v.image}" class="vehicle-img">

<h3>${v.name}</h3>
<p>Type: ${v.type}</p>
<p>Price: ₹${v.price}/day</p>
<p>Status: ${v.available ? "Available" : "Rented"}</p>

${v.available
? `<button onclick="rentVehicle(${v.id})">Rent</button>`
: `<button onclick="returnVehicle(${v.id})">Return</button>`
}

`;

container.appendChild(div);

});

}

// Rent vehicle
async function rentVehicle(id){

await fetch(API + "/rent/" + id,{
method:"POST"
});

loadVehicles();

}

// Return vehicle
async function returnVehicle(id){

await fetch(API + "/return/" + id,{
method:"POST"
});

loadVehicles();

}